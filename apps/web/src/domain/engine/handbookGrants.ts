/**
 * Why: skill grants rebuilt from choices (#35 "Grants rebuilt from choices", skills area). Reads
 * the handbook's engine rule data (@wrpg/handbook/grants.json) for the entries a character's
 * choices point at (race, origin, class, path options, talents, owned abilities) and returns the
 * skill grants per source (ranks, rank increases, chance bonuses), so derive() needs no v1 rule
 * data or stored ledger for them. `walkGrants` is the one traversal (choices, followed abilities)
 * that skills and unlocks (./handbookUnlocks.ts) both read.
 * Race and origin abilities are reached only through their race or origin (handbook parentage),
 * never through v1 ownership: v1 race books miss some and hold other races' abilities.
 * Use in: derive.ts (skill grants), inputs.ts (translating a v1 pick into a choice option id).
 * Keep out: rank arithmetic (./skills.ts), id translation (./idMap), v1 rule data.
 */
import { SKILL_REFERENCES } from "@/lib/skillReferenceData";
import type { SkillKey } from "@/types/grants/unified";
import {
  type Grant,
  type GrantChoiceOption,
  type HandbookGrants,
  choiceKey,
} from "@wrpg/handbook";
import GRANTS_FILE from "@wrpg/handbook/grants.json";
import { mapV1Id } from "./idMap/idMap";
import type { SkillContribution } from "./skills";

const GRANTS = (GRANTS_FILE as HandbookGrants).grants;

/** Abilities a race or origin gives (`ability` grants): they count only through it. */
const ENTRY_GRANTED_ABILITIES: ReadonlySet<string> = new Set(
  Object.entries(GRANTS).flatMap(([entryId, grants]) =>
    entryId.startsWith("race:") || entryId.startsWith("origin:")
      ? grants.flatMap((grant) =>
          grant.kind === "ability" ? [grant.abilityId] : [],
        )
      : [],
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

/** The option of a choice whose grants give `abilityId` (class starter ability picks). */
export const choiceOptionGivingAbility = (
  entryId: string,
  choiceId: string,
  abilityId: string,
): string | undefined =>
  handbookChoiceOptions(entryId, choiceId)?.find((option) =>
    option.grants.some(
      (grant) => grant.kind === "ability" && grant.abilityId === abilityId,
    ),
  )?.id;

/** Skill key of a handbook skill id (undefined when the sheet has no such skill). */
export const skillKeyOf = (handbookSkillId: string): SkillKey | undefined =>
  SKILL_KEY_BY_HANDBOOK_ID.get(handbookSkillId);

/** An entry the character has, and the breakdown source its grants show under. */
export interface GrantedEntry {
  sourceId: string;
  entryId: string;
  /**
   * When the source was gained: 0 creation, then the path level or talent tier; owned abilities
   * last. Unlock and modification grants apply in this order (FORMAT.md › Grants).
   */
  order?: number;
}

export interface HandbookSkillGrants {
  /** `skillRank` grants: per source, the highest rank it gives. */
  ranks: Record<SkillKey, SkillContribution[]>;
  /** `skillRankIncrease` grants: per source, the free levels it adds. */
  increases: Record<SkillKey, SkillContribution[]>;
  /** `skillChance` grants: per source, the chance bonus it adds. */
  chances: Record<SkillKey, SkillContribution[]>;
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

/** One grant reached from the character's choices, with the source it counts under. */
export interface ReachedGrant {
  /** Breakdown source ("race:x", a path decision source id, an ability id…). */
  sourceId: string;
  /** The entry whose grants list holds it (for a choice option: the entry with the choice). */
  entryId: string;
  /** Order of the source (see `GrantedEntry.order`); ties keep reach order. */
  order: number;
  grant: Exclude<Grant, { kind: "choice" }>;
}

export interface WalkResult {
  grants: ReachedGrant[];
  /** Choices with no pick yet (`<entryId>/<choiceId>`). */
  pendingChoices: string[];
  /** Picks for no granted choice or no option ("<choiceKey>:<pick>"). */
  unresolvedPicks: string[];
}

/**
 * Every grant the given entries reach, choice picks resolved. An entry counts once, under the
 * first source that reaches it: a talent is both a talent pick and an owned ability, and its
 * grants must not apply twice. `ability` grants are followed (the ability's own grants show under
 * its own id) and are themselves returned, so ownership is known. A race or origin ability passed
 * in directly is skipped, since only its race or origin gives it.
 */
export const walkGrants = (
  entries: readonly GrantedEntry[],
  picks: Readonly<Record<string, string>>,
): WalkResult => {
  const result: WalkResult = {
    grants: [],
    pendingChoices: [],
    unresolvedPicks: [],
  };
  const seen = new Set<string>();
  const usedPicks = new Set<string>();
  const reach = (
    sourceId: string,
    entryId: string,
    order: number,
    grant: Exclude<Grant, { kind: "choice" }>,
  ) => {
    result.grants.push({ sourceId, entryId, order, grant });
    if (grant.kind === "ability")
      visit(grant.abilityId, grant.abilityId, order);
  };
  const visit = (sourceId: string, entryId: string, order: number) => {
    if (seen.has(entryId)) return;
    seen.add(entryId);
    for (const grant of handbookGrantsFor(entryId)) {
      if (grant.kind !== "choice") {
        reach(sourceId, entryId, order, grant);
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
      for (const inner of option.grants) reach(sourceId, entryId, order, inner);
    }
  };
  for (const { sourceId, entryId, order } of entries) {
    if (!ENTRY_GRANTED_ABILITIES.has(entryId))
      visit(sourceId, entryId, order ?? 0);
  }
  // A pick for an option or a choice the character doesn't have (rule data
  // changed, or the entry with the choice is gone) is kept but reported.
  for (const [pickKey, pick] of Object.entries(picks)) {
    if (!usedPicks.has(pickKey))
      result.unresolvedPicks.push(`${pickKey}:${pick}`);
  }
  return result;
};

/**
 * Skill grants of the given entries (see `walkGrants` for which entries count). Ranks of one
 * source combine by max (a v1 path option can bundle several handbook options), increases and
 * chance bonuses add up.
 */
export const collectSkillGrants = (
  entries: readonly GrantedEntry[],
  picks: Readonly<Record<string, string>>,
): HandbookSkillGrants => {
  const walked = walkGrants(entries, picks);
  const result: HandbookSkillGrants = {
    ranks: {},
    increases: {},
    chances: {},
    pendingChoices: walked.pendingChoices,
    unresolved: [...walked.unresolvedPicks],
  };
  for (const { sourceId, grant } of walked.grants) {
    if (
      grant.kind !== "skillRank" &&
      grant.kind !== "skillRankIncrease" &&
      grant.kind !== "skillChance"
    )
      continue;
    const skillKey = skillKeyOf(grant.skillId);
    if (!skillKey) {
      result.unresolved.push(`skill:${grant.skillId}`);
      continue;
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
  }
  return result;
};
