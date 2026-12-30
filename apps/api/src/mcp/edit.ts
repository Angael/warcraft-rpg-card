/** Apply manual player edits to saved inputs, then let the sheet hydrate and normalize them for preview and commit. */
import { classCreationLabels } from "@/domain/character/creation";
import {
  classOptions,
  originOptionsOf,
  pathOptionsOf,
  raceOptions,
} from "@/domain/character/creationOptions";
import { createGear } from "@/domain/character/gear";
import { switchableBonuses } from "@/domain/character/gearEffects";
import { walkCharacter } from "@/domain/character/grantPicks";
import {
  removeCompanion,
  rideCompanion,
  setAlchemyBrewedPotionStock,
  setAlchemyIngredientStock,
  setSkillRank,
} from "@/domain/character/mutations";
import { editStat } from "@/domain/companions/companionEdits";
import {
  grantedPathOptionIds,
  pathLevelsOf,
  talentLevelsOf,
} from "@/domain/engine/progression";
import { maxRank } from "@/domain/engine/skills";
import { type SaveV20, characterFromSave, toSave } from "@/domain/save/saveV2";
import { getSkillReferenceByKey } from "@/lib/skillReferenceData";
import type { Character } from "@/types/character";
import type { ModifiedStat } from "@/types/companions";
import { CHARACTERISTICS } from "@/types/enums";
import { GRANT_CHARACTERISTICS } from "@wrpg/handbook";
import { editSchema } from "./editSchema";
import { Invalid, check } from "./errors";

export function editable(c: Character) {
  const {
    schemaVersion,
    migration,
    legacyDecisions,
    classCreationChoices,
    raceCreationChoices,
    isCreated,
    equipment,
    ...inputs
  } = toSave(c);
  return {
    ...inputs,
    abilities: inputs.abilities.map(({ grantedBySourceIds, ...a }) => a),
    equipment: { currency: equipment.currency },
  };
}

function identity(s: SaveV20) {
  check(
    raceOptions().some((r) => r.id === s.raceId),
    "Unknown raceId",
  );
  check(
    classOptions().some((r) => r.id === s.classId),
    "Unknown classId",
  );
  const origins = originOptionsOf(s.raceId);
  const paths = pathOptionsOf(s.classId);
  check(
    origins.length
      ? origins.some((o) => o.id === s.originId)
      : s.originId === "",
    "Supply originId for raceId",
  );
  check(
    paths.length ? paths.some((o) => o.id === s.pathId) : s.pathId === "",
    "Supply pathId for classId",
  );
}

type Patch = ReturnType<typeof editSchema.parse>;
function decisions(s: SaveV20, p: Patch, old: Character) {
  const changedPath = s.pathId !== old.pathId || s.classId !== old.classId;
  const changedRace = s.raceId !== old.raceId || s.originId !== old.originId;
  if (changedRace || changedPath) identity(s);
  if (changedRace || p.grantChoices) s.raceCreationChoices = {};
  if (changedPath && !p.pathOptionIds) s.pathOptionIds = [];
  if (p.pathOptionIds) {
    const levels = pathLevelsOf(s.pathId);
    for (const id of s.pathOptionIds) {
      const level = levels.find((l) => l.options.includes(id));
      check(
        level?.choose &&
          level.options.filter((o) => s.pathOptionIds.includes(o)).length <=
            level.choose,
        `Invalid pathOptionIds: ${id}`,
      );
    }
  }
  if (changedPath || p.talentIds || p.pathOptionIds) {
    const atMax = { ...s, experience: { ...s.experience, level: 25 } };
    const levels = talentLevelsOf(
      s.classId,
      s.pathId,
      grantedPathOptionIds(atMax),
    );
    s.talentIds = s.talentIds.filter((id) => {
      const level = levels.find((l) => l.talentIds.includes(id));
      if (!level && !p.talentIds) return false;
      check(
        level &&
          level.talentIds.filter((t) => s.talentIds.includes(t)).length === 1,
        `Invalid talentIds: ${id}`,
      );
      return true;
    });
  }
  if (
    changedPath ||
    changedRace ||
    p.grantChoices ||
    p.talentIds ||
    p.pathOptionIds ||
    p.abilities
  ) {
    const c = characterFromSave(s);
    const choices = [
      ...walkCharacter(c).choices,
      ...walkCharacter({ ...c, experience: { ...c.experience, level: 25 } })
        .choices,
    ];
    for (const [key, value] of Object.entries(s.grantChoices)) {
      if (
        choices.some(
          (x) =>
            x.key === key &&
            (x.grant.kind === "choice"
              ? x.grant.options.some((o) => o.id === value)
              : GRANT_CHARACTERISTICS.some((stat) => stat === value)),
        )
      )
        continue;
      if (
        !changedPath &&
        !changedRace &&
        old.grantChoices[key] === value &&
        !choices.some((x) => x.key === key)
      )
        continue;
      check(!p.grantChoices, `Invalid grantChoices: ${key} = ${value}`);
      delete s.grantChoices[key];
    }
    s.classCreationChoices = classCreationLabels(s.classId, s.grantChoices);
  }
}
export function edit(old: Character, fields: unknown) {
  const parsed = editSchema.safeParse(fields);
  if (!parsed.success) {
    const issue = parsed.error.issues[0]!;
    const field = issue.path.join(".") || "fields";
    const hint =
      (
        {
          characteristics:
            "Set characteristics.<stat>.base or development, or use modifiers.",
          resources:
            "Set resources.<key> to a number. For maxima use modifiers with target.kind resourceMax.",
          skills: "Use skillRanks or skills.<id>.boughtLevels.",
          equipment: "Use equipment.currency, gear or alchemy.",
          abilities:
            "Use a known abilityId with bought and optional helperNote and favorite, or a custom ability without an ID.",
        } as Record<string, string>
      )[String(issue.path[0])] ??
      "Use get_character section inputs. Change totals via characteristics, gear or modifiers.";
    throw new Invalid(`${field}: ${issue.message}. ${hint}`);
  }
  const p = parsed.data;
  check(Object.keys(p).length, "Empty edit");
  let base = old;
  if (p.companions)
    for (const { id } of old.companions)
      if (!p.companions.some((c) => c.id === id))
        base = removeCompanion(base, id);
  const save = toSave(base);
  const {
    skillRanks,
    gear,
    equipment,
    characteristics,
    physicalAttributes,
    experience,
    resources,
    combat,
    alchemy,
    ...replace
  } = p;
  const s: SaveV20 = { ...save, ...replace };
  if (p.abilities) {
    const legacy = new Map(
      save.abilities
        .filter((a) => a.grantedBySourceIds)
        .map((a) => [a.abilityId, a.grantedBySourceIds]),
    );
    s.abilities = s.abilities.map((a) =>
      a.abilityId && !a.bought && legacy.has(a.abilityId)
        ? { ...a, grantedBySourceIds: legacy.get(a.abilityId) }
        : a,
    );
  }
  Object.assign(s.physicalAttributes, physicalAttributes);
  Object.assign(s.experience, experience);
  Object.assign(s.resources, resources);
  Object.assign(s.combat, combat);
  Object.assign(s.equipment.currency, equipment?.currency);
  Object.assign(s.alchemy, alchemy);
  for (const key of CHARACTERISTICS)
    Object.assign(s.characteristics[key], characteristics?.[key]);
  if (gear)
    s.gear = gear.map((item) => {
      const g = createGear(item);
      check(
        !g.carriedBy || s.companions.some((c) => c.id === g.carriedBy),
        `gear.${g.id}: unknown carriedBy`,
      );
      if (g.carriedBy) g.inUse = undefined;
      if (g.carriedBy && g.type === "armor") g.stowed = true;
      const starts = switchableBonuses(g.notes).map((b) => b.start);
      check(
        g.enabledBonuses?.every(
          (n, i, a) => starts.includes(n) && a.indexOf(n) === i,
        ) ?? true,
        `gear.${g.id}: enabledBonuses must use offsets ${starts.join(",")}`,
      );
      return g;
    });
  if (p.companions)
    for (const companion of s.companions) {
      for (const [key, value] of Object.entries(
        companion.modifications?.changes ?? {},
      )) {
        const change = editStat(companion, key as ModifiedStat, value);
        check(change, `companions.${companion.id}: invalid change for ${key}`);
        Object.assign(companion, change);
      }
    }
  if (s.riddenCompanionId) {
    const mount = s.companions.find((c) => c.id === s.riddenCompanionId);
    check(mount?.kind === "mount", "Invalid riddenCompanionId");
    if (!mount.active && p.riddenCompanionId === undefined)
      s.riddenCompanionId = null;
  }
  for (const [key, { boughtLevels }] of Object.entries(p.skills ?? {})) {
    const max = maxRank(getSkillReferenceByKey(key)!);
    check(
      boughtLevels.every((n, i) => n <= max && n > (boughtLevels[i - 1] ?? 0)),
      `Invalid skills.${key}.boughtLevels`,
    );
  }
  decisions(s, p, old);
  let c = characterFromSave(s);
  if (p.riddenCompanionId) c = rideCompanion(c, p.riddenCompanionId);
  for (const [key, rank] of Object.entries(skillRanks ?? {})) {
    check(
      rank <= maxRank(getSkillReferenceByKey(key)!),
      `Invalid skillRanks.${key}`,
    );
    c = setSkillRank(c, key, rank);
  }
  for (const [field, set] of [
    ["ingredientStockById", setAlchemyIngredientStock],
    ["brewedPotionStockByRecipeId", setAlchemyBrewedPotionStock],
  ] as const) {
    const stock = alchemy?.[field];
    if (stock)
      for (const id of new Set([
        ...Object.keys(old.alchemy[field]),
        ...Object.keys(stock),
      ]))
        c = set(c, id, stock[id] ?? 0);
  }
  const actual = toSave(c);
  if (p.abilities) {
    const known = new Set<string>();
    for (const a of p.abilities)
      if ("abilityId" in a) {
        check(
          !known.has(a.abilityId) &&
            actual.abilities.some((b) => b.abilityId === a.abilityId),
          `Duplicate or unowned ability: ${a.abilityId}. Use bought:true for a manual purchase.`,
        );
        known.add(a.abilityId);
      }
  }
  for (const key of p.abilityOrder ?? [])
    check(actual.abilityOrder?.includes(key), `Unknown abilityOrder: ${key}`);
  for (const [key, value] of Object.entries(resources ?? {}))
    if (key !== "custom")
      check(
        actual.resources[key as keyof SaveV20["resources"]] === value,
        `resources.${key}: unavailable or outside sheet limits`,
      );
  return c;
}

export interface Difference {
  field: string;
  before: unknown;
  after: unknown;
  /** Name of the list entry the change is in, e.g. the item's. */
  item?: string;
}
type Entry = { id: string; name?: unknown };
/** A list of entries with distinct IDs, such as gear. */
function isEntryList(value: unknown): value is Entry[] {
  return (
    Array.isArray(value) &&
    value.every((v) => typeof v?.id === "string") &&
    new Set(value.map((v) => v.id)).size === value.length
  );
}
/** Matches entries by ID, so removing one does not report every later entry as changed. */
function entryDifferences(
  before: Entry[],
  after: Entry[],
  field: string,
): Difference[] {
  const compare = (a: Entry | undefined, b: Entry | undefined, i: number) => {
    const name = (a ?? b)?.name;
    return differences(a, b, `${field}.${i}`).map((d) =>
      typeof name === "string" ? { item: name, ...d } : d,
    );
  };
  const has = (list: Entry[], { id }: Entry) => list.some((e) => e.id === id);
  const order = (list: Entry[], other: Entry[]) =>
    list.filter((e) => has(other, e)).map(({ id }) => id);
  const result = [
    ...before.flatMap((entry, i) =>
      compare(
        entry,
        after.find(({ id }) => id === entry.id),
        i,
      ),
    ),
    ...after.flatMap((entry, i) =>
      has(before, entry) ? [] : compare(undefined, entry, i),
    ),
  ];
  const was = order(before, after);
  const is = order(after, before);
  if (was.some((id, i) => id !== is[i]))
    result.push({ field: `${field}.order`, before: was, after: is });
  return result;
}
export function differences(
  before: unknown,
  after: unknown,
  field = "",
): Difference[] {
  if (Object.is(before, after)) return [];
  if (isEntryList(before) && isEntryList(after))
    return entryDifferences(before, after, field);
  if (
    before &&
    after &&
    typeof before === "object" &&
    typeof after === "object"
  ) {
    const keys = new Set([...Object.keys(before), ...Object.keys(after)]);
    return Array.from(keys).flatMap((k) =>
      differences(
        Object.hasOwn(before, k) ? Reflect.get(before, k) : undefined,
        Object.hasOwn(after, k) ? Reflect.get(after, k) : undefined,
        field ? `${field}.${k}` : k,
      ),
    );
  }
  return [{ field, before: before ?? null, after: after ?? null }];
}
