/**
 * Why: own class talent decision lookup, application, and rollback rules.
 * Use in: talent UI and progression logic when levels unlock or replace talents.
 * Keep out: raw talent source data and modal-local component state.
 */
import { refreshIfV2 } from "@/domain/save/saveV2";
import {
  getClassTalentDecisionForTier,
  getClassTalentDefinitions,
} from "@/lib/classTalentData";
import { applyUnifiedGrantEffectsToCharacter } from "@/lib/grants/applyUnifiedEffects";
import { buildUnifiedEffectsFromOptionGrants } from "@/lib/grants/effectsBuilder";
import { applyGrantBundle, rollbackSource } from "@/lib/grants/engine";
import type { Character } from "@/types/character";
import type { UnifiedGrantEffects } from "@/types/grants/unified";
import type {
  PendingTalentDecision,
  TalentDecisionOption,
  TalentDecisionRecord,
  TalentTier,
} from "@/types/talentProgression";

const TALENT_TIERS: readonly TalentTier[] = [5, 10, 15, 20, 25];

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

const applyTalentDecisionSelectionRaw = (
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

const rollbackTalentDecisionRecordRaw = (
  character: Character,
  record: TalentDecisionRecord,
): Character => {
  let next = { ...character };
  const previousLedger = next.grantLedger;
  const rolledBackLedger = rollbackSource(previousLedger, record.decisionId);
  // Derived values follow the history from derive(); only the one-off
  // current Punkty Przygotowania are taken back.
  const resources = { ...next.resources };
  const prepBonus =
    (previousLedger.resourceMaxBonuses.preparationPoints?.[record.decisionId] ??
      0) +
    (previousLedger.pointsBonuses.preparationPoints?.[record.decisionId] ?? 0);
  if (prepBonus) {
    resources.preparationPoints = Math.max(
      0,
      resources.preparationPoints - prepBonus,
    );
  }

  next = {
    ...next,
    resources,
    grantLedger: rolledBackLedger,
    talentDecisionHistory: next.talentDecisionHistory.filter(
      (entry) => entry.decisionId !== record.decisionId,
    ),
  };

  return next;
};

const replaceTalentDecisionRecordRaw = (
  character: Character,
  decision: PendingTalentDecision,
  existingRecord: TalentDecisionRecord,
  selectedOptionId: string,
): Character => {
  const rolledBack = rollbackTalentDecisionRecord(character, existingRecord);
  return applyTalentDecisionSelection(rolledBack, decision, selectedOptionId);
};

const pruneTalentDecisionsAboveLevelRaw = (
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

// #35: every decision change refreshes the derived caches of a v2 character
// (a v1 character on the v1 load path is left to the migrator).
export const applyTalentDecisionSelection = (
  ...args: Parameters<typeof applyTalentDecisionSelectionRaw>
): Character => refreshIfV2(applyTalentDecisionSelectionRaw(...args));
export const rollbackTalentDecisionRecord = (
  ...args: Parameters<typeof rollbackTalentDecisionRecordRaw>
): Character => refreshIfV2(rollbackTalentDecisionRecordRaw(...args));
export const replaceTalentDecisionRecord = (
  ...args: Parameters<typeof replaceTalentDecisionRecordRaw>
): Character => refreshIfV2(replaceTalentDecisionRecordRaw(...args));
export const pruneTalentDecisionsAboveLevel = (
  ...args: Parameters<typeof pruneTalentDecisionsAboveLevelRaw>
): Character => refreshIfV2(pruneTalentDecisionsAboveLevelRaw(...args));
