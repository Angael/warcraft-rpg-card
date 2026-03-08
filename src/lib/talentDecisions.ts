/**
 * Why: own class talent decision lookup, application, and rollback rules.
 * Use in: talent UI and progression logic when levels unlock or replace talents.
 * Keep out: raw talent source data and modal-local component state.
 */
import {
  getClassTalentDecisionForTier,
  getClassTalentDefinitions,
} from "@/lib/classTalentData";
import { applyUnifiedGrantEffectsToCharacter } from "@/lib/grants/applyUnifiedEffects";
import { buildUnifiedEffectsFromOptionGrants } from "@/lib/grants/effectsBuilder";
import { applyGrantBundle, rollbackSource } from "@/lib/grants/engine";
import {
  maxSourceValue,
  rebuildAbilitiesFromOwnership,
  unlockedSchoolCirclesFromLedger,
  unlockedSchoolsFromLedger,
} from "@/lib/grants/rollbackUtils";
import type { Character } from "@/types/character";
import { CHARACTERISTICS, type Characteristic } from "@/types/enums";
import type { UnifiedGrantEffects } from "@/types/grants/unified";
import type {
  PendingTalentDecision,
  TalentDecisionOption,
  TalentDecisionRecord,
  TalentTier,
} from "@/types/talentProgression";

const TALENT_TIERS: readonly TalentTier[] = [5, 10, 15, 20, 25];

const isCharacteristic = (value: string): value is Characteristic =>
  CHARACTERISTICS.includes(value as Characteristic);

const buildDecisionId = (classId: string, tier: TalentTier) =>
  `${classId}::talent::${tier}`;
export const buildTalentDecisionId = buildDecisionId;

const hasDecisionInHistory = (
  history: TalentDecisionRecord[],
  decisionId: string,
): boolean => history.some((entry) => entry.decisionId === decisionId);

const hasPendingDecision = (
  pending: PendingTalentDecision[],
  decisionId: string,
): boolean => pending.some((entry) => entry.decisionId === decisionId);

const applyResolvedGrants = (
  character: Character,
  decisionId: string,
  option: TalentDecisionOption,
): {
  character: Character;
  effects: UnifiedGrantEffects;
} => {
  const grants = option.grants;
  if (!grants) {
    return { character, effects: {} };
  }
  const effects = buildUnifiedEffectsFromOptionGrants(character, grants);

  return {
    character: applyUnifiedGrantEffectsToCharacter(
      character,
      effects,
      decisionId,
    ),
    effects,
  };
};

export const getTalentDecisionForTier = (classId: string, tier: TalentTier) =>
  getClassTalentDecisionForTier(classId, tier);

export const buildPendingTalentDecisions = (
  character: Character,
  fromLevelExclusive: number,
  toLevelInclusive: number,
): PendingTalentDecision[] => {
  if (fromLevelExclusive >= toLevelInclusive) return [];
  const definitions = getClassTalentDefinitions(character.classId);
  if (definitions.length === 0) return [];

  const pending: PendingTalentDecision[] = [];
  for (const tier of TALENT_TIERS) {
    if (tier <= fromLevelExclusive || tier > toLevelInclusive) continue;
    const decisionDef = getTalentDecisionForTier(character.classId, tier);
    if (!decisionDef) continue;
    const decisionId = buildDecisionId(character.classId, tier);
    if (hasDecisionInHistory(character.talentDecisionHistory, decisionId))
      continue;
    if (hasPendingDecision(character.pendingTalentDecisions, decisionId))
      continue;
    pending.push({
      decisionId,
      classId: character.classId,
      tier,
      chooseCount: 1,
      options: decisionDef.options,
    });
  }

  return pending;
};

export const getMissingTalentDecisionsUpToLevel = (
  character: Character,
): PendingTalentDecision[] =>
  buildPendingTalentDecisions(
    { ...character, pendingTalentDecisions: [] },
    0,
    character.experience.level,
  );

export const applyTalentDecisionSelection = (
  character: Character,
  decision: PendingTalentDecision,
  selectedOptionId: string,
): Character => {
  const selectedOption = decision.options.find(
    (option) => option.optionId === selectedOptionId,
  );
  if (!selectedOption) return character;

  const { character: after, effects } = applyResolvedGrants(
    character,
    decision.decisionId,
    selectedOption,
  );

  const record: TalentDecisionRecord = {
    decisionId: decision.decisionId,
    classId: decision.classId,
    tier: decision.tier,
    selectedOption: {
      optionId: selectedOption.optionId,
    },
    notes: selectedOption.manualOnly ? [selectedOption.title] : [],
  };
  const grantLedger = applyGrantBundle(after.grantLedger, {
    sourceId: decision.decisionId,
    effects,
  });

  return {
    ...after,
    grantLedger,
    talentDecisionHistory: [...after.talentDecisionHistory, record],
    pendingTalentDecisions: after.pendingTalentDecisions.filter(
      (entry) => entry.decisionId !== decision.decisionId,
    ),
  };
};

export const rollbackTalentDecisionRecord = (
  character: Character,
  record: TalentDecisionRecord,
): Character => {
  let next = { ...character };
  const previousLedger = next.grantLedger;
  const rolledBackLedger = rollbackSource(previousLedger, record.decisionId);
  const characteristics = { ...next.characteristics };
  const resources = { ...next.resources };
  const skills = { ...next.skills };
  const skillChanceBonusesByKey = { ...next.skillChanceBonusesByKey };
  const talentPointBonuses = { ...next.talentPointBonuses };

  for (const [key, sourceMap] of Object.entries(previousLedger.statBonuses)) {
    const characteristic = key as Characteristic;
    if (!isCharacteristic(characteristic)) continue;
    const sourceAmount = sourceMap?.[record.decisionId] ?? 0;
    if (!sourceAmount) continue;
    characteristics[characteristic] = {
      ...characteristics[characteristic],
      bonus: characteristics[characteristic].bonus - sourceAmount,
    };
  }

  const healthSourceBonus =
    previousLedger.resourceMaxBonuses.health?.[record.decisionId] ?? 0;
  const energySourceBonus =
    previousLedger.resourceMaxBonuses.energy?.[record.decisionId] ?? 0;
  const staminaSourceBonus =
    previousLedger.resourceMaxBonuses.stamina?.[record.decisionId] ?? 0;
  const prepResourceSourceBonus =
    previousLedger.resourceMaxBonuses.preparationPoints?.[record.decisionId] ??
    0;

  if (healthSourceBonus) resources.maxHealthBonus -= healthSourceBonus;
  if (energySourceBonus) resources.maxEnergyBonus -= energySourceBonus;
  if (staminaSourceBonus) resources.maxStaminaBonus -= staminaSourceBonus;

  const freeBasicPuSourceBonus =
    previousLedger.pointsBonuses.freeBasicPu?.[record.decisionId] ?? 0;
  const triumfSourceBonus =
    previousLedger.pointsBonuses.triumfBaseline?.[record.decisionId] ?? 0;
  const prepPointsSourceBonus =
    previousLedger.pointsBonuses.preparationPoints?.[record.decisionId] ?? 0;

  if (prepPointsSourceBonus || prepResourceSourceBonus) {
    resources.preparationPoints = Math.max(
      0,
      resources.preparationPoints -
        prepPointsSourceBonus -
        prepResourceSourceBonus,
    );
  }
  if (freeBasicPuSourceBonus) {
    talentPointBonuses.freeBasicPu -= freeBasicPuSourceBonus;
  }
  if (triumfSourceBonus) {
    talentPointBonuses.triumfBaseline -= triumfSourceBonus;
  }

  for (const [skillKey, sourceMap] of Object.entries(
    previousLedger.skillRankGrantsByKey,
  )) {
    if (!(record.decisionId in (sourceMap ?? {}))) continue;
    const oldMaxRank = maxSourceValue(sourceMap);
    const nextMaxRank = maxSourceValue(
      rolledBackLedger.skillRankGrantsByKey[skillKey],
    );
    const currentRank = skills[skillKey]?.rank ?? 0;
    if (currentRank !== oldMaxRank) continue;

    const previousRank =
      previousLedger.skillPreviousRanksBySource[record.decisionId]?.[skillKey];
    if (typeof previousRank === "number") {
      if (previousRank <= 0) {
        delete skills[skillKey];
        continue;
      }
      skills[skillKey] = { rank: previousRank };
      continue;
    }

    if (nextMaxRank <= 0) {
      delete skills[skillKey];
      continue;
    }
    skills[skillKey] = { rank: nextMaxRank };
  }

  for (const [skillKey, sourceMap] of Object.entries(
    previousLedger.skillChanceBonusesByKey,
  )) {
    const sourceAmount = sourceMap?.[record.decisionId] ?? 0;
    if (!sourceAmount) continue;
    const current = skillChanceBonusesByKey[skillKey] ?? 0;
    const nextValue = current - sourceAmount;
    if (nextValue === 0) delete skillChanceBonusesByKey[skillKey];
    else skillChanceBonusesByKey[skillKey] = nextValue;
  }

  const abilities = {
    ...next.abilities,
    abilities: rebuildAbilitiesFromOwnership(
      [...next.abilities.abilities],
      rolledBackLedger.abilityOwnershipById,
    ),
    unlockedClassAbilitySchools: unlockedSchoolsFromLedger(rolledBackLedger),
    unlockedClassAbilityCircles:
      unlockedSchoolCirclesFromLedger(rolledBackLedger),
  };

  next = {
    ...next,
    characteristics,
    resources,
    skills,
    skillChanceBonusesByKey,
    talentPointBonuses,
    combatStats: {
      ...next.combatStats,
      armorBonusFromTalents:
        next.combatStats.armorBonusFromTalents -
        (previousLedger.armorBonuses[record.decisionId] ?? 0),
    },
    abilities,
    grantLedger: rolledBackLedger,
    talentDecisionHistory: next.talentDecisionHistory.filter(
      (entry) => entry.decisionId !== record.decisionId,
    ),
  };

  return next;
};

export const replaceTalentDecisionRecord = (
  character: Character,
  decision: PendingTalentDecision,
  existingRecord: TalentDecisionRecord,
  selectedOptionId: string,
): Character => {
  const rolledBack = rollbackTalentDecisionRecord(character, existingRecord);
  return applyTalentDecisionSelection(rolledBack, decision, selectedOptionId);
};

export const pruneTalentDecisionsAboveLevel = (
  character: Character,
  maxLevel: number,
): Character => {
  const toRollback = character.talentDecisionHistory
    .filter((entry) => entry.tier > maxLevel)
    .sort((a, b) => b.tier - a.tier);

  let next = { ...character };
  for (const record of toRollback) {
    next = rollbackTalentDecisionRecord(next, record);
  }

  return {
    ...next,
    pendingTalentDecisions: next.pendingTalentDecisions.filter(
      (entry) => entry.tier <= maxLevel,
    ),
  };
};
