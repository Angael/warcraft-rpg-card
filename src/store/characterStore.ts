import {
  ALCHEMY_INGREDIENTS_BY_ID,
  ALCHEMY_QUESTS_BY_ID,
  ALCHEMY_RECIPES_BY_ID,
} from "@/data/alchemy";
import { getAbilityCatalogEntryById } from "@/lib/abilityCatalog";
import { validateBrewIngredients } from "@/lib/alchemy/engine";
import { APP_VERSION, SAVE_VERSION } from "@/lib/appMetadata";
import {
  calculateAlchemyPreparationPoints,
  calculateCharge,
  calculateInitiative,
  calculateMaxEnergy,
  calculateMaxHealth,
  calculateMaxStamina,
  calculateMovement,
  calculatePreparationPoints,
  calculateRun,
  calculateSkillChance,
  calculateTotalArmor,
  getCharacteristicTotal,
} from "@/lib/calculations";
import {
  getPathDecisionForLevel,
  replacePathDecisionRecord,
} from "@/lib/classPathDecisions";
import { auth, isFirebaseConfigured } from "@/lib/firebase";
import { applyUnifiedGrantEffectsToCharacter } from "@/lib/grants/applyUnifiedEffects";
import { applyGrantBundle, rollbackSource } from "@/lib/grants/engine";
import {
  getSkillRankByKey,
  getSkillReferenceByKey,
} from "@/lib/skillReferenceData";
import {
  getTalentDecisionForTier,
  replaceTalentDecisionRecord,
} from "@/lib/talentDecisions";
import { getDefaultEnergyResourceNameForClass } from "@/lib/wowReferenceData";
import {
  nameToSlug,
  saveCharacter,
} from "@/store/firestoreCharacterRepository";
import { setUiSaveStatus } from "@/store/uiStore";
import {
  type CharacterAlchemyState,
  createDefaultCharacterAlchemyState,
} from "@/types/alchemy";
import type {
  Character,
  Experience,
  PhysicalAttributes,
} from "@/types/character";
import {
  createDefaultCharacter,
  normalizeCharacterNotes,
  validateCharacter,
} from "@/types/character";
import type { PendingPathDecision } from "@/types/classProgression";
import type { PathDecisionRecord } from "@/types/classProgression";
import type { Characteristic } from "@/types/enums";
import { SIZES, type Size, isClassId } from "@/types/enums";
import {
  type GrantLedger,
  type UnifiedGrantEffects,
  createEmptyGrantLedger,
} from "@/types/grants/unified";
import type {
  Ability,
  ArmorPiece,
  CharacteristicValue,
  CombatStats,
  Item,
  PermanentBonus,
  Resource,
  Weapon,
} from "@/types/schemas";
import type { TalentDecisionRecord } from "@/types/talentProgression";
import debounce from "debounce";
import { create } from "zustand";

const STORAGE_KEY = "wow-rpg-character";
const IS_DEV_MODE = import.meta.env.DEV;

export interface SaveVersionStatus {
  appVersion: string;
  expectedSaveVersion: string;
  loadedAppVersion: string | null;
  loadedSaveVersion: string | null;
  isMismatch: boolean;
  isCompatibleMajor: boolean;
}

interface PersistedCharacterEnvelope {
  meta: {
    appVersion: string;
    saveVersion: string;
    savedAt: string;
  };
  character: Record<string, unknown>;
}

const getMajorVersion = (version: string | null): number | null => {
  if (!version) return null;
  const [major] = version.split(".");
  const parsed = Number(major);
  return Number.isInteger(parsed) && parsed >= 0 ? parsed : null;
};

const createVersionStatus = (
  loadedAppVersion: string | null,
  loadedSaveVersion: string | null,
): SaveVersionStatus => ({
  appVersion: APP_VERSION,
  expectedSaveVersion: SAVE_VERSION,
  loadedAppVersion,
  loadedSaveVersion,
  isMismatch: loadedSaveVersion !== SAVE_VERSION,
  isCompatibleMajor:
    getMajorVersion(loadedSaveVersion) === getMajorVersion(SAVE_VERSION),
});

const normalizeSize = (size: string): Size => {
  if (SIZES.includes(size as Size)) {
    return size as Size;
  }
  return "Średni";
};

const normalizeResourceValue = (value: number): number => {
  return Math.max(0, Math.floor(value));
};

const normalizeHealthCurrentValue = (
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

const normalizeNonNegativeValue = (value: number): number => {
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

const withAlwaysKnownAlchemyRecipeIds = (recipeIds: string[]): string[] =>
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

const buildAlchemyInventoryItemName = (
  kind: "ingredient" | "potion",
  label: string,
): string =>
  kind === "ingredient" ? `Składnik: ${label}` : `Mikstura: ${label}`;

const syncInventoryQuantityForAlchemyItem = (
  items: Item[],
  kind: "ingredient" | "potion",
  itemId: string,
  label: string,
  quantity: number,
  weight: number,
): Item[] => {
  const targetName = buildAlchemyInventoryItemName(kind, label);
  const normalizedQuantity = Math.max(0, Math.floor(quantity));
  const description = `Auto-sync alchemii (${itemId})`;
  const existingIndex = items.findIndex((entry) => entry.name === targetName);

  if (normalizedQuantity <= 0) {
    if (existingIndex < 0) return items;
    return items.filter((_, index) => index !== existingIndex);
  }

  const nextItem: Item = {
    name: targetName,
    quantity: normalizedQuantity,
    weight,
    description,
  };
  if (existingIndex < 0) return [...items, nextItem];

  const next = [...items];
  next[existingIndex] = nextItem;
  return next;
};

const rollbackCharacterGrantSource = (
  character: Character,
  sourceId: string,
): Character => {
  const previousLedger = character.grantLedger;
  const rolledBackLedger = rollbackSource(previousLedger, sourceId);
  const characteristics = { ...character.characteristics };
  const resources = { ...character.resources };
  const combatStats = { ...character.combatStats };
  const talentPointBonuses = { ...character.talentPointBonuses };
  const skillChanceBonusesByKey = { ...character.skillChanceBonusesByKey };

  for (const [key, sourceMap] of Object.entries(previousLedger.statBonuses)) {
    const sourceAmount = sourceMap?.[sourceId] ?? 0;
    if (!sourceAmount) continue;
    const currentCharacteristic = characteristics[key as Characteristic];
    if (!currentCharacteristic) continue;
    characteristics[key as Characteristic] = {
      ...currentCharacteristic,
      bonus: currentCharacteristic.bonus - sourceAmount,
    };
  }

  const healthSourceBonus =
    previousLedger.resourceMaxBonuses.health?.[sourceId] ?? 0;
  const energySourceBonus =
    previousLedger.resourceMaxBonuses.energy?.[sourceId] ?? 0;
  const staminaSourceBonus =
    previousLedger.resourceMaxBonuses.stamina?.[sourceId] ?? 0;
  const prepSourceBonus =
    previousLedger.resourceMaxBonuses.preparationPoints?.[sourceId] ?? 0;
  const destinySourceBonus =
    previousLedger.resourceMaxBonuses.destinyPoints?.[sourceId] ?? 0;
  if (healthSourceBonus) resources.maxHealthBonus -= healthSourceBonus;
  if (energySourceBonus) resources.maxEnergyBonus -= energySourceBonus;
  if (staminaSourceBonus) resources.maxStaminaBonus -= staminaSourceBonus;
  if (prepSourceBonus) {
    resources.preparationPoints = Math.max(
      0,
      resources.preparationPoints - prepSourceBonus,
    );
  }
  if (destinySourceBonus) {
    resources.destinyPoints = Math.max(
      0,
      resources.destinyPoints - destinySourceBonus,
    );
  }

  const armorSourceBonus = previousLedger.armorBonuses[sourceId] ?? 0;
  if (armorSourceBonus) {
    combatStats.armorBonusFromTalents -= armorSourceBonus;
  }

  const triumfBonus =
    previousLedger.pointsBonuses.triumfBaseline?.[sourceId] ?? 0;
  const freeBasicPuBonus =
    previousLedger.pointsBonuses.freeBasicPu?.[sourceId] ?? 0;
  const pointsPrepBonus =
    previousLedger.pointsBonuses.preparationPoints?.[sourceId] ?? 0;
  if (triumfBonus) talentPointBonuses.triumfBaseline -= triumfBonus;
  if (freeBasicPuBonus) talentPointBonuses.freeBasicPu -= freeBasicPuBonus;
  if (pointsPrepBonus) {
    resources.preparationPoints = Math.max(
      0,
      resources.preparationPoints - pointsPrepBonus,
    );
  }

  for (const [skillKey, sourceMap] of Object.entries(
    previousLedger.skillChanceBonusesByKey,
  )) {
    const sourceAmount = sourceMap?.[sourceId] ?? 0;
    if (!sourceAmount) continue;
    const nextValue = (skillChanceBonusesByKey[skillKey] ?? 0) - sourceAmount;
    if (!nextValue) {
      delete skillChanceBonusesByKey[skillKey];
      continue;
    }
    skillChanceBonusesByKey[skillKey] = nextValue;
  }

  return {
    ...character,
    characteristics,
    resources,
    combatStats,
    talentPointBonuses,
    skillChanceBonusesByKey,
    grantLedger: rolledBackLedger,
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

const migrateLegacyCharacterRecord = (
  record: Record<string, unknown>,
): Record<string, unknown> => {
  return {
    ...record,
    notes: normalizeCharacterNotes(record.notes),
    alchemy: normalizeAlchemyState(record.alchemy),
  };
};

const getMinGrantedSkillRank = (
  ledger: GrantLedger,
  skillKey: string,
): number => {
  const grantsBySource = ledger.skillRankGrantsByKey[skillKey] ?? {};
  return Object.values(grantsBySource).reduce(
    (max, value) => Math.max(max, Math.max(0, Math.floor(value))),
    0,
  );
};

const normalizeAbilityEntry = (ability: Ability): Ability => {
  const abilityId =
    typeof ability.abilityId === "string" && ability.abilityId.trim()
      ? ability.abilityId
      : undefined;
  const catalogEntry = getAbilityCatalogEntryById(abilityId);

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
    hasHelperNote: normalizeOptionalBoolean(ability.hasHelperNote),
    helperNote: normalizeOptionalString(ability.helperNote),
  };
};

const applyDerivedFields = (character: Character): Character => {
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
  const resolvedOriginId = character.originId?.trim() ?? "";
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
      return [skillKey, { rank: normalizedRank }];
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
    calculateMaxStamina(sta) + (character.resources.maxStaminaBonus ?? 0),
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
    )
      continue;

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

const normalizeAndReconcileCharacter = (character: Character): Character => {
  const normalized = applyDerivedFields(character);
  const reconciled = reconcileHistoricalDecisionGrants(normalized);
  return applyDerivedFields(reconciled);
};

const toPersistedCharacter = (
  character: Character,
): PersistedCharacterEnvelope => {
  const { movement, charge, run, ...combatStats } = character.combatStats;
  const pathDecisionHistory = character.pathDecisionHistory;
  const talentDecisionHistory = character.talentDecisionHistory;

  return {
    meta: {
      appVersion: APP_VERSION,
      saveVersion: SAVE_VERSION,
      savedAt: new Date().toISOString(),
    },
    character: {
      ...character,
      pathDecisionHistory,
      talentDecisionHistory,
      resources: {
        ...character.resources,
        health: { current: character.resources.health.current },
        energy: { current: character.resources.energy.current },
        stamina: { current: character.resources.stamina.current },
      },
      combatStats,
    },
  };
};

// Load from localStorage
const loadFromStorage = (): {
  character: Character;
  saveVersionStatus: SaveVersionStatus;
} => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      return {
        character: normalizeAndReconcileCharacter(createDefaultCharacter()),
        saveVersionStatus: createVersionStatus(APP_VERSION, SAVE_VERSION),
      };
    }

    const envelope = JSON.parse(stored) as Partial<PersistedCharacterEnvelope>;
    const loadedAppVersion =
      typeof envelope?.meta?.appVersion === "string"
        ? envelope.meta.appVersion
        : null;
    const loadedSaveVersion =
      typeof envelope?.meta?.saveVersion === "string"
        ? envelope.meta.saveVersion
        : null;
    const saveVersionStatus = createVersionStatus(
      loadedAppVersion,
      loadedSaveVersion,
    );

    if (
      saveVersionStatus.isMismatch ||
      !envelope ||
      typeof envelope !== "object" ||
      !envelope.character ||
      typeof envelope.character !== "object"
    ) {
      return {
        character: normalizeAndReconcileCharacter(createDefaultCharacter()),
        saveVersionStatus,
      };
    }

    const parsed = migrateLegacyCharacterRecord(envelope.character);
    if (validateCharacter(parsed)) {
      return {
        character: normalizeAndReconcileCharacter(parsed as Character),
        saveVersionStatus,
      };
    }
    console.warn("Invalid stored character, using default");
    return {
      character: normalizeAndReconcileCharacter(createDefaultCharacter()),
      saveVersionStatus,
    };
  } catch (error) {
    console.error("Error loading character from storage:", error);
    return {
      character: normalizeAndReconcileCharacter(createDefaultCharacter()),
      saveVersionStatus: createVersionStatus(null, null),
    };
  }
};

// Save to localStorage (synchronous, for export/reset)
const saveToStorage = (character: Character) => {
  try {
    const payload = toPersistedCharacter(character);
    if (IS_DEV_MODE) {
      console.log("[characterStore] Persist payload", payload.character);
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch (error) {
    console.error("Error saving character to storage:", error);
  }
};

/**
 * Set to true while a Firestore load is in progress to prevent a debounced
 * save from clobbering the user's cloud save before it has been loaded.
 */
let firestoreLoadInProgress = false;

/** Called by useFirebaseCharacterSync to gate Firestore writes during load. */
export const setFirestoreLoadInProgress = (value: boolean) => {
  firestoreLoadInProgress = value;
};

/** Single entry-point for Firestore saves. No-ops when Firebase is not configured or no user. */
const saveToFirestore = (character: Character): void => {
  if (!isFirebaseConfigured || firestoreLoadInProgress) return;
  const uid = auth?.currentUser?.uid;
  if (!uid) return;
  const slug = nameToSlug(character.name || "unnamed");
  void saveCharacter(
    uid,
    slug,
    toPersistedCharacter(character) as unknown as Record<string, unknown>,
  ).then(() => {
    setUiSaveStatus("saved");
    setTimeout(() => setUiSaveStatus("idle"), 1500);
  });
};

const debouncedSaveToLocalStorage = debounce((character: Character) => {
  saveToStorage(character);
  // If Firestore will NOT fire (no user / firebase disabled), settle the status here.
  if (
    !isFirebaseConfigured ||
    !auth?.currentUser?.uid ||
    firestoreLoadInProgress
  ) {
    setUiSaveStatus("saved");
    setTimeout(() => setUiSaveStatus("idle"), 1500);
  }
}, 6_000);

const debouncedSaveToFirestore = debounce((character: Character) => {
  saveToFirestore(character);
}, 6_000);

const debouncedSaveToStorage = (character: Character) => {
  setUiSaveStatus("saving");
  debouncedSaveToLocalStorage(character);
  debouncedSaveToFirestore(character);
};

interface CharacterState {
  character: Character;
  saveVersionStatus: SaveVersionStatus;

  // Basic updates
  updateBasicInfo: (
    updates: Partial<
      Pick<
        Character,
        | "name"
        | "characterImageUrl"
        | "background"
        | "faithOrPatron"
        | "affiliation"
        | "profession"
        | "madness"
        | "phobias"
        | "manias"
        | "notes"
      >
    >,
  ) => void;
  updatePhysicalAttributes: (updates: Partial<PhysicalAttributes>) => void;
  updateExperience: (updates: Partial<Experience>) => void;

  // Characteristics
  updateCharacteristic: (
    char: Characteristic,
    updates: Partial<CharacteristicValue>,
  ) => void;
  getCharacteristicTotal: (char: Characteristic) => number;

  // Resources
  updateResource: (
    resource: "health" | "energy" | "stamina",
    updates: Partial<Resource>,
  ) => void;
  updatePreparationPoints: (points: number) => void;
  updateDestinyPoints: (points: number) => void;
  updateOtherResource: (
    updates: Partial<{ name: string; current: number; max: number }>,
  ) => void;
  updateEnergyResourceName: (name: string) => void;
  recalculateResources: () => void; // Recalculate max health, energy based on stats

  // Combat
  updateCombatStats: (updates: Partial<CombatStats>) => void;
  addWeapon: (weapon: Weapon) => void;
  updateWeapon: (index: number, weapon: Weapon) => void;
  removeWeapon: (index: number) => void;
  getTotalArmor: () => number;
  getInitiative: () => number;

  // Skills
  setSkillRank: (key: string, rank: number) => void;
  getSkillChance: (key: string) => number;

  // Equipment
  addArmor: (armor: ArmorPiece) => void;
  updateArmor: (index: number, armor: ArmorPiece) => void;
  removeArmor: (index: number) => void;
  addItem: (item: Item) => void;
  updateItem: (index: number, item: Item) => void;
  removeItem: (index: number) => void;
  updateCurrency: (
    currency: Partial<{ gold: number; silver: number; copper: number }>,
  ) => void;
  updateInventoryNotes: (notes: string) => void;

  // Alchemy
  setAlchemyIngredientStock: (ingredientId: string, quantity: number) => void;
  setAlchemyBrewedPotionStock: (recipeId: string, quantity: number) => void;
  brewAlchemyRecipe: (
    recipeId: string,
    quantity: number,
  ) => { success: boolean; error?: string };
  setAlchemyQuestCompleted: (questId: string, completed: boolean) => void;
  addAlchemyHerbalismPrepSpent: (amount: number) => void;
  setAlchemyHerbalismPrepSpentTotal: (amount: number) => void;
  updateAlchemyPreparationPoints: (points: number) => void;
  setAlchemyRecipeKnown: (recipeId: string, known: boolean) => void;

  // Abilities
  addAbility: (ability: Ability) => void;
  updateAbility: (index: number, ability: Ability) => void;
  removeAbility: (index: number) => void;
  updateBumBonusFromEquipment: (value: number) => void;
  addPermanentBonus: (bonus: PermanentBonus) => void;
  updatePermanentBonus: (index: number, bonus: PermanentBonus) => void;
  removePermanentBonus: (index: number) => void;

  // Data management
  setCharacterFromCreation: (character: Character) => void;
  replaceCharacter: (character: Character) => void;
  setPendingPathDecisions: (pending: PendingPathDecision[]) => void;
  exportJSON: () => string;
  importJSON: (json: string) => { success: boolean; error?: string };
  resetCharacter: () => void;
}

export const useCharacterStore = create<CharacterState>((set, get) => {
  const loadedState = loadFromStorage();

  return {
    character: loadedState.character,
    saveVersionStatus: loadedState.saveVersionStatus,

    // Basic info
    updateBasicInfo: (updates) =>
      set((state) => {
        const derivedCharacter = applyDerivedFields({
          ...state.character,
          ...updates,
        });
        debouncedSaveToStorage(derivedCharacter);
        return { character: derivedCharacter };
      }),

    updatePhysicalAttributes: (updates) =>
      set((state) => {
        const newCharacter = {
          ...state.character,
          physicalAttributes: {
            ...state.character.physicalAttributes,
            ...updates,
          },
        };

        const derivedCharacter = applyDerivedFields(newCharacter);
        debouncedSaveToStorage(derivedCharacter);
        return { character: derivedCharacter };
      }),

    updateExperience: (updates) =>
      set((state) => {
        const newCharacter = {
          ...state.character,
          experience: { ...state.character.experience, ...updates },
        };

        const derivedCharacter = applyDerivedFields(newCharacter);
        debouncedSaveToStorage(derivedCharacter);
        return { character: derivedCharacter };
      }),

    // Characteristics
    updateCharacteristic: (char, updates) =>
      set((state) => {
        const newCharacter = {
          ...state.character,
          characteristics: {
            ...state.character.characteristics,
            [char]: { ...state.character.characteristics[char], ...updates },
          },
        };

        const derivedCharacter = applyDerivedFields(newCharacter);
        debouncedSaveToStorage(derivedCharacter);
        return { character: derivedCharacter };
      }),

    getCharacteristicTotal: (char) => {
      const { character } = get();
      return getCharacteristicTotal(character.characteristics, char);
    },

    // Resources
    updateResource: (resource, updates) =>
      set((state) => {
        const normalizedUpdates: Partial<Resource> = { ...updates };
        const currentMax =
          updates.max !== undefined
            ? normalizeResourceValue(updates.max)
            : state.character.resources[resource].max;
        if (updates.current !== undefined) {
          normalizedUpdates.current =
            resource === "health"
              ? normalizeHealthCurrentValue(updates.current, currentMax)
              : normalizeResourceValue(updates.current);
        }
        if (updates.max !== undefined) {
          normalizedUpdates.max = currentMax;
        }
        const newCharacter = {
          ...state.character,
          resources: {
            ...state.character.resources,
            [resource]: {
              ...state.character.resources[resource],
              ...normalizedUpdates,
            },
          },
        };
        debouncedSaveToStorage(newCharacter);
        return { character: newCharacter };
      }),

    updatePreparationPoints: (points) =>
      set((state) => {
        const normalizedPoints = normalizeResourceValue(points);
        const maxPoints = normalizeNonNegativeValue(
          state.character.resources.maxPreparationPoints,
        );
        const newCharacter = {
          ...state.character,
          resources: {
            ...state.character.resources,
            preparationPoints: Math.min(normalizedPoints, maxPoints),
          },
        };
        debouncedSaveToStorage(newCharacter);
        return { character: newCharacter };
      }),

    updateDestinyPoints: (points) =>
      set((state) => {
        const normalizedPoints = normalizeResourceValue(points);
        const maxPoints = normalizeNonNegativeValue(
          state.character.resources.maxDestinyPoints,
        );
        const newCharacter = {
          ...state.character,
          resources: {
            ...state.character.resources,
            destinyPoints: Math.min(normalizedPoints, maxPoints),
          },
        };
        debouncedSaveToStorage(newCharacter);
        return { character: newCharacter };
      }),

    updateOtherResource: (updates) =>
      set((state) => {
        const newCharacter = {
          ...state.character,
          resources: {
            ...state.character.resources,
            other: { ...state.character.resources.other, ...updates },
          },
        };
        debouncedSaveToStorage(newCharacter);
        return { character: newCharacter };
      }),

    updateEnergyResourceName: (name) =>
      set((state) => {
        const trimmedName = name.trim();
        const nextName = trimmedName.length > 0 ? trimmedName : "Energia";
        const shouldResetCurrentToZero =
          nextName.toLocaleLowerCase("pl-PL") === "gniew";
        const newCharacter = {
          ...state.character,
          resources: {
            ...state.character.resources,
            energyName: nextName,
            energy: {
              ...state.character.resources.energy,
              current: shouldResetCurrentToZero
                ? 0
                : state.character.resources.energy.current,
            },
          },
        };
        debouncedSaveToStorage(newCharacter);
        return { character: newCharacter };
      }),

    recalculateResources: () =>
      set((state) => {
        const { character } = state;
        const sta = getCharacteristicTotal(character.characteristics, "STA");
        const spt = getCharacteristicTotal(character.characteristics, "SPT");
        const level = character.experience.level;
        const size = character.physicalAttributes.size as
          | "Mały"
          | "Średni"
          | "Duży";

        const newCharacter = {
          ...character,
          resources: {
            ...character.resources,
            health: {
              ...character.resources.health,
              max: normalizeResourceValue(
                calculateMaxHealth(sta, level, size) +
                  (character.resources.maxHealthBonus ?? 0),
              ),
            },
            energy: {
              ...character.resources.energy,
              max: normalizeResourceValue(
                calculateMaxEnergy(spt, level) +
                  (character.resources.maxEnergyBonus ?? 0),
              ),
            },
            stamina: {
              ...character.resources.stamina,
              max: normalizeResourceValue(
                calculateMaxStamina(sta) +
                  (character.resources.maxStaminaBonus ?? 0),
              ),
            },
          },
        };

        debouncedSaveToStorage(newCharacter);
        return { character: newCharacter };
      }),

    // Combat
    updateCombatStats: (updates) =>
      set((state) => {
        const newCharacter = {
          ...state.character,
          combatStats: { ...state.character.combatStats, ...updates },
        };

        // Auto-calculate movement ranges if AGY changed
        if (updates.movement === undefined) {
          const agy = getCharacteristicTotal(
            newCharacter.characteristics,
            "AGY",
          );
          newCharacter.combatStats.movement = calculateMovement(agy);
          newCharacter.combatStats.charge = calculateCharge(agy);
          newCharacter.combatStats.run = calculateRun(agy);
        }

        debouncedSaveToStorage(newCharacter);
        return { character: newCharacter };
      }),

    addWeapon: (weapon) =>
      set((state) => {
        const newCharacter = {
          ...state.character,
          weapons: [...state.character.weapons, weapon],
        };
        debouncedSaveToStorage(newCharacter);
        return { character: newCharacter };
      }),

    updateWeapon: (index, weapon) =>
      set((state) => {
        const newWeapons = [...state.character.weapons];
        newWeapons[index] = weapon;
        const newCharacter = { ...state.character, weapons: newWeapons };
        debouncedSaveToStorage(newCharacter);
        return { character: newCharacter };
      }),

    removeWeapon: (index) =>
      set((state) => {
        const newCharacter = {
          ...state.character,
          weapons: state.character.weapons.filter(
            (_: Weapon, i: number) => i !== index,
          ),
        };
        debouncedSaveToStorage(newCharacter);
        return { character: newCharacter };
      }),

    getTotalArmor: () => {
      const { character } = get();
      const equipmentArmor = character.equipment.armor.reduce(
        (sum, piece) => sum + (piece.armorValue || 0),
        0,
      );
      return calculateTotalArmor(
        equipmentArmor,
        character.combatStats.armorBonus,
        character.combatStats.armorBonusFromTalents,
      );
    },

    getInitiative: () => {
      const { character } = get();
      const agy = getCharacteristicTotal(character.characteristics, "AGY");
      return calculateInitiative(agy, character.combatStats.initiative);
    },

    // Skills
    setSkillRank: (key, rank) =>
      set((state) => {
        const reference = getSkillReferenceByKey(key);
        if (!reference) return state;
        // Why: granted ranks are owned by source effects and cannot be dropped
        // manually; this guard keeps store state consistent regardless of UI.
        const minGrantedRank = getMinGrantedSkillRank(
          state.character.grantLedger,
          key,
        );
        const normalizedRank = Math.max(
          minGrantedRank,
          Math.max(0, Math.floor(Number(rank) || 0)),
        );
        const newCharacter = {
          ...state.character,
          skills: {
            ...state.character.skills,
            [key]: { rank: normalizedRank },
          },
        };
        debouncedSaveToStorage(newCharacter);
        return { character: newCharacter };
      }),

    getSkillChance: (key) => {
      const { character } = get();
      const reference = getSkillReferenceByKey(key);
      if (!reference || reference.characteristics.length === 0) return 0;

      const charValue = getCharacteristicTotal(
        character.characteristics,
        reference.characteristics[0],
      );
      const rank = getSkillRankByKey(character.skills, key);
      const bonus = reference.bonusByRank[rank] ?? 0;
      const hiddenBonus = character.skillChanceBonusesByKey[key] ?? 0;
      return calculateSkillChance(
        charValue,
        reference.category === "battle",
        bonus + hiddenBonus,
      );
    },

    // Equipment
    addArmor: (armor) =>
      set((state) => {
        const newCharacter = {
          ...state.character,
          equipment: {
            ...state.character.equipment,
            armor: [...state.character.equipment.armor, armor],
          },
        };
        debouncedSaveToStorage(newCharacter);
        return { character: newCharacter };
      }),

    updateArmor: (index, armor) =>
      set((state) => {
        const newArmor = [...state.character.equipment.armor];
        newArmor[index] = armor;
        const newCharacter = {
          ...state.character,
          equipment: { ...state.character.equipment, armor: newArmor },
        };
        debouncedSaveToStorage(newCharacter);
        return { character: newCharacter };
      }),

    removeArmor: (index) =>
      set((state) => {
        const newCharacter = {
          ...state.character,
          equipment: {
            ...state.character.equipment,
            armor: state.character.equipment.armor.filter(
              (_: ArmorPiece, i: number) => i !== index,
            ),
          },
        };
        debouncedSaveToStorage(newCharacter);
        return { character: newCharacter };
      }),

    addItem: (item) =>
      set((state) => {
        const newCharacter = {
          ...state.character,
          equipment: {
            ...state.character.equipment,
            items: [...state.character.equipment.items, item],
          },
        };
        debouncedSaveToStorage(newCharacter);
        return { character: newCharacter };
      }),

    updateItem: (index, item) =>
      set((state) => {
        const newItems = [...state.character.equipment.items];
        newItems[index] = item;
        const newCharacter = {
          ...state.character,
          equipment: { ...state.character.equipment, items: newItems },
        };
        debouncedSaveToStorage(newCharacter);
        return { character: newCharacter };
      }),

    removeItem: (index) =>
      set((state) => {
        const newCharacter = {
          ...state.character,
          equipment: {
            ...state.character.equipment,
            items: state.character.equipment.items.filter(
              (_: Item, i: number) => i !== index,
            ),
          },
        };
        debouncedSaveToStorage(newCharacter);
        return { character: newCharacter };
      }),

    updateCurrency: (currency) =>
      set((state) => {
        const newCharacter = {
          ...state.character,
          equipment: {
            ...state.character.equipment,
            currency: { ...state.character.equipment.currency, ...currency },
          },
        };
        debouncedSaveToStorage(newCharacter);
        return { character: newCharacter };
      }),

    updateInventoryNotes: (notes) =>
      set((state) => {
        const newCharacter = {
          ...state.character,
          equipment: { ...state.character.equipment, inventoryNotes: notes },
        };
        debouncedSaveToStorage(newCharacter);
        return { character: newCharacter };
      }),

    setAlchemyIngredientStock: (ingredientId, quantity) =>
      set((state) => {
        const ingredient = ALCHEMY_INGREDIENTS_BY_ID[ingredientId];
        if (!ingredient) return state;
        const normalizedQuantity = Math.max(0, Math.floor(quantity));
        const ingredientStockById = {
          ...state.character.alchemy.ingredientStockById,
          [ingredientId]: normalizedQuantity,
        };
        if (normalizedQuantity <= 0) {
          delete ingredientStockById[ingredientId];
        }
        const items = syncInventoryQuantityForAlchemyItem(
          state.character.equipment.items,
          "ingredient",
          ingredient.id,
          ingredient.name,
          normalizedQuantity,
          0.05,
        );
        const nextCharacter = applyDerivedFields({
          ...state.character,
          alchemy: {
            ...state.character.alchemy,
            ingredientStockById,
          },
          equipment: {
            ...state.character.equipment,
            items,
          },
        });
        debouncedSaveToStorage(nextCharacter);
        return { character: nextCharacter };
      }),

    setAlchemyBrewedPotionStock: (recipeId, quantity) =>
      set((state) => {
        const recipe = ALCHEMY_RECIPES_BY_ID[recipeId];
        if (!recipe) return state;
        const normalizedQuantity = Math.max(0, Math.floor(quantity));
        const brewedPotionStockByRecipeId = {
          ...state.character.alchemy.brewedPotionStockByRecipeId,
          [recipeId]: normalizedQuantity,
        };
        if (normalizedQuantity <= 0) {
          delete brewedPotionStockByRecipeId[recipeId];
        }
        const items = syncInventoryQuantityForAlchemyItem(
          state.character.equipment.items,
          "potion",
          recipe.id,
          recipe.name,
          normalizedQuantity,
          recipe.weight ?? 0.25,
        );
        const nextCharacter = applyDerivedFields({
          ...state.character,
          alchemy: {
            ...state.character.alchemy,
            brewedPotionStockByRecipeId,
          },
          equipment: {
            ...state.character.equipment,
            items,
          },
        });
        debouncedSaveToStorage(nextCharacter);
        return { character: nextCharacter };
      }),

    brewAlchemyRecipe: (recipeId, quantity) => {
      const recipe = ALCHEMY_RECIPES_BY_ID[recipeId];
      if (!recipe)
        return { success: false, error: "Nie znaleziono receptury." };

      const normalizedQuantity = Math.max(1, Math.floor(quantity));
      const validation = validateBrewIngredients(
        get().character.alchemy,
        recipeId,
        normalizedQuantity,
      );
      if (!validation.ok) {
        const firstMissing = validation.missing[0];
        return {
          success: false,
          error: `Brakuje składników (${firstMissing.ingredientId}: ${firstMissing.available}/${firstMissing.required}).`,
        };
      }

      set((state) => {
        const ingredientStockById = {
          ...state.character.alchemy.ingredientStockById,
        };
        const brewedPotionStockByRecipeId = {
          ...state.character.alchemy.brewedPotionStockByRecipeId,
        };
        let items = [...state.character.equipment.items];
        for (const entry of recipe.ingredients) {
          const sourceRecipe = ALCHEMY_RECIPES_BY_ID[entry.ingredientId];
          if (sourceRecipe) {
            const previousPotion =
              brewedPotionStockByRecipeId[entry.ingredientId] ?? 0;
            const nextPotion = Math.max(
              0,
              previousPotion - entry.amount * normalizedQuantity,
            );
            if (nextPotion <= 0) {
              delete brewedPotionStockByRecipeId[entry.ingredientId];
            } else {
              brewedPotionStockByRecipeId[entry.ingredientId] = nextPotion;
            }
            items = syncInventoryQuantityForAlchemyItem(
              items,
              "potion",
              sourceRecipe.id,
              sourceRecipe.name,
              nextPotion,
              sourceRecipe.weight ?? 0.25,
            );
            continue;
          }

          const previousIngredient =
            ingredientStockById[entry.ingredientId] ?? 0;
          const nextIngredient = Math.max(
            0,
            previousIngredient - entry.amount * normalizedQuantity,
          );
          if (nextIngredient <= 0) {
            delete ingredientStockById[entry.ingredientId];
          } else {
            ingredientStockById[entry.ingredientId] = nextIngredient;
          }
          const ingredient = ALCHEMY_INGREDIENTS_BY_ID[entry.ingredientId];
          if (ingredient) {
            items = syncInventoryQuantityForAlchemyItem(
              items,
              "ingredient",
              ingredient.id,
              ingredient.name,
              nextIngredient,
              0.05,
            );
          }
        }

        brewedPotionStockByRecipeId[recipe.id] =
          (brewedPotionStockByRecipeId[recipe.id] ?? 0) + normalizedQuantity;
        items = syncInventoryQuantityForAlchemyItem(
          items,
          "potion",
          recipe.id,
          recipe.name,
          brewedPotionStockByRecipeId[recipe.id],
          recipe.weight ?? 0.25,
        );

        const nextCharacter = applyDerivedFields({
          ...state.character,
          alchemy: {
            ...state.character.alchemy,
            brewedPotionStockByRecipeId,
            ingredientStockById,
          },
          equipment: {
            ...state.character.equipment,
            items,
          },
        });
        debouncedSaveToStorage(nextCharacter);
        return { character: nextCharacter };
      });
      return { success: true };
    },

    setAlchemyQuestCompleted: (questId, completed) =>
      set((state) => {
        const quest = ALCHEMY_QUESTS_BY_ID[questId];
        if (!quest) return state;
        const alreadyCompleted =
          state.character.alchemy.completedQuestIds.includes(questId);
        if (completed === alreadyCompleted) return state;

        const sourceId = questId;
        let nextCharacter = { ...state.character };
        let completedQuestIds = [...nextCharacter.alchemy.completedQuestIds];
        let unlockedPerkIds = [...nextCharacter.alchemy.unlockedPerkIds];

        if (completed) {
          completedQuestIds = [...completedQuestIds, questId];
          if (
            quest.reward?.perkId &&
            !unlockedPerkIds.includes(quest.reward.perkId)
          ) {
            unlockedPerkIds = [...unlockedPerkIds, quest.reward.perkId];
          }
          const effects: UnifiedGrantEffects = quest.reward?.grantEffects ?? {};
          if (Object.keys(effects).length > 0) {
            nextCharacter = applyUnifiedGrantEffectsToCharacter(
              nextCharacter,
              effects,
              sourceId,
            );
            nextCharacter = {
              ...nextCharacter,
              grantLedger: applyGrantBundle(nextCharacter.grantLedger, {
                sourceId,
                effects,
              }),
            };
          }
        } else {
          completedQuestIds = completedQuestIds.filter((id) => id !== questId);
          if (quest.reward?.perkId) {
            unlockedPerkIds = unlockedPerkIds.filter(
              (perkId) => perkId !== quest.reward?.perkId,
            );
          }
          nextCharacter = rollbackCharacterGrantSource(nextCharacter, sourceId);
        }

        const derivedCharacter = applyDerivedFields({
          ...nextCharacter,
          alchemy: {
            ...nextCharacter.alchemy,
            completedQuestIds,
            unlockedPerkIds,
          },
        });

        debouncedSaveToStorage(derivedCharacter);
        return { character: derivedCharacter };
      }),

    addAlchemyHerbalismPrepSpent: (amount) =>
      set((state) => {
        const nextTotal =
          state.character.alchemy.herbalismPrepSpentTotal +
          Math.max(0, Math.floor(amount));
        const nextCharacter = applyDerivedFields({
          ...state.character,
          alchemy: {
            ...state.character.alchemy,
            herbalismPrepSpentTotal: nextTotal,
          },
        });
        debouncedSaveToStorage(nextCharacter);
        return { character: nextCharacter };
      }),

    setAlchemyHerbalismPrepSpentTotal: (amount) =>
      set((state) => {
        const nextCharacter = applyDerivedFields({
          ...state.character,
          alchemy: {
            ...state.character.alchemy,
            herbalismPrepSpentTotal: Math.max(0, Math.floor(amount)),
          },
        });
        debouncedSaveToStorage(nextCharacter);
        return { character: nextCharacter };
      }),

    updateAlchemyPreparationPoints: (points) =>
      set((state) => {
        const nextCharacter = applyDerivedFields({
          ...state.character,
          alchemy: {
            ...state.character.alchemy,
            alchemyPreparationPoints: Math.max(0, Math.floor(points || 0)),
          },
        });
        debouncedSaveToStorage(nextCharacter);
        return { character: nextCharacter };
      }),

    setAlchemyRecipeKnown: (recipeId, known) =>
      set((state) => {
        const recipe = ALCHEMY_RECIPES_BY_ID[recipeId];
        if (!recipe) return state;
        if (!known && recipe.puCost === 0) return state;
        const previous = state.character.alchemy.knownRecipeIds;
        const knownRecipeIds = withAlwaysKnownAlchemyRecipeIds(
          known
            ? previous.includes(recipeId)
              ? previous
              : [...previous, recipeId]
            : previous.filter((id) => id !== recipeId),
        );
        const nextCharacter = applyDerivedFields({
          ...state.character,
          alchemy: {
            ...state.character.alchemy,
            knownRecipeIds,
          },
        });
        debouncedSaveToStorage(nextCharacter);
        return { character: nextCharacter };
      }),

    // Abilities
    addAbility: (ability) =>
      set((state) => {
        const newCharacter = {
          ...state.character,
          abilities: {
            ...state.character.abilities,
            abilities: [...state.character.abilities.abilities, ability],
          },
        };
        debouncedSaveToStorage(newCharacter);
        return { character: newCharacter };
      }),

    updateAbility: (index, ability) =>
      set((state) => {
        const newAbilities = [...state.character.abilities.abilities];
        newAbilities[index] = ability;
        const newCharacter = {
          ...state.character,
          abilities: { ...state.character.abilities, abilities: newAbilities },
        };
        debouncedSaveToStorage(newCharacter);
        return { character: newCharacter };
      }),

    removeAbility: (index) =>
      set((state) => {
        const newCharacter = {
          ...state.character,
          abilities: {
            ...state.character.abilities,
            abilities: state.character.abilities.abilities.filter(
              (_: Ability, i: number) => i !== index,
            ),
          },
        };
        debouncedSaveToStorage(newCharacter);
        return { character: newCharacter };
      }),

    updateBumBonusFromEquipment: (value) =>
      set((state) => {
        const newCharacter = {
          ...state.character,
          abilities: {
            ...state.character.abilities,
            bumBonusFromEquipment: normalizeResourceValue(value),
          },
        };
        debouncedSaveToStorage(newCharacter);
        return { character: newCharacter };
      }),

    addPermanentBonus: (bonus) =>
      set((state) => {
        const newCharacter = {
          ...state.character,
          abilities: {
            ...state.character.abilities,
            permanentBonuses: [
              ...state.character.abilities.permanentBonuses,
              bonus,
            ],
          },
        };
        debouncedSaveToStorage(newCharacter);
        return { character: newCharacter };
      }),

    updatePermanentBonus: (index, bonus) =>
      set((state) => {
        const newBonuses = [...state.character.abilities.permanentBonuses];
        newBonuses[index] = bonus;
        const newCharacter = {
          ...state.character,
          abilities: {
            ...state.character.abilities,
            permanentBonuses: newBonuses,
          },
        };
        debouncedSaveToStorage(newCharacter);
        return { character: newCharacter };
      }),

    removePermanentBonus: (index) =>
      set((state) => {
        const newCharacter = {
          ...state.character,
          abilities: {
            ...state.character.abilities,
            permanentBonuses: state.character.abilities.permanentBonuses.filter(
              (_: PermanentBonus, i: number) => i !== index,
            ),
          },
        };
        debouncedSaveToStorage(newCharacter);
        return { character: newCharacter };
      }),

    // Data management
    setCharacterFromCreation: (character) => {
      const derivedCharacter = applyDerivedFields(character);
      const createdCharacter = {
        ...derivedCharacter,
        resources: {
          ...derivedCharacter.resources,
          health: {
            ...derivedCharacter.resources.health,
            current: derivedCharacter.resources.health.max,
          },
          energy: {
            ...derivedCharacter.resources.energy,
            current: derivedCharacter.resources.energy.max,
          },
          stamina: {
            ...derivedCharacter.resources.stamina,
            current: derivedCharacter.resources.stamina.max,
          },
          other: {
            ...derivedCharacter.resources.other,
            current: derivedCharacter.resources.other.max,
          },
        },
      };
      set({
        character: createdCharacter,
        saveVersionStatus: createVersionStatus(APP_VERSION, SAVE_VERSION),
      });
      saveToStorage(createdCharacter);
    },

    replaceCharacter: (character) => {
      const nextCharacter = normalizeAndReconcileCharacter(character);
      set({ character: nextCharacter });
      debouncedSaveToStorage(nextCharacter);
    },

    setPendingPathDecisions: (pending) =>
      set((state) => {
        const nextCharacter = applyDerivedFields({
          ...state.character,
          pendingPathDecisions: pending,
        });
        debouncedSaveToStorage(nextCharacter);
        return { character: nextCharacter };
      }),

    exportJSON: () => {
      const { character } = get();
      const payload = toPersistedCharacter(character);
      if (IS_DEV_MODE) {
        console.debug("[characterStore] Export payload", payload);
      }
      return JSON.stringify(payload, null, 2);
    },

    importJSON: (json) => {
      try {
        const envelope = JSON.parse(
          json,
        ) as Partial<PersistedCharacterEnvelope>;
        const loadedAppVersion =
          typeof envelope?.meta?.appVersion === "string"
            ? envelope.meta.appVersion
            : null;
        const loadedSaveVersion =
          typeof envelope?.meta?.saveVersion === "string"
            ? envelope.meta.saveVersion
            : null;
        const saveVersionStatus = createVersionStatus(
          loadedAppVersion,
          loadedSaveVersion,
        );
        if (
          saveVersionStatus.isMismatch ||
          !envelope ||
          typeof envelope !== "object" ||
          !envelope.character ||
          typeof envelope.character !== "object"
        ) {
          const foundVersion =
            loadedSaveVersion === null ? "brak" : String(loadedSaveVersion);
          return {
            success: false,
            error: `Niezgodna wersja zapisu (plik: ${foundVersion}, aplikacja: ${SAVE_VERSION}).`,
          };
        }
        const parsed = migrateLegacyCharacterRecord(envelope.character);

        if (!validateCharacter(parsed)) {
          return { success: false, error: "Invalid character data" };
        }

        const importedCharacter = normalizeAndReconcileCharacter(
          parsed as Character,
        );
        set({ character: importedCharacter, saveVersionStatus });
        saveToStorage(importedCharacter);
        saveToFirestore(importedCharacter);
        return { success: true };
      } catch (error) {
        return { success: false, error: String(error) };
      }
    },

    resetCharacter: () => {
      const defaultChar = normalizeAndReconcileCharacter(
        createDefaultCharacter(),
      );
      set({
        character: defaultChar,
        saveVersionStatus: createVersionStatus(APP_VERSION, SAVE_VERSION),
      });
      saveToStorage(defaultChar);
    },
  };
});
