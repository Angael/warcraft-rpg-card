/**
 * Why: grants rebuilt from choices (#35 "Grants rebuilt from choices", skills, characteristics
 * and resources areas). Reads the handbook's engine rule data (HANDBOOK_GRANTS from @wrpg/handbook) for
 * the entries a character's choices point at (race, origin, class, path options, talents, owned
 * abilities) and returns the grants per source: skill grants (ranks, rank increases, chance
 * bonuses) and numeric bonuses (characteristics, resource maxima, destiny points, movement,
 * speed, PU pools, armor), so derive() can rebuild them from handbook entries.
 * `walkGrants` is the one traversal (choices, followed abilities) that these and unlocks
 * (./handbookUnlocks.ts) all read.
 * Race and origin abilities are reached through their handbook parent.
 * Use in derive.ts and handbookUnlocks.ts. Rank arithmetic belongs in skills.ts.
 */
import { getSkillReferenceByKey } from "@/lib/skillReferenceData";
import type { SkillKey } from "@/types/grants/unified";
import {
  ABILITY_TEXT_INDEX,
  ALL_ADVANCES,
  type AbilityGrant,
  type ArmorSlot,
  type DerivedStatGrant,
  GRANT_CHARACTERISTICS,
  type GearCondition,
  type Grant,
  type GrantCharacteristic,
  type GrantChoiceOption,
  type GrantCondition,
  type GrantPointPool,
  type GrantResource,
  HANDBOOK_GRANTS,
  PERMANENT_FORMS,
  type SituationId,
  type StatGrant,
  type TalentProgressionGrant,
  choiceKey,
  inSituation,
  isStatGrant,
} from "@wrpg/handbook";
import type { SkillContribution, SkillRankContribution } from "./skills";

const GRANTS = HANDBOOK_GRANTS.grants;

/**
 * What the same ability printed in several books shares: its name and grants. Own interpretation: the handbook only
 * says that effects of one name do not add up (p. 11, "Efekty jednoimienne"), without mentioning passives, and we
 * hold them to it too. So "Podstawy korzystania z różdżek i kosturów" from two books still gives +5, not +10.
 */
const REPRINT_KEYS: ReadonlyMap<string, string> = new Map(
  Object.entries(GRANTS).flatMap(([id, grants]) => {
    const name = id.startsWith("ability:")
      ? ABILITY_TEXT_INDEX.abilities[id]?.name
      : undefined;
    return name ? [[id, `${name} ${JSON.stringify(grants)}`] as const] : [];
  }),
);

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

const situationsIn = (grants: readonly Grant[]): SituationId[] =>
  grants.flatMap((grant) => [
    ...(grant.when?.situation ? [grant.when.situation] : []),
    ...(grant.kind === "choice"
      ? grant.options.flatMap((option) => situationsIn(option.grants))
      : []),
  ]);
const SITUATIONS_BY_ENTRY: ReadonlyMap<string, readonly SituationId[]> =
  new Map(
    Object.entries(GRANTS).flatMap(([id, grants]) => {
      const found = situationsIn(grants);
      return found.length ? [[id, found] as const] : [];
    }),
  );

/** The situations some rule of the given entries speaks of; being on land is the usual one. */
export const situationsOf = (entryIds: Iterable<string>): SituationId[] => {
  const found = new Set<SituationId>();
  for (const id of entryIds)
    for (const situation of SITUATIONS_BY_ENTRY.get(id) ?? [])
      if (situation !== "land") found.add(situation);
  return [...found];
};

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

/** Order of what the character bought: after everything the rules give. */
export const OWNED_ORDER = Number.MAX_SAFE_INTEGER;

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
  rage?: number;
  activeStanceId?: string;
  /** Abilities switched on now (domain/abilities/use › abilitiesOn). */
  activeIds?: ReadonlySet<string>;
  mounted?: boolean;
  /** Points now and at most. */
  pools?: Partial<
    Record<"health" | "energy", { current: number; max: number }>
  >;
  gear?: ReadonlySet<GearCondition>;
  /** The situation asked about; none for the sheet itself (@wrpg/handbook › situations). */
  situation?: SituationId;
  level: number;
  /** Entries the character has, and bought ability ids. */
  ownedIds: ReadonlySet<string>;
  picks: Readonly<Record<string, string>>;
}

const holdsShare = (
  { of, below, upTo, from }: NonNullable<GrantCondition["share"]>,
  pools: GrantContext["pools"],
): boolean => {
  const pool = pools?.[of];
  if (!pool?.max) return false;
  const { current, max } = pool;
  return (
    (!below || current * below[1] < max * below[0]) &&
    (!upTo || current * upTo[1] <= max * upTo[0]) &&
    (!from || current * from[1] >= max * from[0])
  );
};

const isActive = (
  id: string,
  { activeIds, ownedIds }: Pick<GrantContext, "activeIds" | "ownedIds">,
) =>
  activeIds?.has(id) === true ||
  PERMANENT_FORMS.some(({ one, by }) => one === id && ownedIds.has(by));

/**
 * Whether a grant's `when` holds (the only implementation; the UI reads it through the walk). `gainedAt` is the level
 * its entry was gained at: while that is unknown, no "Awanse" count.
 */
export const grantApplies = (
  when: GrantCondition | undefined,
  context: GrantContext,
  gainedAt?: number,
): boolean => {
  const { level, ownedIds, picks, gear, activeStanceId, rage, mounted, pools } =
    context;
  return (
    !when ||
    ((when.minRage === undefined || (rage ?? 0) >= when.minRage) &&
      (when.activeStance === undefined ||
        when.activeStance === activeStanceId) &&
      (when.active === undefined || isActive(when.active, context)) &&
      (!when.mounted || mounted === true) &&
      (!when.share || holdsShare(when.share, pools)) &&
      (when.gear === undefined || gear?.has(when.gear) === true) &&
      (when.level === undefined || level >= when.level) &&
      (when.advances === undefined ||
        (gainedAt !== undefined && level - gainedAt >= when.advances)) &&
      (when.situation === undefined ||
        inSituation(when.situation, context.situation)) &&
      (when.has === undefined || ownedIds.has(when.has)) &&
      !when.lacks?.some((id) => ownedIds.has(id)) &&
      (when.pick === undefined || picks[when.pick.key] === when.pick.option) &&
      (when.notPick === undefined ||
        (picks[when.notPick.key] !== undefined &&
          picks[when.notPick.key] !== when.notPick.option)))
  );
};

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
  /** Every entry the character reaches; the grants of all but open quests count. */
  reachedIds: ReadonlySet<string>;
  /** The level each reached entry was gained at; one bought at an unknown level is not here. */
  gainedAt: ReadonlyMap<string, number>;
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
  /** Pending quests and lost abilities: they are reached, but nothing of theirs counts yet. */
  inactive: (entryId: string) => boolean = () => false,
  facts: Omit<GrantContext, "level" | "ownedIds" | "picks"> = {},
  /** The levels the player bought abilities at. */
  takenAt: Readonly<Record<string, number>> = {},
): WalkResult => {
  const gainedAt = new Map<string, number>();
  const seen = new Set<string>();
  const reprints = new Set<string>();
  const usedPicks = new Set<string>();
  const ownedIds = new Set([
    ...entries.map(({ entryId }) => entryId),
    ...boughtIds,
  ]);
  const context: GrantContext = {
    level,
    ownedIds,
    picks,
    ...facts,
  };
  const result: WalkResult = {
    grants: [],
    choices: [],
    reachedIds: seen,
    gainedAt,
    context,
    pendingChoices: [],
    unresolvedPicks: [],
  };
  const matches = (when: GrantCondition | undefined, entryId: string) =>
    grantApplies(when, context, gainedAt.get(entryId));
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
    if (!matches(grant.when, entryId)) {
      if (grant.kind === "characteristicChoice")
        usedPicks.add(choiceKey(entryId, grant.id));
      return;
    }
    const order = Math.max(sourceOrder, grant.when?.level ?? sourceOrder);
    if (grant.kind === "points" && grant.perLevelUp) {
      if (level <= 1) return;
      result.grants.push({
        sourceId,
        entryId,
        order,
        grant: {
          kind: "points",
          pool: grant.pool,
          amount: grant.amount * (level - 1),
        },
      });
      return;
    }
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
      visit(
        root,
        grant.abilityId,
        grant.abilityId,
        order,
        givenAt(entryId, grant),
      );
  };
  /** An ability given by another entry comes with it, or later when the grant itself waits for a level. */
  const givenAt = (
    entryId: string,
    {
      when,
      advancesFrom,
    }: Pick<AbilityGrant, "advancesFrom"> & {
      when?: GrantCondition;
    },
  ) => {
    if (advancesFrom === "all") return ALL_ADVANCES;
    const from = gainedAt.get(entryId);
    return from === undefined
      ? undefined
      : Math.max(
          from + (when?.advances ?? 0),
          when?.level ?? 0,
          advancesFrom ?? 0,
        );
  };
  const visit = (
    root: GrantedEntry,
    sourceId: string,
    entryId: string,
    order: number,
    level: number | undefined,
  ) => {
    if (seen.has(entryId)) return;
    seen.add(entryId);
    const bought = takenAt[entryId];
    const gained =
      level !== undefined && bought !== undefined
        ? Math.min(level, bought)
        : (level ?? bought);
    if (gained !== undefined) gainedAt.set(entryId, gained);
    if (inactive(entryId)) {
      // Its picks stay saved for when the quest is done again.
      for (const grant of handbookGrantsFor(entryId)) {
        if (grant.kind === "choice" || grant.kind === "characteristicChoice")
          usedPicks.add(choiceKey(entryId, grant.id));
      }
      return;
    }
    const reprint = REPRINT_KEYS.get(entryId);
    if (reprint) {
      if (reprints.has(reprint)) return;
      reprints.add(reprint);
    }
    for (const grant of handbookGrantsFor(entryId)) {
      if (
        grant.kind === "talentOption" ||
        grant.kind === "talentLoss" ||
        grant.kind === "talentAlternative" ||
        grant.kind === "talentTree"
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
      if (!matches(grant.when, entryId)) {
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
      // What was bought has no order of its own; anything else was gained at the level its order says.
      visit(
        root,
        sourceId,
        entryId,
        order ?? 0,
        order === OWNED_ORDER ? undefined : Math.max(1, order ?? 0),
      );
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
      visit(
        root,
        grant.abilityId,
        grant.abilityId,
        order,
        givenAt(entryId, grant),
      );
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
): HandbookSkillGrants => {
  const result: HandbookSkillGrants = {
    ranks: {},
    increases: {},
    chances: {},
    stats: emptyStatGrants(),
    pendingChoices: walked.pendingChoices,
    unresolved: [...walked.unresolvedPicks],
  };
  for (const { sourceId, entryId, grant } of walked.grants) {
    if (isStatGrant(grant)) {
      const problem = addStatGrant(
        result.stats,
        sourceId,
        grant,
        grant.kind === "characteristicChoice"
          ? picks[choiceKey(entryId, grant.id)]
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
  /** A form with ranges of its own instead of the character's. */
  fixedMovement?: { sourceId: string } & Record<MovementKey, number>;
  speed: SkillContribution[];
  points: Partial<Record<GrantPointPool, SkillContribution[]>>;
  armor: (SkillContribution & { unlessArmorInSlot?: ArmorSlot })[];
  /** Numbers with a formula of their own (Odwaga, Szarża's damage…): derive() puts them together. */
  sheet: {
    sourceId: string;
    grant: DerivedStatGrant & { when?: GrantCondition };
  }[];
}

export const emptyStatGrants = (): HandbookStatGrants => ({
  characteristics: {},
  resourceMax: {},
  destinyPoints: [],
  movement: { movement: [], charge: [], run: [] },
  speed: [],
  points: {},
  armor: [],
  sheet: [],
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
    case "characteristic": {
      const { stat, amount } = grant;
      stats.characteristics[stat] ??= [];
      addPart(stats.characteristics[stat] ?? [], sourceId, amount);
      return undefined;
    }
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
      if (grant.fixed) {
        const { movement, charge, run } = grant;
        stats.fixedMovement = { sourceId, movement, charge, run };
        break;
      }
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
    case "armor": {
      const { amount, unlessArmorInSlot } = grant;
      if (unlessArmorInSlot)
        stats.armor.push({ sourceId, amount, unlessArmorInSlot });
      else addPart(stats.armor, sourceId, amount);
      return undefined;
    }
    case "derivedStat":
      stats.sheet.push({ sourceId, grant });
      return undefined;
  }
};
