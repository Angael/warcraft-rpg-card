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
 * access, circles, free alchemy recipes and ability modifications
 * (./handbookUnlocks.ts). v1 rule data still gives quest rewards, alchemy
 * recipe PU and the "ability or PU" conditional.
 * Old saves: where the v1 ledger grants more than the handbook (a skill rank,
 * a numeric bonus), the difference is kept as a grant from
 * LEGACY_GRANT_SOURCE; a v1-owned ability the handbook doesn't give stays as
 * `v1:legacy-ability`. Nothing drops silently; shadow mode reports each.
 * FORMER LIMITATION (fixed by the unlocks area): `abilities` (the ability list) was
 * still v1 ownership (v1 race books, decisions), while skill grants follow the
 * handbook's race/origin parentage. They can disagree: a race ability the v1
 * book lacks gives its skill grant but is not in `abilities` (Grummle
 * "Obładowani Handlarze"), and another race's ability a v1 book holds is in
 * `abilities` but gives nothing (Hozeni "Gibka Małpa" for Furbolgi).
 * Use in: shadow mode (./shadow.ts) today; the sheet once each area is proven.
 * Inputs are ids only (./inputs.ts); nothing here matches by display name.
 * Abilities are keyed by handbook id, so two v1 ids for the same handbook
 * entry merge into one ability instead of overwriting each other.
 * Skills are calculated in ./skills.ts; modifiers (manual edits) are added
 * on top of grants, never as overrides.
 * Keep out: state mutation, one-off actions (current HP on level-up), UI.
 * Formulas come from @/lib/calculations so they cannot drift from main.
 */
import { ALCHEMY_QUESTS_BY_ID } from "@/data/alchemy";
import {
  getOriginStartingData,
  getRaceStartingData,
} from "@/data/starting/raceStartingData";
import {
  calculateCharge,
  calculateMaxEnergy,
  calculateMaxHealth,
  calculateMaxStamina,
  calculateMovement,
  calculatePreparationPoints,
  calculateRun,
} from "@/lib/calculations";
import {
  buildPathDecisionSourceId,
  getPathDecisionForLevel,
} from "@/lib/classPathDecisions";
import {
  getClassStarterAbilities,
  getClassStartingData,
} from "@/lib/classStartingData";
import { getClassTalentDecisionForTier } from "@/lib/classTalentData";
import {
  type UnifiedOptionGrantInput,
  buildUnifiedEffectsFromOptionGrants,
} from "@/lib/grants/effectsBuilder";
import { getRaceAbilityBook } from "@/lib/raceAbilityBook";
import type { PathDecisionOptionGrant } from "@/types/classProgression";
import {
  type AbilitySchoolId,
  CHARACTERISTICS,
  type Characteristic,
  isAbilitySchoolId,
} from "@/types/enums";
import type {
  SkillKey,
  UnifiedGrantEffects,
  UnifiedResourceMaxBonuses,
} from "@/types/grants/unified";
import type { TalentTier } from "@/types/talentProgression";
import type { AbilityMechanics, GrantPointPool } from "@wrpg/handbook";
import {
  type GrantedEntry,
  type MovementKey,
  collectSkillGrants,
  walkGrants,
} from "./handbookGrants";
import {
  type AbilityModification,
  collectUnlocks,
  effectiveAbility,
  handbookNameOf,
} from "./handbookUnlocks";
import { mapV1Id, mapV1PathOption, v1IdsFor } from "./idMap/idMap";
import {
  BASE_DESTINY_POINTS,
  type EngineInputs,
  type EngineModifier,
} from "./inputs";
import {
  type DerivedSkill,
  type SkillContribution,
  deriveSkills,
} from "./skills";

export type { DerivedSkill } from "./skills";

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
  | "classResource";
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
  /** Handbook id; undefined when the v1 id has no handbook counterpart. */
  handbookId?: string;
  /** Every v1 id that names this ability (v1 has duplicates of some entries). */
  v1Ids: string[];
  /** Sources that give it ([`LEGACY_ABILITY_SOURCE`] for a legacy one). */
  grantedBy: string[];
  bought: boolean;
  /** Owned only because the v1 save says so: no handbook grant and not bought. */
  legacy: boolean;
  /** Display name: the latest `modifyAbility` rename, else the handbook name if known. */
  name?: string;
  /** Effective cost, cooldown, range and cast time (handbook + modifications). */
  mechanics?: AbilityMechanics;
  /** Per-source modifications (rename, notes, mechanics ops), in apply order. */
  modifications: AbilityModification[];
}

export type AlchemyCircleKey = "0" | "1" | "2" | "3";

export interface DerivedCharacter {
  characteristics: Record<Characteristic, DerivedCharacteristic>;
  skills: Record<SkillKey, DerivedSkill>;
  resources: {
    health: { max: number; bonus: Breakdown };
    energy: { max: number; bonus: Breakdown };
    stamina: { max: number; bonus: Breakdown };
    preparationPoints: { max: number; bonus: Breakdown };
    destinyPoints: { max: number; bonus: Breakdown };
    /** Class resource maximum bonus (Triumf baseline…); the base is the class's. */
    classResource: { bonus: Breakdown };
  };
  armorBonus: Breakdown;
  points: Record<PointsBonusKey, Breakdown>;
  /**
   * Keyed by handbook id (or `v1:<id>` when unmapped). v1 ownership for now,
   * not the handbook race/origin parentage skill grants use (see the header).
   */
  abilities: Record<string, DerivedAbility>;
  /** Books opened by grants (v1 book ids, for the sheet's catalogs): book → sources. */
  unlockedSchools: Partial<Record<AbilitySchoolId, string[]>>;
  /** Highest circle (1 or 2) reachable in each opened book; III comes from `schoolCircles`. */
  schoolMaxCircle: Partial<Record<AbilitySchoolId, number>>;
  /** Books lost and not given back (class books too): book → the losing sources. */
  lostSchools: Partial<Record<AbilitySchoolId, string[]>>;
  schoolCircles: Partial<Record<AbilitySchoolId, Breakdown>>;
  alchemyFreeRecipeSlots: Partial<Record<AlchemyCircleKey, Breakdown>>;
  movement: {
    movement: number;
    charge: number;
    run: number;
    bonus: Record<MovementKey, Breakdown>;
  };
  /** Speed bonus (Szybkość) from grants. */
  speed: Breakdown;
  /**
   * Parts the v1 ledger grants above the handbook ("<area>:<key>" -> amount),
   * already included in the breakdowns under LEGACY_GRANT_SOURCE.
   */
  legacyGrants: Record<string, number>;
  /** Choices that point at rule data that no longer exists ("<source>:<optionId>"). */
  unresolvedChoices: string[];
  /** Handbook grant choices the player has not picked yet (`<entryId>/<choiceId>`). */
  pendingChoices: string[];
}

export interface GrantSource {
  /** What the breakdown shows ("+2 from <sourceId>"); options of one path level share it. */
  sourceId: string;
  /** Unique per picked option, so siblings at one path level count as other sources. */
  key: string;
  /** When the source was gained: 0 creation, then character level; quests last. */
  order: number;
  effects: UnifiedGrantEffects;
}

const NO_SKILLS = { skills: {} };

// Why: every source goes through the same builder the old code uses, with
// overlapping skill grants kept: the max is taken when ranks are combined.
const toEffects = (
  grants: UnifiedOptionGrantInput,
  selectedParameters: Record<string, string> = {},
): UnifiedGrantEffects =>
  buildUnifiedEffectsFromOptionGrants(
    NO_SKILLS,
    grants,
    selectedParameters,
    true,
  );

// Numeric bonuses come from the handbook; v1 path/talent rule data keeps only
// what the handbook has no kind for (alchemy recipe PU).
const withoutNumericBonuses = ({
  statBonuses: _stats,
  resourceMaxBonuses: _resources,
  pointsBonuses,
  armorBonus: _armor,
  ...effects
}: UnifiedGrantEffects): UnifiedGrantEffects =>
  pointsBonuses?.alchemyRecipePu
    ? {
        ...effects,
        pointsBonuses: { alchemyRecipePu: pointsBonuses.alchemyRecipePu },
      }
    : effects;

const CREATION_ORDER = 0;
// v1 does not record when a quest was finished; treat quests as the latest source.
const QUEST_ORDER = Number.POSITIVE_INFINITY;

const creationSources = (
  inputs: EngineInputs,
  unresolved: string[],
): GrantSource[] => {
  const sources: GrantSource[] = [];
  const creation = (sourceId: string, effects: UnifiedGrantEffects) =>
    sources.push({ sourceId, key: sourceId, order: CREATION_ORDER, effects });

  const race = getRaceStartingData(inputs.raceId);
  const raceBook = getRaceAbilityBook(inputs.raceId);
  if (race) {
    creation(
      `race:${inputs.raceId}`,
      toEffects({
        abilities: (raceBook?.baseAbilities ?? []).flatMap((ability) =>
          ability.id ? [{ id: ability.id }] : [],
        ),
      }),
    );
  }

  const origin = inputs.originId
    ? getOriginStartingData(inputs.raceId, inputs.originId)
    : null;
  if (origin) {
    const originAbilities =
      raceBook?.origins.find((entry) => entry.originId === inputs.originId)
        ?.abilities ?? [];
    creation(
      `origin:${inputs.originId}`,
      toEffects({
        abilities: originAbilities.flatMap((ability) =>
          ability.id ? [{ id: ability.id }] : [],
        ),
      }),
    );
  }

  const classData = getClassStartingData(inputs.classId);
  if (classData) {
    const sourceId = `class:${inputs.classId}`;
    const { chosenAbilityId } = inputs.creation;
    const starterAbilities = getClassStarterAbilities(inputs.classId);
    const chosenAbility = chosenAbilityId
      ? starterAbilities.choiceGroup.find(
          (ability) => ability.id === chosenAbilityId,
        )
      : undefined;
    if (chosenAbilityId && !chosenAbility) {
      unresolved.push(`${sourceId}:chosenAbility:${chosenAbilityId}`);
    }
    creation(
      sourceId,
      toEffects({
        abilities: [
          ...starterAbilities.alwaysGranted,
          ...(chosenAbility ? [chosenAbility] : []),
        ].map((ability) => ({ id: ability.id })),
      }),
    );
  }
  return sources;
};

export interface PendingConditional {
  sourceId: string;
  key: string;
  order: number;
  abilityId: string;
  generalPu: number;
}

const decisionSources = (
  inputs: EngineInputs,
  unresolved: string[],
): { sources: GrantSource[]; conditionals: PendingConditional[] } => {
  const sources: GrantSource[] = [];
  const conditionals: PendingConditional[] = [];

  const ordered = [...inputs.pathDecisions].sort((a, b) => a.level - b.level);
  for (const decision of ordered) {
    const sourceId = buildPathDecisionSourceId(
      decision.classId,
      decision.pathId,
      decision.level,
    );
    const definition = getPathDecisionForLevel(
      decision.classId,
      decision.pathId,
      decision.level,
    );
    for (const picked of decision.options) {
      const option = definition?.options.find(
        (entry) => entry.optionId === picked.optionId,
      );
      if (!option) {
        unresolved.push(`${sourceId}:${picked.optionId}`);
        continue;
      }
      const { abilityOrDuplicatePu, ...grants }: PathDecisionOptionGrant =
        option.grants ?? {};
      const key = `${sourceId}:${picked.optionId}`;
      if (abilityOrDuplicatePu) {
        conditionals.push({
          sourceId,
          key,
          order: decision.level,
          abilityId: abilityOrDuplicatePu.ability.id,
          generalPu: abilityOrDuplicatePu.generalPu,
        });
      }
      sources.push({
        sourceId,
        key,
        order: decision.level,
        effects: withoutNumericBonuses(
          toEffects(grants, picked.selectedParameters),
        ),
      });
    }
  }

  const tiers = [...inputs.talentDecisions].sort((a, b) => a.tier - b.tier);
  for (const decision of tiers) {
    const sourceId = `${decision.classId}::talent::${decision.tier}`;
    const option = getClassTalentDecisionForTier(
      decision.classId,
      decision.tier as TalentTier,
    )?.options.find((entry) => entry.optionId === decision.optionId);
    if (!option) {
      unresolved.push(`${sourceId}:${decision.optionId}`);
      continue;
    }
    sources.push({
      sourceId,
      key: sourceId,
      order: decision.tier,
      effects: withoutNumericBonuses(toEffects(option.grants ?? {})),
    });
  }

  for (const questId of inputs.completedAlchemyQuestIds) {
    const quest = ALCHEMY_QUESTS_BY_ID[questId];
    if (!quest) {
      unresolved.push(`alchemyQuest:${questId}`);
      continue;
    }
    const effects = quest.reward?.grantEffects;
    if (effects) {
      sources.push({
        sourceId: questId,
        key: questId,
        order: QUEST_ORDER,
        effects,
      });
    }
  }

  return { sources, conditionals };
};

// Why: "ability, or PU if you already own it" is judged at the moment the
// option is picked, like v1 does when it applies a decision: the ability is
// owned when it was bought, or granted by any other option gained at the same
// level or earlier, including an earlier conditional that already granted it.
// Conditionals resolve one at a time in pick order, so two of them for the same
// ability give the ability once and PU once.
/** Exported for derive.test.ts. */
export const resolveConditionals = (
  sources: GrantSource[],
  conditionals: PendingConditional[],
  boughtAbilityIds: ReadonlySet<string>,
): GrantSource[] => {
  const resolved: GrantSource[] = [];
  const grants = (source: GrantSource, abilityId: string) =>
    source.effects.abilities?.some(
      (ability) => ability.abilityId === abilityId,
    );
  for (const { sourceId, key, order, abilityId, generalPu } of conditionals) {
    const owned =
      boughtAbilityIds.has(abilityId) ||
      [...sources, ...resolved].some(
        (source) =>
          source.key !== key &&
          source.order <= order &&
          grants(source, abilityId),
      );
    resolved.push({
      sourceId,
      key,
      order,
      effects: owned
        ? { pointsBonuses: { generalPu } }
        : { abilities: [{ abilityId }] },
    });
  }
  return resolved;
};

// The handbook entries the choices point at, under the source ids the v1
// grants use, so breakdowns and the shadow comparison line up. Race and origin
// abilities come through their race or origin (walkGrants follows the handbook
// parentage and ignores them as owned abilities). Other owned abilities
// (bought, v1 conditional or legacy) come last, under their own id, so a talent
// that is also an owned ability keeps its talent source. Picks whose v1 rule
// data is gone are skipped here: decisionSources reports them. `picked` lists
// the picked path options and talents (owned entries in their own right).
const OWNED_ORDER = Number.MAX_SAFE_INTEGER;
const grantedHandbookEntries = (
  inputs: EngineInputs,
  ownedHandbookIds: readonly string[],
  unresolved: string[],
): { entries: GrantedEntry[]; picked: GrantedEntry[] } => {
  const entries: GrantedEntry[] = [];
  const picked: GrantedEntry[] = [];
  const add = (
    sourceId: string,
    entryId: string | undefined,
    order: number,
  ) => {
    if (entryId) entries.push({ sourceId, entryId, order });
    else unresolved.push(`handbook:${sourceId}`);
  };
  add(`race:${inputs.raceId}`, mapV1Id("races", inputs.raceId), CREATION_ORDER);
  if (inputs.originId) {
    add(
      `origin:${inputs.originId}`,
      mapV1Id("origins", inputs.originId),
      CREATION_ORDER,
    );
  }
  add(
    `class:${inputs.classId}`,
    mapV1Id("classes", inputs.classId),
    CREATION_ORDER,
  );
  const decisions = [...inputs.pathDecisions].sort((a, b) => a.level - b.level);
  for (const decision of decisions) {
    const sourceId = buildPathDecisionSourceId(
      decision.classId,
      decision.pathId,
      decision.level,
    );
    const definition = getPathDecisionForLevel(
      decision.classId,
      decision.pathId,
      decision.level,
    );
    for (const { optionId } of decision.options) {
      if (!definition?.options.some((option) => option.optionId === optionId))
        continue;
      const mapped = mapV1PathOption(decision.pathId, optionId) ?? [];
      if (mapped.length === 0)
        add(`${sourceId}:${optionId}`, undefined, decision.level);
      for (const entryId of mapped) {
        add(sourceId, entryId, decision.level);
        picked.push({ sourceId, entryId, order: decision.level });
      }
    }
  }
  const tiers = [...inputs.talentDecisions].sort((a, b) => a.tier - b.tier);
  for (const decision of tiers) {
    const known = getClassTalentDecisionForTier(
      decision.classId,
      decision.tier as TalentTier,
    )?.options.some((option) => option.optionId === decision.optionId);
    if (!known) continue;
    const sourceId = `${decision.classId}::talent::${decision.tier}`;
    const entryId = mapV1Id(
      "talents",
      `${decision.classId}/${decision.optionId}`,
    );
    add(sourceId, entryId, decision.tier);
    if (entryId) picked.push({ sourceId, entryId, order: decision.tier });
  }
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

export const LEGACY_ABILITY_SOURCE = "v1:legacy-ability";

/** v1 book id of a handbook book (the sheet's catalogs use v1 ids). */
const v1SchoolOf = (handbookId: string): AbilitySchoolId | undefined =>
  v1IdsFor("schools", handbookId).find(isAbilitySchoolId);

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

/**
 * v1 stop-gap (#35): adds the part of a v1 ledger total above what the grants
 * give, under LEGACY_GRANT_SOURCE; returns the added amount (0 when none).
 * Exported for derive.test.ts.
 */
export const addLegacyFloor = (
  target: Breakdown,
  ledgerTotal: number | undefined,
): number => {
  const extra = (ledgerTotal ?? 0) - target.total;
  if (extra <= 0) return 0;
  addPart(target, LEGACY_GRANT_SOURCE, extra);
  return extra;
};

/**
 * v1 stop-gap (#35): where the v1 ledger grants a skill higher than the
 * handbook grants give for free (highest grant plus increases), the ledger
 * rank is kept as a grant from LEGACY_SKILL_GRANT_SOURCE, so an old save's
 * rank doesn't silently drop. It acts like any grant: it covers the bottom
 * levels, and bought levels read from a v1 rank sit above it. Exported for
 * derive.test.ts.
 */
export const withLegacyFloors = (
  ranks: Record<SkillKey, SkillContribution[]>,
  increases: Record<SkillKey, SkillContribution[]>,
  legacy: Record<SkillKey, number>,
): Record<SkillKey, SkillContribution[]> => {
  const result = { ...ranks };
  for (const [key, legacyRank] of Object.entries(legacy)) {
    const highest = Math.max(
      0,
      ...(ranks[key] ?? []).map((part) => part.amount),
    );
    const added = (increases[key] ?? []).reduce(
      (total, part) => total + part.amount,
      0,
    );
    if (Math.floor(legacyRank) > highest + added) {
      result[key] = [
        ...(ranks[key] ?? []),
        { sourceId: LEGACY_SKILL_GRANT_SOURCE, amount: Math.floor(legacyRank) },
      ];
    }
  }
  return result;
};

export const derive = (inputs: EngineInputs): DerivedCharacter => {
  const unresolvedChoices: string[] = [];
  const { sources: decisionGrants, conditionals } = decisionSources(
    inputs,
    unresolvedChoices,
  );
  const unconditional = [
    ...creationSources(inputs, unresolvedChoices),
    ...decisionGrants,
  ];
  const bought = new Set(inputs.boughtAbilityIds);
  const conditionalSources = resolveConditionals(
    unconditional,
    conditionals,
    bought,
  );
  const sources = [...unconditional, ...conditionalSources];

  const statGrants = Object.fromEntries(
    CHARACTERISTICS.map((stat) => [stat, emptyBreakdown()]),
  ) as Record<Characteristic, Breakdown>;
  const resourceBonus: Partial<Record<ResourceBonusKey, Breakdown>> = {};
  const points: Partial<Record<PointsBonusKey, Breakdown>> = {};
  const armorBonus = emptyBreakdown();
  // v1 ability id → sources, from the v1 conditional only (see the loop below).
  const abilityGrants = new Map<string, string[]>();

  for (const { sourceId, effects } of sources) {
    for (const [stat, amount] of Object.entries(effects.statBonuses ?? {})) {
      if (stat in statGrants) {
        addPart(statGrants[stat as Characteristic], sourceId, amount);
      }
    }
    // effects.skillRanks and effects.skillChanceBonuses (v1 rule data) are
    // ignored: skill grants come from the handbook grants below.
    for (const [key, amount] of Object.entries(
      effects.resourceMaxBonuses ?? {},
    )) {
      addPart(
        breakdownMap(resourceBonus, key as ResourceBonusKey),
        sourceId,
        amount,
      );
    }
    for (const [key, amount] of Object.entries(effects.pointsBonuses ?? {})) {
      addPart(breakdownMap(points, key as PointsBonusKey), sourceId, amount);
    }
    addPart(armorBonus, sourceId, effects.armorBonus);
    // Abilities, books, circles and alchemy slots come from the handbook
    // (collectUnlocks below), not from v1 rule data; only the v1 conditional
    // "ability, or PU if owned" still gives an ability from v1 data.
  }
  for (const source of conditionalSources) {
    for (const { abilityId } of source.effects.abilities ?? []) {
      const grantedBy = abilityGrants.get(abilityId) ?? [];
      if (!grantedBy.includes(source.sourceId)) grantedBy.push(source.sourceId);
      abilityGrants.set(abilityId, grantedBy);
    }
  }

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
  // Handbook grants (skills, numeric bonuses, abilities, unlocks) come from one
  // walk of the character's choices; modifiers go on top afterwards.
  // Owned outside the handbook grants: bought, the v1 conditional, and v1
  // legacy ownership. They join the walk under their own id (their own
  // grants, e.g. a bought ability's skill rank).
  const v1Owned = [
    ...new Set([
      ...bought,
      ...abilityGrants.keys(),
      ...(inputs.v1OwnedAbilityIds ?? []),
    ]),
  ];
  // Path options and talents reach the walk only through their pick, so that
  // removing the pick removes their grants even while v1 still lists them.
  const ownedHandbookIds = v1Owned
    .flatMap((v1Id) => mapV1Id("abilities", v1Id) ?? [])
    .filter((id) => !PICKED_ENTRY.test(id));
  const { entries: handbookEntries, picked } = grantedHandbookEntries(
    inputs,
    ownedHandbookIds,
    unresolvedChoices,
  );
  const walked = walkGrants(handbookEntries, inputs.grantChoices);
  const unlocks = collectUnlocks(walked.grants);

  const abilities: Record<string, DerivedAbility> = {};
  const abilityAt = (handbookId: string | undefined, v1Id?: string) => {
    const key = handbookId ?? `v1:${v1Id}`;
    abilities[key] ??= {
      handbookId,
      v1Ids: handbookId ? [...v1IdsFor("abilities", handbookId)] : [],
      grantedBy: [],
      bought: false,
      legacy: false,
      modifications: [],
    };
    const ability = abilities[key];
    if (v1Id && !ability.v1Ids.includes(v1Id)) ability.v1Ids.push(v1Id);
    return ability;
  };
  const grant = (ability: DerivedAbility, sourceId: string) => {
    if (!ability.grantedBy.includes(sourceId)) ability.grantedBy.push(sourceId);
  };
  // Picked path options and talents are owned entries when v1 shows them as
  // abilities (a stat-only option such as "+5 INT" is not one).
  for (const { sourceId, entryId } of picked) {
    if (v1IdsFor("abilities", entryId).length > 0)
      grant(abilityAt(entryId), sourceId);
  }
  for (const [handbookId, sourceIds] of unlocks.abilities) {
    const ability = abilityAt(handbookId);
    for (const sourceId of sourceIds) grant(ability, sourceId);
  }
  for (const [v1Id, sourceIds] of abilityGrants) {
    const ability = abilityAt(mapV1Id("abilities", v1Id), v1Id);
    for (const sourceId of sourceIds) grant(ability, sourceId);
  }
  for (const v1Id of bought) {
    abilityAt(mapV1Id("abilities", v1Id), v1Id).bought = true;
  }
  for (const v1Id of inputs.v1OwnedAbilityIds ?? []) {
    const ability = abilityAt(mapV1Id("abilities", v1Id), v1Id);
    if (ability.grantedBy.length === 0 && !ability.bought) {
      ability.legacy = true;
      grant(ability, LEGACY_ABILITY_SOURCE);
    }
  }
  for (const ability of Object.values(abilities)) {
    if (!ability.handbookId) continue;
    const effective = effectiveAbility(
      ability.handbookId,
      unlocks.modifications[ability.handbookId],
    );
    ability.mechanics = effective.mechanics;
    ability.modifications = effective.modifications;
    const name = effective.name ?? handbookNameOf(ability.handbookId);
    if (name) ability.name = name;
  }

  const unlockedSchools: DerivedCharacter["unlockedSchools"] = {};
  const schoolMaxCircle: DerivedCharacter["schoolMaxCircle"] = {};
  const lostSchools: DerivedCharacter["lostSchools"] = {};
  const schoolCircles: DerivedCharacter["schoolCircles"] = {};
  const alchemyFreeRecipeSlots: DerivedCharacter["alchemyFreeRecipeSlots"] = {};
  const v1School = (handbookId: string) => {
    const schoolId = v1SchoolOf(handbookId);
    if (!schoolId) unresolvedChoices.push(`handbook:school:${handbookId}`);
    return schoolId;
  };
  for (const [handbookId, access] of Object.entries(unlocks.schoolAccess)) {
    const schoolId = v1School(handbookId);
    if (!schoolId) continue;
    unlockedSchools[schoolId] = [...access.sources];
    schoolMaxCircle[schoolId] = access.maxCircle;
  }
  for (const [handbookId, sourceIds] of Object.entries(unlocks.schoolLosses)) {
    const schoolId = v1School(handbookId);
    if (schoolId) lostSchools[schoolId] = [...sourceIds];
  }
  for (const [handbookId, parts] of Object.entries(unlocks.schoolCircles)) {
    const schoolId = v1School(handbookId);
    if (!schoolId) continue;
    const breakdown = breakdownMap(schoolCircles, schoolId);
    for (const part of parts) {
      breakdown.parts.push(part);
      breakdown.total = Math.max(breakdown.total, part.amount);
    }
  }
  for (const [circle, parts] of Object.entries(unlocks.alchemyFreeRecipes)) {
    const breakdown = breakdownMap(
      alchemyFreeRecipeSlots,
      circle as AlchemyCircleKey,
    );
    for (const part of parts) addPart(breakdown, part.sourceId, part.amount);
  }

  const handbookSkills = collectSkillGrants(
    handbookEntries,
    inputs.grantChoices,
  );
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
  for (const [key, parts] of Object.entries(stats.resourceMax)) {
    addParts(breakdownMap(resourceBonus, key as ResourceBonusKey), parts);
  }
  addParts(breakdownMap(resourceBonus, "destinyPoints"), stats.destinyPoints);
  for (const [key, parts] of Object.entries(stats.points)) {
    addParts(breakdownMap(points, key as PointsBonusKey), parts);
  }
  addParts(armorBonus, stats.armor);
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

  // v1 stop-gap (#35): ledger totals above the grants stay as legacy grants.
  const legacyGrants: Record<string, number> = {};
  const legacy = inputs.v1LegacyNumericGrants;
  const floor = (id: string, target: Breakdown, total: number | undefined) => {
    const added = addLegacyFloor(target, total);
    if (added) legacyGrants[id] = added;
  };
  if (legacy) {
    for (const stat of CHARACTERISTICS) {
      floor(
        `characteristic:${stat}`,
        statGrants[stat],
        legacy.characteristics[stat],
      );
    }
    for (const [key, total] of Object.entries(legacy.resourceMax)) {
      floor(
        `resourceMax:${key}`,
        breakdownMap(resourceBonus, key as ResourceBonusKey),
        total,
      );
    }
    for (const [key, total] of Object.entries(legacy.points)) {
      floor(
        `points:${key}`,
        breakdownMap(points, key as PointsBonusKey),
        total,
      );
    }
    floor("armor", armorBonus, legacy.armor);
  }

  // Modifiers (hand edits, equipment) go on top of grants and legacy floors.
  for (const modifier of inputs.modifiers) {
    const { target } = modifier;
    if (target.kind === "resourceMax") {
      const breakdown = breakdownMap(resourceBonus, target.resource);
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

  const skillChance: Record<SkillKey, Breakdown> = {};
  for (const [key, parts] of Object.entries(handbookSkills.chances)) {
    skillChance[key] = emptyBreakdown();
    for (const part of parts)
      addPart(skillChance[key], part.sourceId, part.amount);
  }
  const skills: Record<SkillKey, DerivedSkill> = deriveSkills({
    grants: withLegacyFloors(
      handbookSkills.ranks,
      handbookSkills.increases,
      inputs.v1LegacySkillRanks ?? {},
    ),
    increases: handbookSkills.increases,
    chanceGrants: skillChance,
    boughtLevels: inputs.boughtSkillLevels,
    modifiers: inputs.modifiers,
    level: inputs.level,
    characteristicTotal: total,
  });

  const resource = (key: ResourceBonusKey) =>
    resourceBonus[key] ?? emptyBreakdown();
  const healthBonus = resource("health");
  const energyBonus = resource("energy");
  const staminaBonus = resource("stamina");

  return {
    characteristics,
    skills,
    resources: {
      health: {
        max: floorNonNegative(
          calculateMaxHealth(total("STA"), inputs.level, inputs.size) +
            healthBonus.total,
        ),
        bonus: healthBonus,
      },
      energy: {
        max: floorNonNegative(
          calculateMaxEnergy(total("SPT"), inputs.level) + energyBonus.total,
        ),
        bonus: energyBonus,
      },
      stamina: {
        max: floorNonNegative(
          calculateMaxStamina(total("STA"), skills.atletyka?.rank ?? 0) +
            staminaBonus.total,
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
      classResource: { bonus: resource("classResource") },
    },
    armorBonus,
    points: Object.fromEntries(
      POINTS_BONUS_KEYS.map((key) => [key, points[key] ?? emptyBreakdown()]),
    ) as Record<PointsBonusKey, Breakdown>,
    abilities,
    unlockedSchools,
    schoolMaxCircle,
    lostSchools,
    schoolCircles,
    alchemyFreeRecipeSlots,
    movement: {
      movement: calculateMovement(total("AGY")) + movementBonus.movement.total,
      charge: calculateCharge(total("AGY")) + movementBonus.charge.total,
      run: calculateRun(total("AGY")) + movementBonus.run.total,
      bonus: movementBonus,
    },
    speed,
    legacyGrants,
    unresolvedChoices,
    pendingChoices: handbookSkills.pendingChoices,
  };
};
