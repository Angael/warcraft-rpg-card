/** MCP adapters for the sheet's pure wizard, purchases and progression. Never accept a save from a client. */
import {
  CLASS_STARTER_KITS,
  getInitialStarterKitSelections,
} from "@/data/starterKits";
import {
  abilityBookInputOf,
  buildAbilityBook,
} from "@/domain/abilities/abilityBook";
import { catalogAbility } from "@/domain/abilities/editor";
import {
  BASE_CHARACTERISTIC_POOL,
  createCharacterFromWizardInput,
  readyToPlay,
  recommendedCharacteristics,
} from "@/domain/character/creation";
import {
  classOptions,
  creationChoices,
  originOptionsOf,
  pathOptionsOf,
  raceOptions,
  startingSize,
} from "@/domain/character/creationOptions";
import {
  setPathLevelPicks,
  setTalentPick,
  walkCharacter,
} from "@/domain/character/grantPicks";
import {
  addAbility,
  refillRaisedDestiny,
  setSkillRank,
} from "@/domain/character/mutations";
import { deriveCharacter } from "@/domain/engine/characterDerived";
import type { ActiveChoice } from "@/domain/engine/handbookGrants";
import {
  grantedPathOptionIds,
  pathLevelsOf,
  progressionOf,
  talentLevelsOf,
} from "@/domain/engine/progression";
import { refreshDerivedFields } from "@/domain/save/saveV2";
import { calculatePuPools } from "@/lib/puSpending";
import type { Character } from "@/types/character";
import { CHARACTERISTICS } from "@/types/enums";
import { handbook } from "@/wiki/lib/handbookIndex";
import { GRANT_CHARACTERISTICS } from "@wrpg/handbook";
import { z } from "zod";

export class Invalid extends Error {}
export function check(
  condition: unknown,
  message = "Niedostępne",
): asserts condition {
  if (!condition) throw new Invalid(message);
}
const id = z.string().min(1).max(300);
const level = z.int().min(1).max(25);
const picks = z.record(id, id);
export const name = z.string().trim().min(1).max(80);
export const wizard = z.object({
  name,
  raceId: id,
  classId: id,
  originId: id.optional(),
  pathId: id.optional(),
  grantChoices: picks.default({}),
  baseCharacteristics: z.record(z.enum(CHARACTERISTICS), z.int()).optional(),
  kit: picks.optional(),
  skipKit: z.boolean().optional(),
  level: level.default(1),
});
const options = ({ grant }: ActiveChoice) =>
  grant.kind === "choice"
    ? grant.options.map((o) => o.id)
    : GRANT_CHARACTERISTICS;
const fields = (id: string) => {
  const entry = handbook.byId.get(id);
  return entry && "fields" in entry ? entry.fields : undefined;
};
export function create(input: z.infer<typeof wizard>) {
  const raceId = raceOptions().find((r) => r.id === input.raceId)?.id;
  const classId = classOptions().find((c) => c.id === input.classId)?.id;
  check(raceId && classId, "Nieznana rasa lub klasa");
  const origins = originOptionsOf(raceId);
  const paths = pathOptionsOf(classId);
  const pathId = paths.find((p) => p.id === input.pathId)?.id;
  const originId = origins.find((o) => o.id === input.originId)?.id;
  const choices = creationChoices(
    [raceId, originId ?? "", classId],
    input.grantChoices,
  );
  const kit = CLASS_STARTER_KITS[classId];
  const base = input.baseCharacteristics ?? recommendedCharacteristics(classId);
  check(
    Object.values(base).sort().join() ===
      [...BASE_CHARACTERISTIC_POOL].sort().join(),
    "Nieprawidłowa pula cech",
  );
  const selections = {
    ...(kit ? getInitialStarterKitSelections(kit) : {}),
    ...input.kit,
  };
  if (
    (origins.length && !originId) ||
    (!originId && input.originId) ||
    (!pathId && paths.length) ||
    choices.some(
      (c) => !c.pick || !(options(c) as readonly string[]).includes(c.pick),
    ) ||
    Object.keys(input.grantChoices).some(
      (k) => !choices.some((c) => c.key === k),
    ) ||
    kit?.choices.some(
      (c) => !c.options.some((o) => o.optionId === selections[c.choiceId]),
    )
  )
    return { complete: false, origins, paths, choices, kit, selections, base };
  const c = createCharacterFromWizardInput({
    characterName: input.name,
    raceId,
    originId: originId ?? "",
    classId,
    pathId: pathId ?? "",
    baseCharacteristics: base,
    grantChoices: input.grantChoices,
    size: startingSize(fields(raceId), fields(originId ?? "")),
    starterKit: input.skipKit ? null : kit,
    starterKitSelections: selections,
  });
  return {
    complete: true,
    character: refillRaisedDestiny(
      c,
      readyToPlay({
        ...c,
        experience: { ...c.experience, level: input.level },
      }),
    ),
  };
}
const talents = (c: Character) =>
  talentLevelsOf(c.classId, c.pathId, grantedPathOptionIds(c));
export function progression(c: Character, pending = false) {
  const state = progressionOf(c);
  return {
    ...state,
    paths: pathLevelsOf(c.pathId).filter(
      (p) => !pending || state.pendingPathLevelIds.includes(p.id),
    ),
    talents: talents(c).filter(
      (t) => !pending || state.pendingTalentLevels.includes(t.level),
    ),
    choices: walkCharacter(c)
      .choices.filter((x) => !pending || !x.pick)
      .map((x) => ({ ...x, options: options(x) })),
  };
}
export function offers(c: Character) {
  const d = deriveCharacter(c);
  return buildAbilityBook(abilityBookInputOf(c, d)).flatMap((b) =>
    b.circles.flatMap((group) =>
      group.offers
        .filter((o) => !Object.hasOwn(d.abilities, o.ability.id))
        .map(({ ability, ...offer }) => ({
          ...offer,
          school: b.schoolId,
          circle: group.circle,
          id: ability.id,
          name: ability.name,
        })),
    ),
  );
}
export const actions = z
  .array(
    z.discriminatedUnion("type", [
      z.object({ type: z.literal("level_up") }),
      z.object({
        type: z.literal("select_path"),
        pathLevelId: id,
        optionIds: z.array(id).max(20),
      }),
      z.object({ type: z.literal("select_talent"), level, talentId: id }),
      z.object({ type: z.literal("choose"), key: id, optionId: id }),
      z.object({ type: z.literal("learn_ability"), abilityId: id }),
      z.object({
        type: z.literal("develop"),
        stat: z.enum(CHARACTERISTICS),
        // The handbook sells development only in these steps, as the sheet does.
        target: z.literal([5, 10, 15, 20]),
      }),
      z.object({
        type: z.literal("train"),
        skillId: z.templateLiteral(["skill:", id]),
        rank: z.int().min(1).max(100),
      }),
      z.object({
        type: z.literal("write"),
        field: z.enum(["background", "scratchNotes"]),
        text: z.string().max(20000),
      }),
    ]),
  )
  .min(1)
  .max(50);
function change(
  c: Character,
  a: z.infer<typeof actions>[number],
  texts: boolean,
) {
  const current = c.experience.level;
  switch (a.type) {
    case "level_up":
      check(current < 25, "Maksymalny poziom");
      return {
        ...c,
        experience: { ...c.experience, level: current + 1 },
      };
    case "select_path": {
      const p = pathLevelsOf(c.pathId).find((p) => p.id === a.pathLevelId);
      check(
        p &&
          p.level <= current &&
          p.choose === a.optionIds.length &&
          new Set(a.optionIds).size === p.choose &&
          a.optionIds.every((id) => p.options.includes(id)),
        "Niedostępna opcja ścieżki",
      );
      return setPathLevelPicks(c, p.id, a.optionIds);
    }
    case "select_talent":
      check(
        a.level <= current &&
          talents(c).some(
            (t) => t.level === a.level && t.talentIds.includes(a.talentId),
          ),
        "Niedostępny talent",
      );
      return setTalentPick(c, a.level, a.talentId);
    case "choose": {
      const choice = walkCharacter(c).choices.find(
        (x) => x.key === a.key && !x.pick,
      );
      check(
        choice && (options(choice) as readonly string[]).includes(a.optionId),
        "Nieprawidłowy wybór",
      );
      return { ...c, grantChoices: { ...c.grantChoices, [a.key]: a.optionId } };
    }
    case "learn_ability": {
      const o = offers(c).find((o) => o.id === a.abilityId);
      check(
        o?.state.kind === "open" && o.state.affordable && !o.unmet.length,
        "Nie można kupić zdolności",
      );
      return addAbility(c, catalogAbility(a.abilityId));
    }
    case "develop": {
      const s = c.characteristics[a.stat];
      check(a.target > s.development, "Cecha ma już ten rozwój");
      return {
        ...c,
        characteristics: {
          ...c.characteristics,
          [a.stat]: { ...s, development: a.target },
        },
      };
    }
    case "train": {
      const next = setSkillRank(c, a.skillId, a.rank);
      check(
        next !== c &&
          deriveCharacter(next).skills[a.skillId]?.rank === a.rank &&
          deriveCharacter(c).skills[a.skillId].rank < a.rank,
        "Nieprawidłowy poziom umiejętności",
      );
      return next;
    }
    case "write":
      check(texts);
      return { ...c, [a.field]: a.text };
  }
}
export function apply(
  initial: Character,
  batch: z.infer<typeof actions>,
  texts: boolean,
) {
  let c = initial;
  for (const action of batch) {
    const before = calculatePuPools(c);
    c = refillRaisedDestiny(c, refreshDerivedFields(change(c, action, texts)));
    const after = calculatePuPools(c);
    for (const key of ["general", "basic"] as const)
      check(
        after[key].remaining >= Math.min(0, before[key].remaining),
        "Brak PU",
      );
  }
  return c;
}
