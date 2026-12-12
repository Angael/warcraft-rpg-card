/**
 * Why: grants rebuilt from choices (#35 "Grants rebuilt from choices", skills, characteristics
 * and resources areas). Reads the handbook's engine rule data (HANDBOOK_GRANTS from @wrpg/handbook) for
 * the entries a character's choices point at (race, origin, class, path options, talents, owned
 * abilities) and returns the grants per source: skill grants (ranks, rank increases, chance
 * bonuses) and numeric bonuses (characteristics, resource maxima, destiny points, movement,
 * speed, PU pools, armor), so derive() can rebuild them from handbook entries.
 * Active combat stat bonuses use the same collector, with their own temporary characteristic parts.
 * `walkGrants` is the one traversal (choices, followed abilities) that these and unlocks
 * (./handbookUnlocks.ts) all read.
 * Race and origin abilities are reached through their handbook parent.
 * Use in derive.ts and handbookUnlocks.ts. Rank arithmetic belongs in skills.ts.
 */
import { getSkillReferenceByKey } from "@/lib/skillReferenceData";
import type { SkillKey } from "@/types/grants/unified";
import {
  type CombatBonus,
  GRANT_CHARACTERISTICS,
  type Grant,
  type GrantCharacteristic,
  type GrantChoiceOption,
  type GrantCondition,
  type GrantDerivedStat,
  type GrantPointPool,
  type GrantResource,
  HANDBOOK_GRANTS,
  type StatGrant,
  type TalentProgressionGrant,
  choiceKey,
  isStatGrant,
} from "@wrpg/handbook";
import type { SkillContribution, SkillRankContribution } from "./skills";

const GRANTS = HANDBOOK_GRANTS.grants;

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

/** The handbook grants of one entry ([] when it has none). */
export const handbookGrantsFor = (entryId: string): readonly Grant[] =>
  GRANTS[entryId] ?? [];

/** The effects of selecting this path option in place of a talent. */
export const talentAlternativeFor = (entryId: string) =>
  handbookGrantsFor(entryId).find(
    (grant) => grant.kind === "talentAlternative",
  );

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

/** An entry the character has, and the breakdown source its grants show under. */
export interface GrantedEntry {
  sourceId: string;
  entryId: string;
  /**
   * When the source was gained: 0 creation, then the path level or talent tier; owned abilities
   * last. Unlock and modification grants apply in this order (FORMAT.md › Grants).
   */
  order?: number;
  alternative?: true;
}

export interface HandbookSkillGrants {
  /** `skillRank` grants: per source, the highest rank it gives. */
  ranks: Record<SkillKey, SkillRankContribution[]>;
  /** `skillRankIncrease` grants: per source, the free levels it adds. */
  increases: Record<SkillKey, SkillContribution[]>;
  /** `skillChance` grants: per source, the chance bonus it adds. */
  chances: Record<SkillKey, SkillContribution[]>;
  /** Numeric bonuses (characteristics, resources, destiny, movement, speed, PU, armor). */
  stats: HandbookStatGrants;
  temporaryCharacteristics: HandbookStatGrants["characteristics"];
  /** Choices with no pick yet (`<entryId>/<choiceId>`). */
  pendingChoices: string[];
  /** Picks for no granted choice or no option, and unknown skills ("<what>:<id>"). */
  unresolved: string[];
}

/** Adds a `skillRank` grant: one source's grants combine to the widest span of levels. */
const addRankSpan = (
  target: Record<SkillKey, SkillRankContribution[]>,
  skillKey: SkillKey,
  sourceId: string,
  { rank, firstRank = 1 }: Extract<Grant, { kind: "skillRank" }>,
) => {
  target[skillKey] ??= [];
  const parts = target[skillKey];
  const existing = parts.find((part) => part.sourceId === sourceId);
  const first = existing
    ? Math.min(existing.firstRank ?? 1, firstRank)
    : firstRank;
  const part: SkillRankContribution = {
    sourceId,
    amount: Math.max(existing?.amount ?? 0, rank),
    ...(first > 1 ? { firstRank: first } : {}),
  };
  if (existing) parts[parts.indexOf(existing)] = part;
  else parts.push(part);
};

const addAmount = (
  target: Record<SkillKey, SkillContribution[]>,
  skillKey: SkillKey,
  sourceId: string,
  amount: number,
) => {
  target[skillKey] ??= [];
  const parts = target[skillKey];
  const existing = parts.find((part) => part.sourceId === sourceId);
  if (existing) existing.amount += amount;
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
  grant: Exclude<Grant, { kind: "choice" } | TalentProgressionGrant>;
}

/** What a grant's `when` is judged against. */
export interface GrantContext {
  level: number;
  /** Entries the character has, and bought ability ids. */
  ownedIds: ReadonlySet<string>;
  picks: Readonly<Record<string, string>>;
}

/** Whether a grant's `when` holds (the only implementation; the UI reads it through the walk). */
export const grantApplies = (
  when: GrantCondition | undefined,
  { level, ownedIds, picks }: GrantContext,
): boolean =>
  !when ||
  ((when.level === undefined || level >= when.level) &&
    (when.has === undefined || ownedIds.has(when.has)) &&
    (when.pick === undefined || picks[when.pick.key] === when.pick.option) &&
    (when.notPick === undefined ||
      (picks[when.notPick.key] !== undefined &&
        picks[when.notPick.key] !== when.notPick.option)));

/** A choice the character has now (its `when` holds), picked or not. */
export interface ActiveChoice {
  /** `choiceKey(entryId, grant.id)`. */
  key: string;
  /** The entry whose grants hold the choice. */
  entryId: string;
  /** The character's own entry that leads to it (a race for a race ability's choice). */
  root: GrantedEntry;
  grant: Extract<Grant, { kind: "choice" | "characteristicChoice" }>;
  /** The stored pick. */
  pick: string | undefined;
}

export interface WalkResult {
  grants: ReachedGrant[];
  /** Every active choice, once, in reach order. */
  choices: ActiveChoice[];
  /** Every entry whose own grants count. */
  reachedIds: ReadonlySet<string>;
  context: GrantContext;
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
  level: number,
  /** Abilities the character owns outside grants (bought): an `abilityOrPoints` gives PU. */
  boughtIds: ReadonlySet<string> = new Set(),
): WalkResult => {
  const seen = new Set<string>();
  const usedPicks = new Set<string>();
  const ownedIds = new Set([
    ...entries.map(({ entryId }) => entryId),
    ...boughtIds,
  ]);
  const context: GrantContext = { level, ownedIds, picks };
  const result: WalkResult = {
    grants: [],
    choices: [],
    reachedIds: seen,
    context,
    pendingChoices: [],
    unresolvedPicks: [],
  };
  const matches = (when: GrantCondition | undefined) =>
    grantApplies(when, context);
  // "The ability, or PU if you already own it": judged after the walk (see below).
  const deferred: Array<{
    root: GrantedEntry;
    sourceId: string;
    entryId: string;
    order: number;
    grant: Extract<Grant, { kind: "abilityOrPoints" }>;
  }> = [];
  const reach = (
    root: GrantedEntry,
    sourceId: string,
    entryId: string,
    sourceOrder: number,
    grant: Exclude<Grant, { kind: "choice" } | TalentProgressionGrant>,
  ) => {
    if (!matches(grant.when)) {
      if (grant.kind === "characteristicChoice")
        usedPicks.add(choiceKey(entryId, grant.id));
      return;
    }
    const order = Math.max(sourceOrder, grant.when?.level ?? sourceOrder);
    if (grant.kind === "abilityOrPoints") {
      deferred.push({ root, sourceId, entryId, order, grant });
      return;
    }
    // "+N do wybranej Cechy": its pick is stored like a choice's; no pick, no bonus.
    if (grant.kind === "characteristicChoice") {
      const pickKey = choiceKey(entryId, grant.id);
      result.choices.push({
        key: pickKey,
        entryId,
        root,
        grant,
        pick: picks[pickKey],
      });
      if (picks[pickKey] === undefined) {
        result.pendingChoices.push(pickKey);
        return;
      }
      usedPicks.add(pickKey);
    }
    result.grants.push({ sourceId, entryId, order, grant });
    if (grant.kind === "ability")
      visit(root, grant.abilityId, grant.abilityId, order);
  };
  const visit = (
    root: GrantedEntry,
    sourceId: string,
    entryId: string,
    order: number,
  ) => {
    if (seen.has(entryId)) return;
    seen.add(entryId);
    for (const grant of handbookGrantsFor(entryId)) {
      if (
        grant.kind === "talentOption" ||
        grant.kind === "talentLoss" ||
        grant.kind === "talentAlternative"
      )
        continue;
      if (grant.kind !== "choice") {
        reach(root, sourceId, entryId, order, grant);
        continue;
      }
      const pickKey = choiceKey(entryId, grant.id);
      const pick = picks[pickKey];
      // Picks inside an inactive choice or another option stay saved for when it comes back.
      for (const inner of grant.options.flatMap((option) => option.grants))
        if (inner.kind === "characteristicChoice")
          usedPicks.add(choiceKey(entryId, inner.id));
      if (!matches(grant.when)) {
        usedPicks.add(pickKey);
        continue;
      }
      result.choices.push({ key: pickKey, entryId, root, grant, pick });
      if (pick === undefined) {
        result.pendingChoices.push(pickKey);
        continue;
      }
      const option = grant.options.find((entry) => entry.id === pick);
      if (!option) continue;
      usedPicks.add(pickKey);
      const choiceOrder = Math.max(order, grant.when?.level ?? order);
      for (const inner of option.grants)
        reach(root, sourceId, entryId, choiceOrder, inner);
    }
  };
  const alternatives = new Set(
    entries
      .filter(({ alternative }) => alternative)
      .map(({ entryId }) => entryId),
  );
  for (const root of entries) {
    const { sourceId, entryId, order, alternative } = root;
    if (alternative) {
      for (const grant of handbookGrantsFor(entryId)) {
        if (
          grant.kind !== "talentAlternative" ||
          grant.level !== order ||
          level < grant.level
        )
          continue;
        for (const inner of grant.grants)
          reach(root, sourceId, entryId, grant.level, inner);
      }
    } else if (!ENTRY_GRANTED_ABILITIES.has(entryId)) {
      visit(root, sourceId, entryId, order ?? 0);
      if (!alternatives.has(entryId)) {
        for (const grant of handbookGrantsFor(entryId)) {
          if (grant.kind !== "talentAlternative") continue;
          for (const inner of grant.grants)
            if (inner.kind === "characteristicChoice")
              usedPicks.add(choiceKey(entryId, inner.id));
        }
      }
    }
  }
  // Owned when bought, or given by a source gained at the same level or earlier (a talent picked
  // at a lower tier, an `ability` grant, an earlier `abilityOrPoints` that gave it). In source
  // order, so a second one for the same ability gives the PU.
  const ownedAt = (abilityId: string, order: number, entryId: string) =>
    boughtIds.has(abilityId) ||
    entries.some(
      (entry) => entry.entryId === abilityId && (entry.order ?? 0) <= order,
    ) ||
    result.grants.some(
      (reached) =>
        reached.grant.kind === "ability" &&
        reached.grant.abilityId === abilityId &&
        reached.entryId !== entryId &&
        reached.order <= order,
    );
  deferred.sort((a, b) => a.order - b.order);
  for (const { root, sourceId, entryId, order, grant } of deferred) {
    if (ownedAt(grant.abilityId, order, entryId))
      result.grants.push({
        sourceId,
        entryId,
        order,
        grant: { kind: "points", pool: grant.pool, amount: grant.amount },
      });
    else {
      result.grants.push({
        sourceId,
        entryId,
        order,
        grant: { kind: "ability", abilityId: grant.abilityId },
      });
      visit(root, grant.abilityId, grant.abilityId, order);
    }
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
 * source combine by max, while increases and
 * chance bonuses add up.
 */
export const collectSkillGrants = (
  entries: readonly GrantedEntry[],
  picks: Readonly<Record<string, string>>,
  level: number,
  boughtIds?: ReadonlySet<string>,
): HandbookSkillGrants => {
  return collectWalkedSkillGrants(
    walkGrants(entries, picks, level, boughtIds),
    picks,
  );
};

export const collectWalkedSkillGrants = (
  walked: WalkResult,
  picks: Readonly<Record<string, string>>,
  combatGrants: readonly {
    sourceId: string;
    grant: Extract<CombatBonus, { kind: "stat" }>["grant"];
  }[] = [],
): HandbookSkillGrants => {
  const result: HandbookSkillGrants = {
    ranks: {},
    increases: {},
    chances: {},
    stats: emptyStatGrants(),
    temporaryCharacteristics: {},
    pendingChoices: walked.pendingChoices,
    unresolved: [...walked.unresolvedPicks],
  };
  const temporaryStats = {
    ...result.stats,
    characteristics: result.temporaryCharacteristics,
  };
  for (const reached of [...walked.grants, ...combatGrants]) {
    const { sourceId, grant } = reached;
    if (isStatGrant(grant)) {
      const problem = addStatGrant(
        "entryId" in reached ? result.stats : temporaryStats,
        sourceId,
        grant,
        grant.kind === "characteristicChoice" && "entryId" in reached
          ? picks[choiceKey(reached.entryId, grant.id)]
          : undefined,
      );
      if (problem) result.unresolved.push(problem);
      continue;
    }
    if (
      grant.kind !== "skillRank" &&
      grant.kind !== "skillRankIncrease" &&
      grant.kind !== "skillChance"
    )
      continue;
    const skillKey = getSkillReferenceByKey(grant.skillId)?.id;
    if (!skillKey) {
      result.unresolved.push(`skill:${grant.skillId}`);
      continue;
    }
    if (grant.kind === "skillRank") {
      addRankSpan(result.ranks, skillKey, sourceId, grant);
    } else if (grant.kind === "skillChance") {
      addAmount(result.chances, skillKey, sourceId, grant.amount);
    } else {
      addAmount(result.increases, skillKey, sourceId, grant.levels);
    }
  }
  return result;
};

/** All handbook grants of the given entries (skills and numeric bonuses); see collectSkillGrants. */
export const collectHandbookGrants = (
  entries: readonly GrantedEntry[],
  picks: Readonly<Record<string, string>>,
  level: number,
  boughtIds?: ReadonlySet<string>,
): HandbookSkillGrants => collectSkillGrants(entries, picks, level, boughtIds);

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
  /** Flat `derivedStat` bonuses (magic resistance, courage, carry capacity…). */
  derived: Partial<Record<GrantDerivedStat, SkillContribution[]>>;
  /** Formula amounts ("3+1/5 poziomu"), computed by derive() for the character. */
  formulas: FormulaStatGrant[];
}

/** A grant whose amount is a handbook formula; `target` says what it raises. */
export interface FormulaStatGrant {
  sourceId: string;
  target:
    | { kind: "characteristic"; stat: GrantCharacteristic }
    | { kind: "resourceMax"; resource: GrantResource }
    | { kind: "derivedStat"; stat: GrantDerivedStat };
  formula: string;
}

export const emptyStatGrants = (): HandbookStatGrants => ({
  characteristics: {},
  resourceMax: {},
  destinyPoints: [],
  movement: { movement: [], charge: [], run: [] },
  speed: [],
  points: {},
  armor: [],
  derived: {},
  formulas: [],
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
  if (
    (grant.kind === "characteristic" ||
      grant.kind === "resourceMax" ||
      grant.kind === "derivedStat") &&
    typeof grant.amount === "string"
  ) {
    stats.formulas.push({
      sourceId,
      target:
        grant.kind === "resourceMax"
          ? { kind: grant.kind, resource: grant.resource }
          : grant.kind === "characteristic"
            ? { kind: grant.kind, stat: grant.stat }
            : { kind: grant.kind, stat: grant.stat },
      formula: grant.amount,
    });
    return undefined;
  }
  switch (grant.kind) {
    case "characteristic":
      stats.characteristics[grant.stat] ??= [];
      addPart(
        stats.characteristics[grant.stat] ?? [],
        sourceId,
        Number(grant.amount),
      );
      return undefined;
    case "characteristicChoice": {
      if (!isGrantCharacteristic(pick)) return `characteristic:${pick}`;
      stats.characteristics[pick] ??= [];
      addPart(stats.characteristics[pick] ?? [], sourceId, grant.amount);
      return undefined;
    }
    case "resourceMax":
      stats.resourceMax[grant.resource] ??= [];
      addPart(
        stats.resourceMax[grant.resource] ?? [],
        sourceId,
        Number(grant.amount),
      );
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
    case "derivedStat":
      stats.derived[grant.stat] ??= [];
      addPart(stats.derived[grant.stat] ?? [], sourceId, Number(grant.amount));
      return undefined;
  }
};
