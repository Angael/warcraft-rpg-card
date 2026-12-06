import { ALCHEMY_RECIPES_BY_ID } from "@/data/alchemy";
import { isHandbookAbilityId } from "@/domain/abilities/handbookAbilities";
import { isZandalariLoaId } from "@/domain/character/zandalariLoaIds";
import { mapV1Id } from "@/domain/engine/idMap/idMap";
import {
  calculateAlchemyPreparationPoints,
  calculateCharge,
  calculateMaxEnergy,
  calculateMaxHealth,
  calculateMaxStamina,
  calculateMovement,
  calculatePreparationPoints,
  calculateRun,
  getCharacteristicTotal,
} from "@/lib/calculations";
import {
  getPathDecisionForLevel,
  replacePathDecisionRecord,
} from "@/lib/classPathDecisions";
import { getOriginId } from "@/lib/raceAbilityBook";
import {
  getTalentDecisionForTier,
  replaceTalentDecisionRecord,
} from "@/lib/talentDecisions";
import { getDefaultEnergyResourceNameForClass } from "@/lib/wowReferenceData";
import {
  type CharacterAlchemyState,
  createDefaultCharacterAlchemyState,
} from "@/types/alchemy";
import {
  type Character,
  V1_SCHEMA_VERSION,
  normalizeCharacterNotes,
  validateCharacter,
} from "@/types/character";
import type {
  PathDecisionRecord,
  RaceCreationChoices,
} from "@/types/classProgression";
import { SIZES, type Size, isClassId } from "@/types/enums";
import {
  type GrantLedger,
  createEmptyGrantLedger,
} from "@/types/grants/unified";
import type { Ability } from "@/types/schemas";
import type { TalentDecisionRecord } from "@/types/talentProgression";

const normalizeSize = (size: string): Size => {
  if (SIZES.includes(size as Size)) {
    return size as Size;
  }
  return "Średni";
};

export const normalizeResourceValue = (value: number): number => {
  return Math.max(0, Math.floor(value));
};

export const normalizeHealthCurrentValue = (
  value: number,
  maxHealth: number,
): number => {
  if (!Number.isFinite(value)) return 0;
  const normalizedMaxHealth = Math.max(1, Math.floor(maxHealth));
  const deathThreshold = Math.floor(10 + normalizedMaxHealth / 2);
  return Math.max(
    -deathThreshold,
    Math.min(Math.floor(value), normalizedMaxHealth),
  );
};

export const normalizeNonNegativeValue = (value: number): number => {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, value);
};

const normalizePathDecisionRecord = (
  record: PathDecisionRecord,
): PathDecisionRecord => ({
  ...record,
  pathId: record.pathId ?? "",
  classId: isClassId(record.classId) ? record.classId : "",
  selectedOptions: record.selectedOptions.map((option) => ({
    optionId: option.optionId ?? "",
    manualOnly: Boolean(option.manualOnly),
    selectedParameters:
      option.selectedParameters && typeof option.selectedParameters === "object"
        ? option.selectedParameters
        : {},
  })),
  notes: record.notes ?? [],
});

const normalizeTalentDecisionRecord = (
  record: TalentDecisionRecord,
): TalentDecisionRecord => ({
  ...record,
  classId: isClassId(record.classId) ? record.classId : "",
  notes: record.notes ?? [],
});

const normalizeOptionalString = (value: unknown): string | undefined =>
  typeof value === "string" ? value : undefined;

const normalizeOptionalBoolean = (value: unknown): boolean | undefined =>
  typeof value === "boolean" ? value : undefined;

const normalizeOptionalNonNegativePuCost = (
  value: unknown,
): number | undefined => {
  if (typeof value !== "number" || !Number.isFinite(value)) return undefined;
  return Math.max(0, Math.round(value * 2) / 2);
};

const normalizeStringArray = (value: unknown): string[] =>
  Array.isArray(value)
    ? value.filter((entry) => typeof entry === "string" && entry.trim().length)
    : [];

const ALWAYS_KNOWN_ALCHEMY_RECIPE_IDS = Object.values(ALCHEMY_RECIPES_BY_ID)
  .filter((recipe) => recipe.puCost === 0)
  .map((recipe) => recipe.id);

export const withAlwaysKnownAlchemyRecipeIds = (
  recipeIds: string[],
): string[] =>
  Array.from(new Set([...recipeIds, ...ALWAYS_KNOWN_ALCHEMY_RECIPE_IDS]));

const normalizeRecordOfNonNegativeInts = (
  value: unknown,
): Record<string, number> => {
  if (!value || typeof value !== "object") return {};
  const pairs: Array<[string, number]> = [];
  for (const [key, amount] of Object.entries(value)) {
    if (typeof amount !== "number" || !Number.isFinite(amount)) continue;
    const normalizedAmount = Math.max(0, Math.floor(amount));
    if (normalizedAmount <= 0) continue;
    pairs.push([key, normalizedAmount]);
  }
  return Object.fromEntries(pairs);
};

const normalizeAlchemyState = (value: unknown): CharacterAlchemyState => {
  if (!value || typeof value !== "object") {
    return {
      ...createDefaultCharacterAlchemyState(),
      knownRecipeIds: [...ALWAYS_KNOWN_ALCHEMY_RECIPE_IDS],
    };
  }
  const candidate = value as Partial<CharacterAlchemyState>;

  return {
    knownRecipeIds: withAlwaysKnownAlchemyRecipeIds(
      normalizeStringArray(candidate.knownRecipeIds),
    ),
    completedQuestIds: normalizeStringArray(candidate.completedQuestIds),
    ingredientStockById: normalizeRecordOfNonNegativeInts(
      candidate.ingredientStockById,
    ),
    brewedPotionStockByRecipeId: normalizeRecordOfNonNegativeInts(
      candidate.brewedPotionStockByRecipeId,
    ),
    herbalismPrepSpentTotal: Math.max(
      0,
      Math.floor(candidate.herbalismPrepSpentTotal ?? 0),
    ),
    alchemyPreparationPoints: Math.max(
      0,
      Math.floor(candidate.alchemyPreparationPoints ?? 0),
    ),
    unlockedPerkIds: normalizeStringArray(candidate.unlockedPerkIds),
  };
};

const normalizeGrantLedger = (ledger: unknown): GrantLedger => {
  if (!ledger || typeof ledger !== "object") return createEmptyGrantLedger();
  const candidate = ledger as Partial<GrantLedger>;
  return {
    ...createEmptyGrantLedger(),
    ...candidate,
    statBonuses:
      candidate.statBonuses && typeof candidate.statBonuses === "object"
        ? candidate.statBonuses
        : {},
    skillRankGrantsByKey:
      candidate.skillRankGrantsByKey &&
      typeof candidate.skillRankGrantsByKey === "object"
        ? candidate.skillRankGrantsByKey
        : {},
    skillPreviousRanksBySource:
      candidate.skillPreviousRanksBySource &&
      typeof candidate.skillPreviousRanksBySource === "object"
        ? candidate.skillPreviousRanksBySource
        : {},
    skillChanceBonusesByKey:
      candidate.skillChanceBonusesByKey &&
      typeof candidate.skillChanceBonusesByKey === "object"
        ? candidate.skillChanceBonusesByKey
        : {},
    resourceMaxBonuses:
      candidate.resourceMaxBonuses &&
      typeof candidate.resourceMaxBonuses === "object"
        ? candidate.resourceMaxBonuses
        : {},
    armorBonuses:
      candidate.armorBonuses && typeof candidate.armorBonuses === "object"
        ? candidate.armorBonuses
        : {},
    pointsBonuses:
      candidate.pointsBonuses && typeof candidate.pointsBonuses === "object"
        ? candidate.pointsBonuses
        : {},
    abilityOwnershipById:
      candidate.abilityOwnershipById &&
      typeof candidate.abilityOwnershipById === "object"
        ? candidate.abilityOwnershipById
        : {},
    abilitySchoolUnlocksBySchool:
      candidate.abilitySchoolUnlocksBySchool &&
      typeof candidate.abilitySchoolUnlocksBySchool === "object"
        ? candidate.abilitySchoolUnlocksBySchool
        : {},
    abilitySchoolCircleUnlocksBySchool:
      candidate.abilitySchoolCircleUnlocksBySchool &&
      typeof candidate.abilitySchoolCircleUnlocksBySchool === "object"
        ? candidate.abilitySchoolCircleUnlocksBySchool
        : {},
    alchemyFreeRecipeSlotsByCircle:
      candidate.alchemyFreeRecipeSlotsByCircle &&
      typeof candidate.alchemyFreeRecipeSlotsByCircle === "object"
        ? candidate.alchemyFreeRecipeSlotsByCircle
        : {},
  };
};

// Madness used to be free text; it is a non-negative point count per the
// handbook (p. 495). Leading number becomes the value, leftover prose is kept
// in manias so no user text is lost.
const migrateLegacyMadness = (
  record: Record<string, unknown>,
): { madness: number; manias: unknown } => {
  const raw = record.madness;
  if (typeof raw === "number" && Number.isFinite(raw)) {
    return { madness: Math.max(0, Math.floor(raw)), manias: record.manias };
  }
  if (typeof raw !== "string" || !raw.trim()) {
    return { madness: 0, manias: record.manias };
  }
  const text = raw.trim();
  const match = text.match(/^\d+/);
  const madness = match ? Number.parseInt(match[0], 10) : 0;
  const leftover = match ? text.slice(match[0].length).trim() : text;
  const manias = typeof record.manias === "string" ? record.manias : "";
  return {
    madness,
    manias: leftover
      ? [manias, `Szaleństwo (stary opis): ${leftover}`]
          .filter(Boolean)
          .join("\n")
      : manias,
  };
};

const migrateLegacyCharacterRecord = (
  record: Record<string, unknown>,
): Record<string, unknown> => {
  return {
    ...record,
    // v1 has no explicit modifiers or custom grants: the migrator makes them.
    modifiers: [],
    customSkillRanks: {},
    // Why: saves from before versioning have no schemaVersion; they are v1.
    schemaVersion:
      typeof record.schemaVersion === "number"
        ? record.schemaVersion
        : V1_SCHEMA_VERSION,
    ...migrateLegacyMadness(record),
    notes: normalizeCharacterNotes(record.notes),
    scratchNotes:
      typeof record.scratchNotes === "string" ? record.scratchNotes : "",
    alchemy: normalizeAlchemyState(record.alchemy),
    isCreated: typeof record.isCreated === "boolean" ? record.isCreated : true,
  };
};

/** Skill levels bought with PU: whole levels 1..5, unique, ascending; undefined when not stored. */
const normalizeBoughtLevels = (value: unknown): number[] | undefined => {
  if (!Array.isArray(value)) return undefined;
  const levels = value.filter(
    (level): level is number =>
      Number.isInteger(level) && level >= 1 && level <= 5,
  );
  return [...new Set(levels)].sort((a, b) => a - b);
};

export { getMinGrantedSkillRank } from "./grantLedgerRanks";
import { getMinGrantedSkillRank } from "./grantLedgerRanks";

const normalizeAbilityEntry = (ability: Ability): Ability => {
  const abilityId =
    typeof ability.abilityId === "string" && ability.abilityId.trim()
      ? ability.abilityId
      : undefined;
  // A catalog ability (handbook id, or a v1 id the migrator maps) takes its price from the book.
  const catalogEntry =
    abilityId &&
    (isHandbookAbilityId(abilityId) || mapV1Id("abilities", abilityId));

  return {
    abilityId,
    name: normalizeOptionalString(ability.name),
    description: normalizeOptionalString(ability.description),
    isPassive: normalizeOptionalBoolean(ability.isPassive),
    puCost:
      normalizeOptionalNonNegativePuCost(ability.puCost) ??
      (catalogEntry ? undefined : 0),
    bought: normalizeOptionalBoolean(ability.bought),
    grantedBySourceIds: Array.isArray(ability.grantedBySourceIds)
      ? ability.grantedBySourceIds.filter(
          (sourceId) =>
            typeof sourceId === "string" && sourceId.trim().length > 0,
        )
      : [],
    // v1 hid a note switched off (`hasHelperNote: false`); v2 shows any
    // non-empty note. (Idempotent: a normalised entry has no flag.)
    helperNote:
      (ability as { hasHelperNote?: unknown }).hasHelperNote === false
        ? undefined
        : normalizeOptionalString(ability.helperNote),
  };
};

export const applyDerivedFields = (character: Character): Character => {
  const sta = getCharacteristicTotal(character.characteristics, "STA");
  const spt = getCharacteristicTotal(character.characteristics, "SPT");
  const agy = getCharacteristicTotal(character.characteristics, "AGY");
  const cha = getCharacteristicTotal(character.characteristics, "CHA");
  const intValue = getCharacteristicTotal(character.characteristics, "INT");
  const level = character.experience.level;
  const size = normalizeSize(character.physicalAttributes.size);
  const classCreationChoices = character.classCreationChoices ?? {
    chosenStat: "",
    chosenAbility: "",
    advancedSkillPackage: "",
    freePUBasic: 0,
  };
  const savedLoa = (
    character.raceCreationChoices as RaceCreationChoices | undefined
  )?.zandalariLoa;
  const raceCreationChoices: RaceCreationChoices = isZandalariLoaId(savedLoa)
    ? { zandalariLoa: savedLoa }
    : {};
  const pathDecisionHistory = Array.isArray(character.pathDecisionHistory)
    ? character.pathDecisionHistory.map((record) =>
        normalizePathDecisionRecord(record as PathDecisionRecord),
      )
    : [];
  const pendingPathDecisions = Array.isArray(character.pendingPathDecisions)
    ? character.pendingPathDecisions.map((decision) => ({
        ...decision,
        pathId: decision.pathId ?? "",
        classId: isClassId(decision.classId) ? decision.classId : "",
      }))
    : [];
  const talentDecisionHistory = Array.isArray(character.talentDecisionHistory)
    ? character.talentDecisionHistory.map((record) =>
        normalizeTalentDecisionRecord(record as TalentDecisionRecord),
      )
    : [];
  const pendingTalentDecisions = Array.isArray(character.pendingTalentDecisions)
    ? character.pendingTalentDecisions.map((decision) => ({
        ...decision,
        classId: isClassId(decision.classId) ? decision.classId : "",
      }))
    : [];
  const normalizedAbilities = {
    ...character.abilities,
    abilities: (character.abilities?.abilities ?? []).map(
      normalizeAbilityEntry,
    ),
    unlockedClassAbilitySchools: Array.isArray(
      character.abilities?.unlockedClassAbilitySchools,
    )
      ? character.abilities.unlockedClassAbilitySchools
      : [],
    unlockedClassAbilityCircles:
      character.abilities?.unlockedClassAbilityCircles &&
      typeof character.abilities.unlockedClassAbilityCircles === "object"
        ? character.abilities.unlockedClassAbilityCircles
        : {},
  };
  const talentPointBonuses =
    character.talentPointBonuses &&
    typeof character.talentPointBonuses === "object"
      ? {
          triumfBaseline:
            typeof character.talentPointBonuses.triumfBaseline === "number"
              ? character.talentPointBonuses.triumfBaseline
              : 0,
          freeBasicPu:
            typeof character.talentPointBonuses.freeBasicPu === "number"
              ? character.talentPointBonuses.freeBasicPu
              : 0,
        }
      : { triumfBaseline: 0, freeBasicPu: 0 };

  const resolvedClassId = character.classId?.trim() ?? "";
  const resolvedRaceId = character.raceId?.trim() ?? "";
  const rawOriginId = character.originId?.trim() ?? "";
  const resolvedOriginId =
    (resolvedRaceId && rawOriginId
      ? getOriginId(resolvedRaceId, rawOriginId)
      : null) ?? rawOriginId;
  const resolvedPathId =
    character.pathId?.trim() || character.classPathId?.trim() || "";
  const normalizedGrantLedger = normalizeGrantLedger(character.grantLedger);
  const normalizedSkills = Object.fromEntries(
    Object.entries(character.skills).map(([skillKey, progress]) => {
      const minGrantedRank = getMinGrantedSkillRank(
        normalizedGrantLedger,
        skillKey,
      );
      const normalizedRank = Math.max(
        minGrantedRank,
        Math.max(0, Math.floor(progress?.rank ?? 0)),
      );
      const boughtLevels = normalizeBoughtLevels(progress?.boughtLevels);
      return [
        skillKey,
        boughtLevels
          ? { rank: normalizedRank, boughtLevels }
          : { rank: normalizedRank },
      ];
    }),
  );
  const normalizedAlchemy = normalizeAlchemyState(character.alchemy);
  const formulaPreparationMax = Math.max(0, calculatePreparationPoints(cha));
  const normalizedMaxPreparationPoints = normalizeResourceValue(
    formulaPreparationMax,
  );
  const alchemyPreparationMax = Math.max(
    0,
    calculateAlchemyPreparationPoints(intValue, pathDecisionHistory),
  );
  const normalizedAlchemyPreparationPoints = Math.min(
    normalizeResourceValue(normalizedAlchemy.alchemyPreparationPoints),
    alchemyPreparationMax,
  );
  const normalizedMaxDestinyPoints = normalizeResourceValue(
    character.resources.maxDestinyPoints ?? character.resources.destinyPoints,
  );
  const normalizedHealthMax = normalizeResourceValue(
    calculateMaxHealth(sta, level, size) +
      (character.resources.maxHealthBonus ?? 0),
  );
  const normalizedEnergyMax = normalizeResourceValue(
    calculateMaxEnergy(spt, level) + (character.resources.maxEnergyBonus ?? 0),
  );
  const normalizedStaminaMax = normalizeResourceValue(
    calculateMaxStamina(sta, normalizedSkills.atletyka?.rank ?? 0) +
      (character.resources.maxStaminaBonus ?? 0),
  );

  return {
    ...character,
    raceId: resolvedRaceId,
    originId: resolvedOriginId,
    classId: resolvedClassId,
    classPathId: resolvedPathId,
    pathId: resolvedPathId,
    characterImageUrl:
      typeof character.characterImageUrl === "string"
        ? character.characterImageUrl.trim()
        : "",
    resources: {
      ...character.resources,
      health: {
        ...character.resources.health,
        current: normalizeHealthCurrentValue(
          character.resources.health.current,
          normalizedHealthMax,
        ),
        max: normalizedHealthMax,
      },
      energy: {
        ...character.resources.energy,
        current: normalizeResourceValue(character.resources.energy.current),
        max: normalizedEnergyMax,
      },
      stamina: {
        ...character.resources.stamina,
        current: normalizeResourceValue(character.resources.stamina.current),
        max: normalizedStaminaMax,
      },
      energyName:
        character.resources.energyName?.trim() ||
        getDefaultEnergyResourceNameForClass(character.classId),
      maxHealthBonus: character.resources.maxHealthBonus ?? 0,
      maxEnergyBonus: character.resources.maxEnergyBonus ?? 0,
      maxStaminaBonus: character.resources.maxStaminaBonus ?? 0,
      maxPreparationPoints: normalizeNonNegativeValue(
        normalizedMaxPreparationPoints,
      ),
      maxDestinyPoints: normalizeNonNegativeValue(normalizedMaxDestinyPoints),
      preparationPoints: Math.min(
        normalizeResourceValue(character.resources.preparationPoints),
        normalizedMaxPreparationPoints,
      ),
      destinyPoints: Math.min(
        normalizeResourceValue(character.resources.destinyPoints),
        normalizedMaxDestinyPoints,
      ),
      other: character.resources.other ?? { name: "", current: 0, max: 0 },
    },
    combatStats: {
      armorBonus: character.combatStats.armorBonus ?? 0,
      armorBonusFromTalents: character.combatStats.armorBonusFromTalents ?? 0,
      resistance: character.combatStats.resistance ?? 0,
      reactions: character.combatStats.reactions ?? 1,
      initiative: character.combatStats.initiative ?? 0,
      movement: calculateMovement(agy),
      charge: calculateCharge(agy),
      run: calculateRun(agy),
    },
    skills: normalizedSkills,
    abilities: normalizedAbilities,
    grantLedger: normalizedGrantLedger,
    skillChanceBonusesByKey:
      character.skillChanceBonusesByKey &&
      typeof character.skillChanceBonusesByKey === "object"
        ? character.skillChanceBonusesByKey
        : {},
    alchemy: {
      ...normalizedAlchemy,
      alchemyPreparationPoints: normalizedAlchemyPreparationPoints,
    },
    classCreationChoices,
    raceCreationChoices,
    talentPointBonuses,
    pathDecisionHistory,
    pendingPathDecisions,
    talentDecisionHistory,
    pendingTalentDecisions,
  };
};

const reconcileHistoricalDecisionGrants = (character: Character): Character => {
  let next = { ...character };

  const orderedPathRecords = [...next.pathDecisionHistory].sort(
    (a, b) => a.level - b.level,
  );
  for (const record of orderedPathRecords) {
    const decisionDef = getPathDecisionForLevel(
      record.classId,
      record.pathId,
      record.level,
    );
    if (!decisionDef) continue;

    const selectedOptionIds = record.selectedOptions.map(
      (option) => option.optionId,
    );
    const hasAllSelectedOptions = selectedOptionIds.every((selectedOptionId) =>
      decisionDef.options.some(
        (option) => option.optionId === selectedOptionId,
      ),
    );
    if (!hasAllSelectedOptions) continue;

    const selectedParametersByOption = Object.fromEntries(
      record.selectedOptions.map((option) => [
        option.optionId,
        option.selectedParameters ?? {},
      ]),
    );

    next = replacePathDecisionRecord(
      next,
      {
        decisionId: record.decisionId,
        pathId: record.pathId,
        classId: record.classId,
        level: record.level,
        chooseCount: decisionDef.chooseCount,
        options: decisionDef.options,
      },
      record,
      selectedOptionIds,
      selectedParametersByOption,
    );
  }

  const orderedTalentRecords = [...next.talentDecisionHistory].sort(
    (a, b) => a.tier - b.tier,
  );
  for (const record of orderedTalentRecords) {
    const decisionDef = getTalentDecisionForTier(record.classId, record.tier);
    if (!decisionDef) continue;
    if (
      !decisionDef.options.some(
        (option) => option.optionId === record.selectedOption.optionId,
      )
    ) {
      continue;
    }

    next = replaceTalentDecisionRecord(
      next,
      {
        decisionId: record.decisionId,
        classId: record.classId,
        tier: record.tier,
        chooseCount: 1,
        options: decisionDef.options,
      },
      record,
      record.selectedOption.optionId,
    );
  }

  return next;
};

export const normalizeAndReconcileCharacter = (
  character: Character,
): Character => {
  const normalized = applyDerivedFields(character);
  const reconciled = reconcileHistoricalDecisionGrants(normalized);
  return applyDerivedFields(reconciled);
};

const asCharacterRecord = (value: unknown): Record<string, unknown> | null => {
  if (!value || typeof value !== "object") return null;

  const envelopeCandidate = value as { character?: unknown };
  if (
    envelopeCandidate.character &&
    typeof envelopeCandidate.character === "object"
  ) {
    return envelopeCandidate.character as Record<string, unknown>;
  }

  return value as Record<string, unknown>;
};

/**
 * The v1 load path (normalise + reconcile), for a v1 record only. Used by the
 * v1 → v2 migrator (domain/save) and the PR1 golden test; the app loads saves
 * through domain/save/persist.ts.
 */
export const parseV1Character = (value: unknown): Character | null => {
  const record = asCharacterRecord(value);
  if (!record) return null;

  const parsed = migrateLegacyCharacterRecord(record);
  if (!validateCharacter(parsed)) return null;

  return normalizeAndReconcileCharacter(parsed as Character);
};
