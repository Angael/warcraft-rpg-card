/**
 * Why: grants rebuilt from choices (#35 "Grants rebuilt from choices", skills, characteristics
 * and resources areas). Reads the handbook's engine rule data (@wrpg/handbook/grants.json) for
 * the entries a character's choices point at (race, origin, class, path options, talents, owned
 * abilities) and returns the grants per source: skill grants (ranks, rank increases, chance
 * bonuses) and numeric bonuses (characteristics, resource maxima, destiny points, movement,
 * speed, PU pools, armor), so derive() needs no v1 rule data or stored ledger for them.
 * Race and origin abilities are reached only through their race or origin (handbook parentage),
 * never through v1 ownership: v1 race books miss some and hold other races' abilities.
 * Use in: derive.ts (skill grants), inputs.ts (translating a v1 pick into a choice option id).
 * Keep out: rank arithmetic (./skills.ts), id translation (./idMap), v1 rule data.
 */
import { SKILL_REFERENCES } from "@/lib/skillReferenceData";
import type { SkillKey } from "@/types/grants/unified";
import {
  GRANT_CHARACTERISTICS,
  type Grant,
  type GrantCharacteristic,
  type GrantChoiceOption,
  type GrantPointPool,
  type GrantResource,
  type HandbookGrants,
  type StatGrant,
  choiceKey,
  isStatGrant,
} from "@wrpg/handbook";
import GRANTS_FILE from "@wrpg/handbook/grants.json";
import { mapV1Id } from "./idMap/idMap";
import type { SkillContribution } from "./skills";

const GRANTS = (GRANTS_FILE as HandbookGrants).grants;

/** Abilities a race or origin gives (`ability` grants): they count only through it. */
const ENTRY_GRANTED_ABILITIES: ReadonlySet<string> = new Set(
  Object.values(GRANTS).flatMap((grants) =>
    grants.flatMap((grant) =>
      grant.kind === "ability" ? [grant.abilityId] : [],
    ),
  ),
);

/** Handbook skill id → the skill key the sheet and saves use. */
const SKILL_KEY_BY_HANDBOOK_ID: ReadonlyMap<string, SkillKey> = new Map(
  SKILL_REFERENCES.flatMap((reference) => {
    const handbookId = mapV1Id("skills", reference.key);
    return handbookId ? [[handbookId, reference.key] as const] : [];
  }),
);

/** The handbook grants of one entry ([] when it has none). */
export const handbookGrantsFor = (entryId: string): readonly Grant[] =>
  GRANTS[entryId] ?? [];

/** The options of a choice on an entry, or undefined when the entry has no such choice. */
export const handbookChoiceOptions = (
  entryId: string,
  choiceId: string,
): readonly GrantChoiceOption[] | undefined =>
  handbookGrantsFor(entryId).find(
    (grant): grant is Extract<Grant, { kind: "choice" }> =>
      grant.kind === "choice" && grant.id === choiceId,
  )?.options;

/** Skill key of a handbook skill id (undefined when the sheet has no such skill). */
export const skillKeyOf = (handbookSkillId: string): SkillKey | undefined =>
  SKILL_KEY_BY_HANDBOOK_ID.get(handbookSkillId);

/** An entry the character has, and the breakdown source its grants show under. */
export interface GrantedEntry {
  sourceId: string;
  entryId: string;
}

export interface HandbookSkillGrants {
  /** `skillRank` grants: per source, the highest rank it gives. */
  ranks: Record<SkillKey, SkillContribution[]>;
  /** `skillRankIncrease` grants: per source, the free levels it adds. */
  increases: Record<SkillKey, SkillContribution[]>;
  /** `skillChance` grants: per source, the chance bonus it adds. */
  chances: Record<SkillKey, SkillContribution[]>;
  /** Numeric bonuses (characteristics, resources, destiny, movement, speed, PU, armor). */
  stats: HandbookStatGrants;
  /** Choices with no pick yet (`<entryId>/<choiceId>`). */
  pendingChoices: string[];
  /** Picks for no granted choice or no option, and unknown skills ("<what>:<id>"). */
  unresolved: string[];
}

const addRank = (
  target: Record<SkillKey, SkillContribution[]>,
  skillKey: SkillKey,
  sourceId: string,
  amount: number,
  combine: (a: number, b: number) => number,
) => {
  target[skillKey] ??= [];
  const parts = target[skillKey];
  const existing = parts.find((part) => part.sourceId === sourceId);
  if (existing) existing.amount = combine(existing.amount, amount);
  else parts.push({ sourceId, amount });
};

/**
 * Skill grants of the given entries. `picks` holds choice picks by `choiceKey()`. An entry counts
 * once, under the first source that reaches it: a talent is both a talent pick and an owned
 * ability, and its "+1 level" must not apply twice. Ranks of one source combine by max (a v1 path
 * option can bundle several handbook options), increases and chance bonuses add up. `ability` grants are followed
 * (the ability's grants show under its own id); a race or origin ability passed in directly is
 * skipped, since only its race or origin gives it.
 */
export const collectSkillGrants = (
  entries: readonly GrantedEntry[],
  picks: Readonly<Record<string, string>>,
): HandbookSkillGrants => {
  const result: HandbookSkillGrants = {
    ranks: {},
    increases: {},
    chances: {},
    stats: emptyStatGrants(),
    pendingChoices: [],
    unresolved: [],
  };
  const seen = new Set<string>();
  const usedPicks = new Set<string>();
  const apply = (
    sourceId: string,
    grant: GrantChoiceOption["grants"][number],
    entryId: string,
  ) => {
    if (isStatGrant(grant)) {
      const pickKey =
        grant.kind === "characteristicChoice"
          ? choiceKey(entryId, grant.id)
          : undefined;
      if (pickKey && picks[pickKey] === undefined) {
        result.pendingChoices.push(pickKey);
        return;
      }
      if (pickKey) usedPicks.add(pickKey);
      const problem = addStatGrant(
        result.stats,
        sourceId,
        grant,
        pickKey ? picks[pickKey] : undefined,
      );
      if (problem) result.unresolved.push(problem);
      return;
    }
    const skillKey = skillKeyOf(grant.skillId);
    if (!skillKey) {
      result.unresolved.push(`skill:${grant.skillId}`);
      return;
    }
    if (grant.kind === "skillRank") {
      addRank(result.ranks, skillKey, sourceId, grant.rank, Math.max);
    } else if (grant.kind === "skillChance") {
      addRank(
        result.chances,
        skillKey,
        sourceId,
        grant.amount,
        (a, b) => a + b,
      );
    } else {
      addRank(
        result.increases,
        skillKey,
        sourceId,
        grant.levels,
        (a, b) => a + b,
      );
    }
  };
  const visit = (sourceId: string, entryId: string) => {
    if (seen.has(entryId)) return;
    seen.add(entryId);
    for (const grant of handbookGrantsFor(entryId)) {
      if (grant.kind === "ability") {
        visit(grant.abilityId, grant.abilityId);
        continue;
      }
      if (grant.kind !== "choice") {
        apply(sourceId, grant, entryId);
        continue;
      }
      const pickKey = choiceKey(entryId, grant.id);
      const pick = picks[pickKey];
      if (pick === undefined) {
        result.pendingChoices.push(pickKey);
        continue;
      }
      const option = grant.options.find((entry) => entry.id === pick);
      if (!option) continue;
      usedPicks.add(pickKey);
      for (const inner of option.grants) apply(sourceId, inner, entryId);
    }
  };
  for (const { sourceId, entryId } of entries) {
    if (!ENTRY_GRANTED_ABILITIES.has(entryId)) visit(sourceId, entryId);
  }
  // A pick for an option or a choice the character doesn't have (rule data
  // changed, or the entry with the choice is gone) is kept but reported.
  for (const [pickKey, pick] of Object.entries(picks)) {
    if (!usedPicks.has(pickKey)) result.unresolved.push(`${pickKey}:${pick}`);
  }
  return result;
};

/** All handbook grants of the given entries (skills and numeric bonuses); see collectSkillGrants. */
export const collectHandbookGrants = (
  entries: readonly GrantedEntry[],
  picks: Readonly<Record<string, string>>,
): HandbookSkillGrants => collectSkillGrants(entries, picks);

// ---------------------------------------------------------------------------------------------
// Numeric bonuses (characteristics and resources area of #35). Kept apart from the skill code
// above so parallel work on other grant kinds merges cleanly.
// ---------------------------------------------------------------------------------------------

export type MovementKey = "movement" | "charge" | "run";

export interface HandbookStatGrants {
  characteristics: Partial<Record<GrantCharacteristic, SkillContribution[]>>;
  resourceMax: Partial<Record<GrantResource, SkillContribution[]>>;
  destinyPoints: SkillContribution[];
  movement: Record<MovementKey, SkillContribution[]>;
  speed: SkillContribution[];
  points: Partial<Record<GrantPointPool, SkillContribution[]>>;
  armor: SkillContribution[];
}

export const emptyStatGrants = (): HandbookStatGrants => ({
  characteristics: {},
  resourceMax: {},
  destinyPoints: [],
  movement: { movement: [], charge: [], run: [] },
  speed: [],
  points: {},
  armor: [],
});

/** Adds `amount` to the source's part (several grants of one source add up). */
const addPart = (
  parts: SkillContribution[],
  sourceId: string,
  amount: number,
) => {
  if (!amount) return;
  const existing = parts.find((part) => part.sourceId === sourceId);
  if (existing) existing.amount += amount;
  else parts.push({ sourceId, amount });
};

const isGrantCharacteristic = (
  value: string | undefined,
): value is GrantCharacteristic =>
  (GRANT_CHARACTERISTICS as readonly string[]).includes(value ?? "");

/**
 * Adds one numeric grant under `sourceId`. `pick` is the stored characteristic id for a
 * `characteristicChoice`. Returns an unresolved marker when the pick names no characteristic.
 */
const addStatGrant = (
  stats: HandbookStatGrants,
  sourceId: string,
  grant: StatGrant,
  pick: string | undefined,
): string | undefined => {
  switch (grant.kind) {
    case "characteristic":
      stats.characteristics[grant.stat] ??= [];
      addPart(stats.characteristics[grant.stat] ?? [], sourceId, grant.amount);
      return undefined;
    case "characteristicChoice": {
      if (!isGrantCharacteristic(pick)) return `characteristic:${pick}`;
      stats.characteristics[pick] ??= [];
      addPart(stats.characteristics[pick] ?? [], sourceId, grant.amount);
      return undefined;
    }
    case "resourceMax":
      stats.resourceMax[grant.resource] ??= [];
      addPart(stats.resourceMax[grant.resource] ?? [], sourceId, grant.amount);
      return undefined;
    case "destinyPoints":
      addPart(stats.destinyPoints, sourceId, grant.amount);
      return undefined;
    case "movement":
      addPart(stats.movement.movement, sourceId, grant.movement);
      addPart(stats.movement.charge, sourceId, grant.charge);
      addPart(stats.movement.run, sourceId, grant.run);
      return undefined;
    case "speed":
      addPart(stats.speed, sourceId, grant.amount);
      return undefined;
    case "points":
      stats.points[grant.pool] ??= [];
      addPart(stats.points[grant.pool] ?? [], sourceId, grant.amount);
      return undefined;
    case "armor":
      addPart(stats.armor, sourceId, grant.amount);
      return undefined;
  }
};
