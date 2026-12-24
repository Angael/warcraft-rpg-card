import { ALCHEMY_QUESTS_BY_ID } from "@/domain/alchemy/handbookAlchemy";
import {
  calculateCharge,
  calculateMaxEnergy,
  calculateMaxHealth,
  calculateMaxStamina,
  calculateMovement,
  calculatePreparationPoints,
  calculateRun,
} from "@/lib/calculations";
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
 * ability modifications (./handbookUnlocks.ts). Class resource maxima with a
 * handbook formula ("Triumf") come from ./classResources.ts. Path options and talents come from
 * the picks and the level (./progression.ts); "the ability, or PU if owned" is a handbook grant
 * (`abilityOrPoints`). Completed alchemy quests contribute their own handbook grants.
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
import {
  SKILL_REFERENCES,
  getSkillReferenceByKey,
} from "@/lib/skillReferenceData";
import { CHARACTERISTICS, type Characteristic } from "@/types/enums";
import type {
  SkillKey,
  UnifiedResourceMaxBonuses,
} from "@/types/grants/unified";
import type { AbilityMechanics, GrantPointPool } from "@wrpg/handbook";
import { CLASS_RESOURCE_RULES } from "./classResources";
import {
  type GrantedEntry,
  type MovementKey,
  collectWalkedSkillGrants,
  walkGrants,
} from "./handbookGrants";
import {
  type AbilityModification,
  type AbilityPointPool,
  type HandbookSchoolId,
  collectUnlocks,
  effectiveAbility,
  handbookNameOf,
  handbookSchoolOf,
} from "./handbookUnlocks";
import {
  BASE_DESTINY_POINTS,
  type EngineInputs,
  type EngineModifier,
  LEGACY_ABILITY_SOURCE,
} from "./inputs";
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
  /** Per-source modifications (rename, notes, mechanics ops), in apply order. */
  modifications: AbilityModification[];
  /**
   * Standing success chance bonus from `abilityChance` and `schoolChance` grants.
   */
  chanceBonus: Breakdown;
}

export type AlchemyCircleKey = "0" | "1" | "2" | "3";

export interface DerivedCharacter {
  /** Class identity used by rules that check access to class books. */
  classId?: EngineInputs["classId"];
  characteristics: Record<Characteristic, DerivedCharacteristic>;
  skills: Record<SkillKey, DerivedSkill>;
  resources: {
    health: { max: number; bonus: Breakdown };
    energy: { max: number; bonus: Breakdown };
    stamina: { max: number; bonus: Breakdown };
    preparationPoints: { max: number; bonus: Breakdown };
    destinyPoints: { max: number; bonus: Breakdown };
    /**
     * The class's own resource (Triumf…). `name`, `base` (unfloored, from the handbook formula)
     * and `max` (floor of base + bonus, never below 0) exist only when the character owns the
     * ability that gives a resource with a formula (./classResources.ts); `bonus` always does.
     */
    classResource: {
      name?: string;
      formula?: string;
      base?: number;
      max?: number;
      bonus: Breakdown;
    };
  };
  armorBonus: Breakdown;
  points: Record<PointsBonusKey, Breakdown>;
  abilityPointPools: AbilityPointPool[];
  startingDuplicateRefunds: StartingDuplicateRefunds;
  /** Keyed by handbook id. */
  abilities: Record<string, DerivedAbility>;
  lostAbilities: Record<string, string[]>;
  /** Books opened by grants (handbook `abilitySchool:` ids): book → sources. */
  unlockedSchools: Partial<Record<HandbookSchoolId, string[]>>;
  /** Highest circle (1 or 2) reachable in each opened book; III comes from `schoolCircles`. */
  schoolMaxCircle: Partial<Record<HandbookSchoolId, number>>;
  /** Books lost and not given back (class books too): book → the losing sources. */
  lostSchools: Partial<Record<HandbookSchoolId, string[]>>;
  refundedSchools: Partial<Record<HandbookSchoolId, string[]>>;
  schoolCircles: Partial<Record<HandbookSchoolId, Breakdown>>;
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
  /** Choices that point at rule data that no longer exists ("<source>:<optionId>"). */
  unresolvedChoices: string[];
  /** Handbook grant choices the player has not picked yet (`<entryId>/<choiceId>`). */
  pendingChoices: string[];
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
const OWNED_ORDER = Number.MAX_SAFE_INTEGER;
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
  });
  for (const id of progression.unknownPicks) unresolved.push(id);
  const picked = progression.granted.filter(({ alternative }) => !alternative);
  entries.push(...progression.granted);
  for (const id of inputs.completedAlchemyQuestIds) {
    if (ALCHEMY_QUESTS_BY_ID[id]) {
      entries.push({ sourceId: id, entryId: id, order: OWNED_ORDER });
    } else {
      unresolved.push(`alchemyQuest:${id}`);
    }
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

export { LEGACY_ABILITY_SOURCE } from "./inputs";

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

/** The grant walk of a character's choices, without deriving the sheet (choice slots, pending picks). */
export const walkInputs = (inputs: EngineInputs) => {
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
  const walked = walkGrants(entries, inputs.grantChoices, inputs.level, bought);
  return { bought, picked, unresolved, walked };
};

export const derive = (inputs: EngineInputs): DerivedCharacter => {
  // Handbook grants (skills, numeric bonuses, abilities, unlocks) come from one
  // walk of the character's choices; modifiers go on top afterwards.
  const {
    bought,
    picked,
    unresolved: unresolvedChoices,
    walked,
  } = walkInputs(inputs);

  const statGrants = Object.fromEntries(
    CHARACTERISTICS.map((stat) => [stat, emptyBreakdown()]),
  ) as Record<Characteristic, Breakdown>;
  const resourceBonus: Partial<Record<ResourceBonusKey, Breakdown>> = {};
  const points: Partial<Record<PointsBonusKey, Breakdown>> = {};
  const armorBonus = emptyBreakdown();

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
  const unlocks = collectUnlocks(walked.grants);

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
    );
    ability.mechanics = effective.mechanics;
    if (effective.baseMechanics)
      ability.baseMechanics = effective.baseMechanics;
    if (effective.text) ability.text = effective.text;
    ability.modifications = effective.modifications;
    const name = effective.name ?? handbookNameOf(ability.handbookId);
    if (name) ability.name = name;
    if (ability.handbookId.startsWith("ability:")) {
      for (const part of unlocks.abilityChances)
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

  const handbookSkills = collectWalkedSkillGrants(walked, inputs.grantChoices);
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
  const energyBonus = resource("energy");
  const staminaBonus = resource("stamina");
  const classResourceBonus = resource("classResource");
  const classResourceRule = CLASS_RESOURCE_RULES.find(
    (rule) => abilities[rule.abilityId],
  );
  const classResourceBase = classResourceRule?.base({
    stat: total,
    level: inputs.level,
  });

  return {
    classId: inputs.classId,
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
      classResource:
        classResourceRule && classResourceBase !== undefined
          ? {
              name: classResourceRule.name,
              formula: classResourceRule.formula,
              base: classResourceBase,
              // Whole points: floor once, after the bonuses (p.255 "1/5 CHA - 2 + 1/10 poziomu").
              max: floorNonNegative(
                classResourceBase + classResourceBonus.total,
              ),
              bonus: classResourceBonus,
            }
          : { bonus: classResourceBonus },
    },
    armorBonus,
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
    schoolChance,
    alchemyFreeRecipeSlots,
    movement: {
      movement: calculateMovement(total("AGY")) + movementBonus.movement.total,
      charge: calculateCharge(total("AGY")) + movementBonus.charge.total,
      run: calculateRun(total("AGY")) + movementBonus.run.total,
      bonus: movementBonus,
    },
    speed,
    riding,
    ridingLabels: Object.fromEntries([
      [RIDING_ACTIONS_SOURCE, RIDING_ACTIONS_LABEL],
      ...ridingSkillModifiers.map(({ id, label }) => [`modifier:${id}`, label]),
    ]),
    legacyGrants,
    unresolvedChoices,
    pendingChoices: handbookSkills.pendingChoices,
  };
};
