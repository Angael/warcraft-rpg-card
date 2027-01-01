/**
 * Why: pure derive(inputs) for #35. Rebuilds every grant from the player's
 * choices (race, origin, class creation picks, path and talent decisions,
 * alchemy quests) and calculates the sheet with a per-source breakdown, so
 * nothing computed has to be stored in the save. Skill grants (ranks, rank
 * increases, chance bonuses) come from the handbook's grant data
 * (./handbookGrants.ts) for every entry the choices point at: race and origin
 * (with their handbook child abilities), class, path options, talents and
 * other owned abilities. So do the numeric bonuses (characteristics, resource
 * maxima, destiny points, movement, speed, PU pools, armor), abilities, book
 * access, circles, book-wide ability chance bonuses, free alchemy recipes and
 * ability modifications (./handbookUnlocks.ts). Resources an entry gives
 * (`pool` grants: Gniew, "Triumf") come from ./pools.ts. Path options and talents come from
 * the picks and the level (./progression.ts); "the ability, or PU if owned" is a handbook grant
 * (`abilityOrPoints`). An ability that is a quest gives its grants only once it is done (domain/quests);
 * some quests are done by what the sheet itself says, so derive() repeats until no more of them complete.
 * Old saves: the v1 migrator (domain/save) keeps what the v1 ledger granted
 * above the handbook as explicit save data: custom skill grants
 * (`customSkillRanks`, source LEGACY_GRANT_SOURCE), `v1:legacy-grant`
 * modifiers and custom abilities (`customAbilityIds`, `v1:legacy-ability`).
 * FORMER LIMITATION (fixed by the unlocks area): `abilities` (the ability list) was
 * still v1 ownership (v1 race books, decisions), while skill grants follow the
 * handbook's race/origin parentage. They can disagree: a race ability the v1
 * book lacks gives its skill grant but is not in `abilities` (Grummle
 * "Obładowani Handlarze"), and another race's ability a v1 book holds is in
 * `abilities` but gives nothing (Hozeni "Gibka Małpa" for Furbolgi).
 * Use in: the live sheet, through ./characterDerived.ts, and save hydration (domain/save/saveV2.ts).
 * Inputs are ids only (./inputs.ts); nothing here matches by display name.
 * Abilities are keyed by handbook id, so two v1 ids for the same handbook
 * entry merge into one ability instead of overwriting each other.
 * Skills are calculated in ./skills.ts; modifiers (manual edits) are added
 * on top of grants, never as overrides.
 * Keep out: state mutation, one-off actions (current HP on level-up), UI.
 * Formulas come from @/lib/calculations so they cannot drift from main.
 */
import { isStrike } from "@/domain/abilities/abilityTypes";
import {
  FIELD_EXPERIENCE_ID,
  HERBALISM_QUESTS,
} from "@/domain/alchemy/handbookAlchemy";
import { boughtRecipeCount } from "@/domain/alchemy/recipeSlots";
import {
  type MissingGearFact,
  missingGearFacts,
} from "@/domain/character/missingGearFacts";
import { type QuestState, isQuest, questState } from "@/domain/quests/quests";
import {
  calculateCharge,
  calculateCriticalHitChance,
  calculateMaxHealth,
  calculateMaxStamina,
  calculateMovement,
  calculatePreparationPoints,
  calculateRun,
} from "@/lib/calculations";
import {
  SKILL_REFERENCES,
  getSkillReferenceByKey,
} from "@/lib/skillReferenceData";
import { CHARACTERISTICS, type Characteristic } from "@/types/enums";
import type {
  SkillKey,
  UnifiedResourceMaxBonuses,
} from "@/types/grants/unified";
import {
  type AbilityMechanics,
  DERIVED_STATS,
  type DerivedStat,
  type GrantPointPool,
  type PoolResource,
  type SituationId,
} from "@wrpg/handbook";
import { abilityCount } from "./abilityCounts";
import {
  BASE_DESTINY_POINTS,
  type EngineInputs,
  type EngineModifier,
  LEGACY_ABILITY_SOURCE,
} from "./baseInputs";
import { CLASS_RESOURCES, type ClassResourceKey } from "./classResources";
import { type ScaleValues, hasScales, resolveScales } from "./grantScales";
import {
  type GrantedEntry,
  type MovementKey,
  OWNED_ORDER,
  type WalkResult,
  collectWalkedSkillGrants,
  situationsOf,
  walkGrants,
} from "./handbookGrants";
import {
  type AbilityModification,
  type AbilityPointPool,
  type ChangedValue,
  type HandbookSchoolId,
  collectUnlocks,
  effectiveAbility,
  handbookNameOf,
  handbookSchoolOf,
} from "./handbookUnlocks";
import { type PoolRule, poolRules } from "./pools";
import { listsAsAbility, progressionState } from "./progression";
import {
  type DerivedRiding,
  RIDING_ACTIONS_LABEL,
  RIDING_SKILL_ID,
  ridingEffects,
  ridingModifiers,
} from "./riding";
import {
  type DerivedSkill,
  type SkillContribution,
  type SkillsInputs,
  deriveSkills,
} from "./skills";

import {
  type StartingDuplicateRefunds,
  startingDuplicateRefunds,
} from "./startingDuplicateRefunds";

export type { DerivedSkill } from "./skills";

export type { AbilityPointPool, HandbookSchoolId } from "./handbookUnlocks";

export interface Contribution {
  sourceId: string;
  amount: number;
}

/** A value with the per-source parts it is made of ("+5 from talent X"). */
export interface Breakdown {
  total: number;
  parts: Contribution[];
}

export type ResourceBonusKey =
  | keyof UnifiedResourceMaxBonuses
  | ClassResourceKey
  | "rage";
export type PointsBonusKey = GrantPointPool | "alchemyRecipePu";
export const POINTS_BONUS_KEYS: readonly PointsBonusKey[] = [
  "generalPu",
  "freeBasicPu",
  "battleSkillPu",
  "advancedSkillPu",
  "abilityPu",
  "alchemyRecipePu",
];

export interface DerivedCharacteristic {
  base: number;
  grants: Breakdown;
  development: number;
  /** Permanent characteristic modifiers (equipment, GM gifts…). */
  equipment: Breakdown;
  /** Temporary characteristic modifiers. */
  temporary: Breakdown;
  total: number;
}

export interface DerivedAbility {
  /** Handbook id (ability, talent or path option entry). */
  handbookId: string;
  /** Sources that give it ([`LEGACY_ABILITY_SOURCE`] for a legacy one). */
  grantedBy: string[];
  /** Sources that remove this ability or refund its book. */
  lost?: string[];
  bought: boolean;
  /** Owned only because the v1 save says so: no handbook grant and not bought. */
  legacy: boolean;
  /** Display name: the latest `modifyAbility` rename, else the handbook name if known. */
  name?: string;
  /**
   * The ability's prose when a transformation replaced it ("Forma Kota" → "Forma Kobry"): the
   * sheet shows it instead of the handbook text. Stat lines stay the base ability's.
   */
  text?: string;
  /** Handbook cost, cooldown, range and cast time, before modifications. */
  baseMechanics?: AbilityMechanics;
  /** Effective cost, cooldown, range and cast time (handbook + modifications). */
  mechanics?: AbilityMechanics;
  /** Damage, healing or shield formulas a modification changed. */
  values?: ChangedValue[];
  /** Per-source modifications (rename, notes, mechanics ops), in apply order. */
  modifications: AbilityModification[];
  /** The level it was gained at, for its "Awanse"; absent when it was bought and the player did not say. */
  gainedAt?: number;
  /** How many levels ago that was; 0 while it is unknown. */
  advances?: number;
  /**
   * Standing success chance bonus from `abilityChance` and `schoolChance` grants.
   */
  chanceBonus: Breakdown;
}

export type AlchemyCircleKey = "0" | "1" | "2" | "3";

/** A class pool, with the handbook entry that gives it and its maximum as written there. */
export interface DerivedPool extends Pick<PoolRule, "entryId" | "formula"> {
  max: number;
  bonus: Breakdown;
}

/** The grants' part of a number with its own formula (lib/calculations has the formula). */
export interface DerivedStatModifiers {
  averageShields?: true;
  /** Chances to block that need no shield: `amount` alone, `more` beside another. */
  own?: { sourceId: string; amount: number; more: number }[];
  /** Whole bonuses. */
  bonus: Breakdown;
  /** "1/20 STA": further terms of the formula; the sum is rounded down once. */
  terms: { characteristic: Characteristic; points: number }[];
  /** Another characteristic counts in place of the formula's own, because it is higher. */
  useHigherOf?: { from: Characteristic; to: Characteristic; sourceId: string };
}

export interface DerivedCharacter {
  /** Class identity used by rules that check access to class books. */
  classId?: EngineInputs["classId"];
  level: number;
  characteristics: Record<Characteristic, DerivedCharacteristic>;
  skills: Record<SkillKey, DerivedSkill>;
  resources: {
    /** `replacedBy`: the character has no Życie, and that pool takes the hits (max is 0, ./pools.ts). */
    health: { max: number; bonus: Breakdown; replacedBy?: "energy" };
    /** Energia and Gniew, each only when the character has it (./pools.ts). */
    energy?: DerivedPool;
    rage?: DerivedPool;
    stamina: { max: number; bonus: Breakdown };
    preparationPoints: { max: number; bonus: Breakdown };
    destinyPoints: { max: number; bonus: Breakdown };
    /** Class resources, each only when the character owns the ability that gives it (./pools.ts). */
    triumph?: DerivedPool;
    runicPower?: DerivedPool;
  };
  armorBonus: Breakdown;
  improvisedHit: Breakdown;
  missingGear: Partial<Record<string, MissingGearFact>>;
  /** What grants and items change in Odwaga, Szarża's damage, Obciążenie, critical chance and UM. */
  derivedStats: Record<DerivedStat, DerivedStatModifiers>;
  resistanceBonus: Breakdown;
  points: Record<PointsBonusKey, Breakdown>;
  abilityPointPools: AbilityPointPool[];
  startingDuplicateRefunds: StartingDuplicateRefunds;
  /** Keyed by handbook id. */
  abilities: Record<string, DerivedAbility>;
  lostAbilities: Record<string, string[]>;
  /** Books opened by grants (handbook `abilitySchool:` ids): book → sources. */
  unlockedSchools: Partial<Record<HandbookSchoolId, string[]>>;
  /** Highest circle reachable in each opened book: III comes from `schoolCircles`, or from a level where this is 3. */
  schoolMaxCircle: Partial<Record<HandbookSchoolId, number>>;
  /** Books lost and not given back (class books too): book → the losing sources. */
  lostSchools: Partial<Record<HandbookSchoolId, string[]>>;
  refundedSchools: Partial<Record<HandbookSchoolId, string[]>>;
  schoolCircles: Partial<Record<HandbookSchoolId, Breakdown>>;
  /** Bonuses to the chance of every ability (`abilityChance`). */
  abilityChance: Breakdown;
  /** Book-wide ability chance bonuses (`schoolChance`): book → bonus. */
  schoolChance: Partial<Record<HandbookSchoolId, Breakdown>>;
  alchemyFreeRecipeSlots: Partial<Record<AlchemyCircleKey, Breakdown>>;
  movement: {
    movement: number;
    charge: number;
    run: number;
    bonus: Record<MovementKey, Breakdown>;
  };
  /** Speed bonus (Szybkość) from grants. */
  speed: Breakdown;
  /** Bonuses and penalties of riding; only `mounted` ones are in the skill totals. */
  riding: DerivedRiding;
  /** Labels of the riding penalties by breakdown source id. */
  ridingLabels: Record<string, string>;
  /**
   * Explicit custom grants the v1 migrator kept ("<area>:<key>" -> amount),
   * already included in the breakdowns (skill ranks under LEGACY_GRANT_SOURCE,
   * the rest as `v1:legacy-grant` modifiers).
   */
  legacyGrants: Record<string, number>;
  /** The character's quests: their counted steps and whether they are done. */
  quests: Record<string, QuestState>;
  /** Choices that point at rule data that no longer exists ("<source>:<optionId>"). */
  unresolvedChoices: string[];
  /** Handbook grant choices the player has not picked yet (`<entryId>/<choiceId>`). */
  pendingChoices: string[];
  /** The situations the character has a rule for, whether or not it changes a number now. */
  situations: SituationId[];
}

const CREATION_ORDER = 0;

const BATTLE_SKILL_IDS = SKILL_REFERENCES.filter(
  ({ category }) => category === "battle",
).map(({ id }) => id);
/** Abilities whose Szansa is a battle skill's ("Unik + 10"). */
const BATTLE_SKILL_ABILITIES = new Set([
  "ability:przetrwanie:zaprzestanie_walki",
  "ability:tkanie_mgiel:medytacja",
]);
const RIDING_ACTIONS_SOURCE = "riding:actions";

// The handbook entries the choices point at. Race and origin abilities come
// through their race or origin (walkGrants follows the handbook parentage and
// ignores them as owned abilities). Path options and talents come from the
// picks and the level (./progression.ts), under their path level or talent
// tier. Other owned abilities (bought or legacy) come last, under their own id,
// so a talent that is also an owned ability keeps its talent source. `picked`
// lists the granted path options and talents (owned entries in their own right).
const grantedHandbookEntries = (
  inputs: EngineInputs,
  ownedHandbookIds: readonly string[],
  unresolved: string[],
): { entries: GrantedEntry[]; picked: GrantedEntry[] } => {
  const entries: GrantedEntry[] = [];
  for (const id of [inputs.raceId, inputs.originId, inputs.classId]) {
    if (id) entries.push({ sourceId: id, entryId: id, order: CREATION_ORDER });
  }
  const progression = progressionState({
    classId: inputs.classId,
    pathId: inputs.pathId,
    level: inputs.level,
    pathOptionIds: inputs.pathOptionIds,
    talentIds: inputs.talentIds,
    abilityIds: ownedHandbookIds,
  });
  for (const id of progression.unknownPicks) unresolved.push(id);
  const picked = progression.granted.filter(({ alternative }) => !alternative);
  entries.push(...progression.granted);
  // „Doświadczenie Polowe” is the "Zielarz" quests; which are done, their counter says (domain/quests).
  if (ownedHandbookIds.includes(FIELD_EXPERIENCE_ID))
    for (const { id } of HERBALISM_QUESTS)
      entries.push({ sourceId: id, entryId: id, order: OWNED_ORDER });
  for (const handbookId of ownedHandbookIds) {
    entries.push({
      sourceId: handbookId,
      entryId: handbookId,
      order: OWNED_ORDER,
    });
  }
  return { entries, picked };
};

/** Source of a v1-owned ability no handbook grant gives and nobody bought. */
const PICKED_ENTRY = /^(pathOption|talent):/;

export { LEGACY_ABILITY_SOURCE } from "./baseInputs";

// Unlock grants name books by their handbook id.
const schoolEntries = <T>(record: Record<string, T>) =>
  Object.entries(record) as [HandbookSchoolId, T][];

const emptyBreakdown = (): Breakdown => ({ total: 0, parts: [] });

const addPart = (
  target: Breakdown,
  sourceId: string,
  amount: number | undefined,
) => {
  if (!amount) return;
  target.total += amount;
  const existing = target.parts.find((part) => part.sourceId === sourceId);
  if (existing) existing.amount += amount;
  else target.parts.push({ sourceId, amount });
};

const sum = (parts: readonly { amount: number }[] | undefined) =>
  (parts ?? []).reduce((total, { amount }) => total + amount, 0);

const breakdownMap = <K extends string>(
  record: Partial<Record<K, Breakdown>>,
  key: K,
): Breakdown => {
  record[key] ??= emptyBreakdown();
  return record[key] as Breakdown;
};

const floorNonNegative = (value: number) => Math.max(0, Math.floor(value));

/** Breakdown source of what a v1 ledger grant gives above the handbook. */
export const LEGACY_GRANT_SOURCE = "v1:legacy-grant";
/** @deprecated name kept for the skills area; same source as LEGACY_GRANT_SOURCE. */
export const LEGACY_SKILL_GRANT_SOURCE = LEGACY_GRANT_SOURCE;

/** Adds the explicit custom skill grants (kept v1 grants) as grants from LEGACY_GRANT_SOURCE. */
const withCustomSkillRanks = (
  ranks: Record<SkillKey, SkillContribution[]>,
  custom: Record<string, number>,
): Record<SkillKey, SkillContribution[]> => {
  const result = { ...ranks };
  for (const [key, rank] of Object.entries(custom)) {
    const id = getSkillReferenceByKey(key)?.id;
    if (!id || Math.floor(rank) <= 0) continue;
    result[id] = [
      ...(ranks[id] ?? []),
      { sourceId: LEGACY_GRANT_SOURCE, amount: Math.floor(rank) },
    ];
  }
  return result;
};

const walkWith = (inputs: EngineInputs, doneQuests: ReadonlySet<string>) => {
  const unresolved: string[] = [];
  const bought = new Set(inputs.boughtAbilityIds);
  // Owned outside the handbook grants: bought and v1 legacy ownership. They
  // join the walk under their own id (their own grants, e.g. a bought
  // ability's skill rank).
  const owned = [...new Set([...bought, ...(inputs.customAbilityIds ?? [])])];
  // Path options and talents reach the walk only through their pick, so that
  // removing the pick removes their grants even while a save still lists them.
  const ownedHandbookIds = owned.filter((id) => !PICKED_ENTRY.test(id));
  const { entries, picked } = grantedHandbookEntries(
    inputs,
    ownedHandbookIds,
    unresolved,
  );
  // A lost ability may itself grant bonuses. Resolve losses in source order
  // before following those grants, including any choices or nested abilities.
  const walk = (inactive: (id: string) => boolean) =>
    walkGrants(
      entries,
      inputs.grantChoices,
      inputs.level,
      bought,
      inactive,
      {
        gear: inputs.gearFacts?.conditions,
        activeStanceId:
          inputs.activeStanceId && !inactive(inputs.activeStanceId)
            ? inputs.activeStanceId
            : undefined,
        activeIds: new Set(inputs.activeIds?.filter((id) => !inactive(id))),
        rage: inputs.rage,
        mounted: inputs.mounted,
        pools: inputs.pools,
        situation: inputs.situation,
      },
      inputs.takenAt,
    );
  const pending = (id: string) => isQuest(id) && !doneQuests.has(id);
  let inactive = pending;
  let walked = walk(inactive);
  if (walked.grants.some(({ grant }) => grant.kind === "abilityLoss")) {
    const { lostAbilities } = collectUnlocks(walked.grants);
    inactive = (id) => pending(id) || Object.hasOwn(lostAbilities, id);
    walked = walk(inactive);
  }
  // Only the completed walk knows about stances granted by a path. Ignore a stale
  // selection even on a live character that has not gone through hydration yet.
  if (inputs.activeStanceId && !walked.reachedIds.has(inputs.activeStanceId))
    walked = walk((id) => id === inputs.activeStanceId || inactive(id));
  return { bought, picked, unresolved, walked };
};

/** The sheet with every quest it completes: a reward can complete the next one, and none undoes another. */
export const derive = (inputs: EngineInputs): DerivedCharacter => {
  let done: ReadonlySet<string> = new Set();
  for (;;) {
    const sheet = deriveWith(inputs, done);
    const next = new Set(done);
    for (const [id, quest] of Object.entries(sheet.quests))
      if (quest.done) next.add(id);
    if (next.size === done.size) return sheet;
    done = next;
  }
};

/** The grant walk of a character's choices (choice slots, pending picks). */
export const walkInputs = (inputs: EngineInputs) => {
  // Only a character with a quest needs the sheet to know which of its rewards count.
  const first = walkWith(inputs, new Set());
  if (![...first.walked.reachedIds].some(isQuest)) return first;
  const done = Object.entries(derive(inputs).quests).flatMap(([id, quest]) =>
    quest.done ? [id] : [],
  );
  return walkWith(inputs, new Set(done));
};

/**
 * The walk with every growing bonus ("1+1/15 SPT") as this character's plain amount. The numbers come in the order
 * they depend on each other: skill ranks, characteristics (a growing one reads the others without their growing
 * parts), then critical chance and Ruch.
 */
const withScales = (walked: WalkResult, inputs: EngineInputs): WalkResult => {
  if (!hasScales(walked)) return walked;
  const collect = (values: ScaleValues) =>
    collectWalkedSkillGrants(
      resolveScales(walked, values),
      inputs.grantChoices,
    );

  const countAbilities = abilityCount(inputs.boughtAbilityIds, [
    ...walked.reachedIds,
  ]);
  let boughtRecipes: number | undefined;
  const plain: ScaleValues = (source, abilities) => {
    // Own interpretation: the handbook does not define "bazowa Charyzma". The highest starting value is 24, so
    // creation alone never reaches 40: raises bought with PU count too, bonuses (race, class, path, items) do not.
    if (source === "baseCHA") {
      const { base, development } = inputs.characteristics.CHA;
      return base + development;
    }
    if (source === "boughtRecipes") {
      if (boughtRecipes === undefined) {
        const { alchemyFreeRecipes } = collectUnlocks(walked.grants);
        boughtRecipes = boughtRecipeCount(
          inputs.knownRecipeIds ?? [],
          (circle) => sum(alchemyFreeRecipes[circle]),
        );
      }
      return boughtRecipes;
    }
    return source === "magicalItems" ||
      source === "clothPieces" ||
      source === "leatherPieces"
      ? (inputs.gearFacts?.[source] ?? 0)
      : source === "boughtAbilities" || source === "knownAbilities"
        ? countAbilities(source, abilities)
        : source === "level"
          ? inputs.level
          : source === "madness"
            ? (inputs.madness ?? 0)
            : undefined;
  };
  const { ranks, increases } = collect(plain);
  const skills = deriveSkills({
    grants: withCustomSkillRanks(ranks, inputs.customSkillRanks ?? {}),
    increases,
    chanceGrants: {},
    boughtLevels: inputs.boughtSkillLevels,
    modifiers: inputs.modifiers,
    level: inputs.level,
    characteristicTotal: () => 0,
  });
  const basicSkillsAt = (rank: number) =>
    SKILL_REFERENCES.filter(
      ({ id, category }) =>
        category === "basic" && (skills[id]?.rank ?? 0) >= rank,
    ).length;
  const withSkills: ScaleValues = (source, abilities) => {
    if (source === "basicSkillsAt3") return basicSkillsAt(3);
    if (source === "basicSkillsAt5") return basicSkillsAt(5);
    return source.startsWith("skill:")
      ? (skills[source as SkillKey]?.rank ?? 0)
      : plain(source, abilities);
  };

  const characteristicsOf = (values: ScaleValues): ScaleValues => {
    const { characteristics } = collect(values).stats;
    return (source, abilities) => {
      const input = inputs.characteristics[source as Characteristic];
      if (!input) return values(source, abilities);
      return (
        input.base +
        input.development +
        sum(characteristics[source as Characteristic]) +
        sum(
          inputs.modifiers.filter(
            ({ target }) =>
              target.kind === "characteristic" && target.stat === source,
          ),
        )
      );
    };
  };
  const before = characteristicsOf(withSkills);
  const after = characteristicsOf(before);
  const { stats } = collect(after);
  const modified = (kind: EngineModifier["target"]["kind"]) =>
    sum(inputs.modifiers.filter(({ target }) => target.kind === kind));
  const all: ScaleValues = (source, abilities) =>
    source === "criticalChance"
      ? calculateCriticalHitChance(after("PER") ?? 0) +
        sum(
          stats.sheet.flatMap(({ grant }) =>
            grant.stat === "criticalChance" ? [grant] : [],
          ),
        ) +
        modified("criticalChance")
      : source === "movement"
        ? calculateMovement(after("AGY") ?? 0) +
          sum(stats.movement.movement) +
          modified("movement")
        : after(source, abilities);
  return {
    ...walked,
    grants: walked.grants.flatMap(
      (reached) =>
        resolveScales(
          { ...walked, grants: [reached] },
          reached.grant.kind === "characteristic" ? before : all,
        ).grants,
    ),
  };
};

const deriveWith = (
  inputs: EngineInputs,
  doneQuests: ReadonlySet<string>,
): DerivedCharacter => {
  // Handbook grants (skills, numeric bonuses, abilities, unlocks) come from one
  // walk of the character's choices; modifiers go on top afterwards.
  const {
    bought,
    picked,
    unresolved: unresolvedChoices,
    walked,
  } = walkWith(inputs, doneQuests);

  const statGrants = Object.fromEntries(
    CHARACTERISTICS.map((stat) => [stat, emptyBreakdown()]),
  ) as Record<Characteristic, Breakdown>;
  const resourceBonus: Partial<Record<ResourceBonusKey, Breakdown>> = {};
  const points: Partial<Record<PointsBonusKey, Breakdown>> = {};
  const armorBonus = emptyBreakdown();
  const improvisedHit = emptyBreakdown();

  const modifierPart = (modifier: EngineModifier) => ({
    sourceId: `modifier:${modifier.id}`,
    amount: modifier.amount,
  });
  const statModifiers = (stat: Characteristic, temporary: boolean) => {
    const breakdown = emptyBreakdown();
    for (const modifier of inputs.modifiers) {
      if (
        modifier.target.kind === "characteristic" &&
        modifier.target.stat === stat &&
        modifier.temporary === temporary
      ) {
        breakdown.parts.push(modifierPart(modifier));
        breakdown.total += modifier.amount;
      }
    }
    return breakdown;
  };
  const scaled = withScales(walked, inputs);
  const unlocks = collectUnlocks(scaled.grants);

  const abilities: Record<string, DerivedAbility> = {};
  const abilityAt = (handbookId: string) => {
    abilities[handbookId] ??= {
      handbookId,
      grantedBy: [],
      bought: false,
      legacy: false,
      modifications: [],
      chanceBonus: emptyBreakdown(),
    };
    return abilities[handbookId];
  };
  const grant = (ability: DerivedAbility, sourceId: string) => {
    if (!ability.grantedBy.includes(sourceId)) ability.grantedBy.push(sourceId);
  };
  // Granted path options and talents are owned entries when they read as an
  // ability (a bonus row such as "+5 INT" is not one, ./progression.ts).
  for (const { sourceId, entryId } of picked) {
    if (listsAsAbility(entryId)) grant(abilityAt(entryId), sourceId);
  }
  for (const [handbookId, sourceIds] of unlocks.abilities) {
    const ability = abilityAt(handbookId);
    for (const sourceId of sourceIds) grant(ability, sourceId);
  }
  for (const abilityId of bought) abilityAt(abilityId).bought = true;
  for (const abilityId of inputs.customAbilityIds ?? []) {
    const ability = abilityAt(abilityId);
    if (ability.grantedBy.length === 0 && !ability.bought) {
      ability.legacy = true;
      grant(ability, LEGACY_ABILITY_SOURCE);
    }
  }
  for (const ability of Object.values(abilities)) {
    const book = handbookSchoolOf(ability.handbookId);
    if (ability.grantedBy.length === 0 || ability.legacy) {
      const losses = unlocks.lostAbilities[ability.handbookId] ?? [];
      const refunds = book ? (unlocks.refundedSchools[book] ?? []) : [];
      if (losses.length || refunds.length)
        ability.lost = [...new Set([...losses, ...refunds])];
    }
    const effective = effectiveAbility(
      ability.handbookId,
      unlocks.modifications,
      book,
      inputs.classId,
    );
    ability.mechanics = effective.mechanics;
    if (effective.baseMechanics)
      ability.baseMechanics = effective.baseMechanics;
    if (effective.text) ability.text = effective.text;
    if (effective.values) ability.values = effective.values;
    ability.modifications = effective.modifications;
    const gainedAt = walked.gainedAt.get(ability.handbookId);
    if (gainedAt !== undefined) {
      ability.gainedAt = gainedAt;
      ability.advances = Math.max(0, inputs.level - gainedAt);
    }
    const name = effective.name ?? handbookNameOf(ability.handbookId);
    if (name) ability.name = name;
    if (ability.handbookId.startsWith("ability:")) {
      for (const part of [
        ...unlocks.abilityChances,
        ...(isStrike(ability.handbookId) ? unlocks.strikeChances : []),
        ...(unlocks.ownChances[ability.handbookId] ?? []),
      ])
        addPart(ability.chanceBonus, part.sourceId, part.amount);
    }
    for (const part of (book && unlocks.schoolChances[book]) || [])
      addPart(ability.chanceBonus, part.sourceId, part.amount);
  }

  const unlockedSchools: DerivedCharacter["unlockedSchools"] = {};
  const schoolMaxCircle: DerivedCharacter["schoolMaxCircle"] = {};
  const lostSchools: DerivedCharacter["lostSchools"] = {};
  const schoolCircles: DerivedCharacter["schoolCircles"] = {};
  const schoolChance: DerivedCharacter["schoolChance"] = {};
  const alchemyFreeRecipeSlots: DerivedCharacter["alchemyFreeRecipeSlots"] = {};
  const abilityChance = emptyBreakdown();
  for (const { sourceId, amount } of unlocks.abilityChances)
    addPart(abilityChance, sourceId, amount);
  for (const [schoolId, access] of schoolEntries(unlocks.schoolAccess)) {
    unlockedSchools[schoolId] = [...access.sources];
    schoolMaxCircle[schoolId] = access.maxCircle;
  }
  for (const [schoolId, sourceIds] of schoolEntries(unlocks.schoolLosses)) {
    lostSchools[schoolId] = [...sourceIds];
  }
  for (const [schoolId, parts] of schoolEntries(unlocks.schoolCircles)) {
    const breakdown = breakdownMap(schoolCircles, schoolId);
    for (const part of parts) {
      breakdown.parts.push(part);
      breakdown.total = Math.max(breakdown.total, part.amount);
    }
  }
  for (const [schoolId, parts] of schoolEntries(unlocks.schoolChances)) {
    const breakdown = breakdownMap(schoolChance, schoolId);
    for (const part of parts) addPart(breakdown, part.sourceId, part.amount);
  }
  for (const [circle, parts] of Object.entries(unlocks.alchemyFreeRecipes)) {
    const breakdown = breakdownMap(
      alchemyFreeRecipeSlots,
      circle as AlchemyCircleKey,
    );
    for (const part of parts) addPart(breakdown, part.sourceId, part.amount);
  }

  const handbookSkills = collectWalkedSkillGrants(scaled, inputs.grantChoices);
  unresolvedChoices.push(
    ...handbookSkills.unresolved.map((id) => `handbook:${id}`),
  );
  const handbook = handbookSkills;
  const { stats } = handbook;
  const addParts = (
    target: Breakdown,
    parts: readonly { sourceId: string; amount: number }[] | undefined,
  ) => {
    for (const part of parts ?? []) addPart(target, part.sourceId, part.amount);
  };
  for (const stat of CHARACTERISTICS) {
    addParts(statGrants[stat], stats.characteristics[stat]);
  }
  const pools = poolRules(inputs.classId, (id) => !!abilities[id]);
  for (const [key, parts] of Object.entries(stats.resourceMax)) {
    // A warrior's "+2 Energii" raises Gniew: "Maksymalna ilość Energii to maksymalna ilość Gniewu".
    const target = key === "energy" && !pools.energy ? "rage" : key;
    addParts(breakdownMap(resourceBonus, target as ResourceBonusKey), parts);
  }
  addParts(breakdownMap(resourceBonus, "destinyPoints"), stats.destinyPoints);
  for (const [key, parts] of Object.entries(stats.points)) {
    addParts(breakdownMap(points, key as PointsBonusKey), parts);
  }
  addParts(
    armorBonus,
    stats.armor.filter(
      ({ unlessArmorInSlot }) =>
        !unlessArmorInSlot ||
        !inputs.wornArmorSlots?.includes(unlessArmorInSlot),
    ),
  );
  const derivedStats = Object.fromEntries(
    DERIVED_STATS.map((stat) => [stat, { bonus: emptyBreakdown(), terms: [] }]),
  ) as unknown as Record<DerivedStat, DerivedStatModifiers>;
  const resistanceBonus = derivedStats.resistance.bonus;
  const speed = emptyBreakdown();
  addParts(speed, stats.speed);
  const movementBonus = {
    movement: emptyBreakdown(),
    charge: emptyBreakdown(),
    run: emptyBreakdown(),
  };
  for (const key of ["movement", "charge", "run"] as const) {
    addParts(movementBonus[key], stats.movement[key]);
  }

  // Explicit custom grants kept by the v1 migrator, listed for the sheet.
  const legacyGrants: Record<string, number> = {};
  for (const modifier of inputs.modifiers) {
    if (modifier.source !== LEGACY_GRANT_SOURCE) continue;
    const { target } = modifier;
    const key =
      target.kind === "characteristic"
        ? `characteristic:${target.stat}`
        : target.kind === "resourceMax"
          ? `resourceMax:${target.resource}`
          : target.kind === "points"
            ? `points:${target.pool}`
            : target.kind;
    legacyGrants[key] = (legacyGrants[key] ?? 0) + modifier.amount;
  }
  for (const [key, rank] of Object.entries(inputs.customSkillRanks ?? {})) {
    legacyGrants[`skill:${key}`] = rank;
  }

  // Modifiers (hand edits, equipment, kept v1 grants) go on top of grants.
  for (const modifier of inputs.modifiers) {
    const { target } = modifier;
    if (target.kind === "points") {
      const breakdown = breakdownMap(points, target.pool);
      breakdown.parts.push(modifierPart(modifier));
      breakdown.total += modifier.amount;
    } else if (target.kind === "resourceMax") {
      // An item's "+2 Energii" raises a warrior's Gniew, like a grant's.
      const breakdown = breakdownMap(
        resourceBonus,
        target.resource === "energy" && !pools.energy
          ? "rage"
          : target.resource,
      );
      breakdown.parts.push(modifierPart(modifier));
      breakdown.total += modifier.amount;
    } else if (target.kind === "criticalChance") {
      const { bonus } = derivedStats.criticalChance;
      bonus.parts.push(modifierPart(modifier));
      bonus.total += modifier.amount;
    } else if (target.kind === "speed") {
      speed.parts.push(modifierPart(modifier));
      speed.total += modifier.amount;
    } else if (
      target.kind === "movement" ||
      target.kind === "charge" ||
      target.kind === "run" ||
      target.kind === "resistance"
    ) {
      const breakdown =
        target.kind === "resistance"
          ? resistanceBonus
          : movementBonus[target.kind];
      breakdown.parts.push(modifierPart(modifier));
      breakdown.total += modifier.amount;
    } else if (target.kind === "armor") {
      armorBonus.parts.push(modifierPart(modifier));
      armorBonus.total += modifier.amount;
    }
    // damage and um targets are typed only until the combat slice.
  }

  const characteristics = Object.fromEntries(
    CHARACTERISTICS.map((stat) => {
      const input = inputs.characteristics[stat];
      const grants = statGrants[stat];
      const equipment = statModifiers(stat, false);
      const temporary = statModifiers(stat, true);
      return [
        stat,
        {
          ...input,
          grants,
          equipment,
          temporary,
          total:
            input.base +
            grants.total +
            input.development +
            equipment.total +
            temporary.total,
        },
      ];
    }),
  ) as Record<Characteristic, DerivedCharacteristic>;
  const total = (stat: Characteristic) => characteristics[stat].total;

  for (const { sourceId, grant } of stats.sheet) {
    const { stat, amount, per, useHigherOf } = grant;
    // Improvised attacks are basic attacks, but do not use the held melee weapon.
    const gear = grant.when?.gear;
    if (
      stat === "meleeHit" &&
      gear !== "hammer" &&
      gear !== "staff" &&
      gear !== "twoHandedMelee"
    )
      addPart(improvisedHit, sourceId, amount);
    const target = derivedStats[stat];
    if (grant.stat === "blockChance" && grant.more !== undefined) {
      target.own = [
        ...(target.own ?? []),
        { sourceId, amount, more: grant.more },
      ];
      continue;
    }
    if (grant.stat === "blockChance" && grant.averageShields)
      target.averageShields = true;
    addPart(target.bonus, sourceId, amount);
    if (per)
      target.terms.push({
        characteristic: per.of as Characteristic,
        points: per.every,
      });
    if (
      useHigherOf &&
      total(useHigherOf.to) > total(target.useHigherOf?.to ?? useHigherOf.from)
    )
      target.useHigherOf = { ...useHigherOf, sourceId };
  }

  const skillChance = Object.fromEntries(
    Object.entries(handbookSkills.chances).map(([id, parts]) => {
      const breakdown = emptyBreakdown();
      for (const part of parts) addPart(breakdown, part.sourceId, part.amount);
      return [id, breakdown];
    }),
  );
  const skillsInputs: SkillsInputs = {
    grants: withCustomSkillRanks(
      handbookSkills.ranks,
      inputs.customSkillRanks ?? {},
    ),
    increases: handbookSkills.increases,
    chanceGrants: skillChance,
    boughtLevels: inputs.boughtSkillLevels,
    modifiers: inputs.modifiers,
    level: inputs.level,
    characteristicTotal: total,
  };
  // The riding penalties depend on the Jeździectwo rank, so a mounted
  // character's skills are calculated again with them.
  const unmounted = deriveSkills(skillsInputs);
  const riding = ridingEffects({
    mounted: Boolean(inputs.mounted),
    rank: unmounted[RIDING_SKILL_ID]?.rank ?? 0,
    agility: total("AGY"),
    owns: (abilityId) => {
      const ability = abilities[abilityId];
      return Boolean(ability && !ability.lost);
    },
  });
  const ridingSkillModifiers = ridingModifiers(riding, BATTLE_SKILL_IDS);
  const skills: Record<SkillKey, DerivedSkill> = ridingSkillModifiers.length
    ? deriveSkills({
        ...skillsInputs,
        modifiers: [...inputs.modifiers, ...ridingSkillModifiers],
      })
    : unmounted;
  if (riding.mounted && riding.actions) {
    for (const ability of Object.values(abilities)) {
      // An ability rolled on a battle skill already carries the penalty.
      if (!BATTLE_SKILL_ABILITIES.has(ability.handbookId))
        addPart(ability.chanceBonus, RIDING_ACTIONS_SOURCE, riding.actions);
    }
  }

  const resource = (key: ResourceBonusKey) =>
    resourceBonus[key] ?? emptyBreakdown();
  const healthBonus = resource("health");
  const poolNumbers = {
    ...Object.fromEntries(CHARACTERISTICS.map((stat) => [stat, total(stat)])),
    poziom: inputs.level,
  };
  const derivedPool = (
    key: PoolResource,
    energyMax = 0,
  ): DerivedPool | undefined => {
    const rule = pools[key];
    if (!rule) return undefined;
    const { entryId, formula } = rule;
    const bonus = resource(key);
    const base = rule.base({
      numbers: poolNumbers,
      size: inputs.size,
      energyMax,
    });
    // Whole points: floor once, after the bonuses (p.255 "1/5 CHA - 2 + 1/10 poziomu").
    const max = floorNonNegative(base + bonus.total);
    return {
      ...(entryId ? { entryId } : {}),
      ...(formula ? { formula } : {}),
      max,
      bonus,
    };
  };
  const energy = derivedPool("energy");
  const rage = derivedPool("rage", energy?.max);
  const staminaBonus = resource("stamina");
  const classResources: Partial<Record<ClassResourceKey, DerivedPool>> = {};
  for (const { key } of CLASS_RESOURCES) {
    const pool = derivedPool(key);
    if (pool) classResources[key] = pool;
  }

  const ownMovement = {
    movement: calculateMovement(total("AGY")),
    charge: calculateCharge(total("AGY")),
    run: calculateRun(total("AGY")),
  };
  const { fixedMovement } = stats;
  // A form's own ranges stand for the character's and their bonuses; a status still slows it.
  if (fixedMovement)
    for (const key of ["movement", "charge", "run"] as const)
      addPart(
        movementBonus[key],
        fixedMovement.sourceId,
        fixedMovement[key] - ownMovement[key] - sum(stats.movement[key]),
      );

  return {
    classId: inputs.classId,
    level: inputs.level,
    characteristics,
    skills,
    resources: {
      health: {
        max: pools.energy?.replacesHealth
          ? 0
          : floorNonNegative(
              calculateMaxHealth(total("STA"), inputs.level, inputs.size) +
                healthBonus.total,
            ),
        bonus: healthBonus,
        ...(pools.energy?.replacesHealth
          ? { replacedBy: "energy" as const }
          : {}),
      },
      ...(energy ? { energy } : {}),
      ...(rage ? { rage } : {}),
      stamina: {
        max: floorNonNegative(
          calculateMaxStamina(
            total("STA"),
            skills["skill:atletyka"]?.rank ?? 0,
          ) + staminaBonus.total,
        ),
        bonus: staminaBonus,
      },
      preparationPoints: {
        max: floorNonNegative(
          calculatePreparationPoints(total("CHA")) +
            resource("preparationPoints").total,
        ),
        bonus: resource("preparationPoints"),
      },
      destinyPoints: {
        max: floorNonNegative(
          BASE_DESTINY_POINTS + resource("destinyPoints").total,
        ),
        bonus: resource("destinyPoints"),
      },
      ...classResources,
    },
    armorBonus,
    improvisedHit,
    missingGear: missingGearFacts(walked.reachedIds, inputs.gearFacts),
    derivedStats,
    resistanceBonus,
    points: Object.fromEntries(
      POINTS_BONUS_KEYS.map((key) => [key, points[key] ?? emptyBreakdown()]),
    ) as Record<PointsBonusKey, Breakdown>,
    startingDuplicateRefunds: startingDuplicateRefunds(
      handbookSkills.ranks,
      inputs,
    ),
    abilities,
    abilityPointPools: unlocks.abilityPointPools,
    lostAbilities: unlocks.lostAbilities,
    refundedSchools: unlocks.refundedSchools,
    unlockedSchools,
    schoolMaxCircle,
    lostSchools,
    schoolCircles,
    abilityChance,
    schoolChance,
    alchemyFreeRecipeSlots,
    movement: {
      movement: ownMovement.movement + movementBonus.movement.total,
      charge: ownMovement.charge + movementBonus.charge.total,
      run: ownMovement.run + movementBonus.run.total,
      bonus: movementBonus,
    },
    speed,
    riding,
    ridingLabels: Object.fromEntries([
      [RIDING_ACTIONS_SOURCE, RIDING_ACTIONS_LABEL],
      ...ridingSkillModifiers.map(({ id, label }) => [`modifier:${id}`, label]),
    ]),
    legacyGrants,
    quests: Object.fromEntries(
      [...walked.reachedIds].filter(isQuest).map((id) => {
        const quest = questState(id, inputs, { characteristics, abilities });
        const waits = walked.pendingChoices.some((key) =>
          key.startsWith(`${id}/`),
        );
        return [id, waits ? { ...quest, rewardWaits: true } : quest];
      }),
    ),
    unresolvedChoices,
    pendingChoices: handbookSkills.pendingChoices,
    situations: situationsOf(walked.reachedIds),
  };
};
