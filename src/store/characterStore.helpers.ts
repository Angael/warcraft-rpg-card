import { ALCHEMY_QUESTS_BY_ID } from "@/data/alchemy";
import { applyDerivedFields } from "@/domain/character/persistence";
import { applyUnifiedGrantEffectsToCharacter } from "@/lib/grants/applyUnifiedEffects";
import { applyGrantBundle, rollbackSource } from "@/lib/grants/engine";
import type { Character } from "@/types/character";
import type { Characteristic } from "@/types/enums";
import type { UnifiedGrantEffects } from "@/types/grants/unified";
import { produce } from "immer";

export const rollbackCharacterGrantSource = (
  character: Character,
  sourceId: string,
): Character => {
  const previousLedger = character.grantLedger;
  const rolledBackLedger = rollbackSource(previousLedger, sourceId);
  return produce(character, (draft) => {
    draft.grantLedger = rolledBackLedger;

    for (const [key, sourceMap] of Object.entries(previousLedger.statBonuses)) {
      const sourceAmount = sourceMap?.[sourceId] ?? 0;
      if (!sourceAmount) continue;

      const currentCharacteristic =
        draft.characteristics[key as Characteristic];
      if (!currentCharacteristic) continue;
      currentCharacteristic.bonus -= sourceAmount;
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

    if (healthSourceBonus) draft.resources.maxHealthBonus -= healthSourceBonus;
    if (energySourceBonus) draft.resources.maxEnergyBonus -= energySourceBonus;
    if (staminaSourceBonus) {
      draft.resources.maxStaminaBonus -= staminaSourceBonus;
    }
    if (prepSourceBonus) {
      draft.resources.preparationPoints = Math.max(
        0,
        draft.resources.preparationPoints - prepSourceBonus,
      );
    }
    if (destinySourceBonus) {
      draft.resources.destinyPoints = Math.max(
        0,
        draft.resources.destinyPoints - destinySourceBonus,
      );
    }

    const armorSourceBonus = previousLedger.armorBonuses[sourceId] ?? 0;
    if (armorSourceBonus) {
      draft.combatStats.armorBonusFromTalents -= armorSourceBonus;
    }

    const triumfBonus =
      previousLedger.pointsBonuses.triumfBaseline?.[sourceId] ?? 0;
    const freeBasicPuBonus =
      previousLedger.pointsBonuses.freeBasicPu?.[sourceId] ?? 0;
    const pointsPrepBonus =
      previousLedger.pointsBonuses.preparationPoints?.[sourceId] ?? 0;

    if (triumfBonus) {
      draft.talentPointBonuses.triumfBaseline -= triumfBonus;
    }
    if (freeBasicPuBonus) {
      draft.talentPointBonuses.freeBasicPu -= freeBasicPuBonus;
    }
    if (pointsPrepBonus) {
      draft.resources.preparationPoints = Math.max(
        0,
        draft.resources.preparationPoints - pointsPrepBonus,
      );
    }

    for (const [skillKey, sourceMap] of Object.entries(
      previousLedger.skillChanceBonusesByKey,
    )) {
      const sourceAmount = sourceMap?.[sourceId] ?? 0;
      if (!sourceAmount) continue;

      const nextValue =
        (draft.skillChanceBonusesByKey[skillKey] ?? 0) - sourceAmount;
      if (!nextValue) {
        delete draft.skillChanceBonusesByKey[skillKey];
        continue;
      }
      draft.skillChanceBonusesByKey[skillKey] = nextValue;
    }
  });
};

export const toggleAlchemyQuestCompletion = (
  character: Character,
  questId: string,
  completed: boolean,
): Character => {
  const quest = ALCHEMY_QUESTS_BY_ID[questId];
  if (!quest) return character;

  const alreadyCompleted =
    character.alchemy.completedQuestIds.includes(questId);
  if (completed === alreadyCompleted) return character;

  let nextCharacter = character;

  if (completed) {
    const effects: UnifiedGrantEffects = quest.reward?.grantEffects ?? {};
    if (Object.keys(effects).length > 0) {
      nextCharacter = applyUnifiedGrantEffectsToCharacter(
        nextCharacter,
        effects,
        questId,
      );
      nextCharacter = {
        ...nextCharacter,
        grantLedger: applyGrantBundle(nextCharacter.grantLedger, {
          sourceId: questId,
          effects,
        }),
      };
    }
  } else {
    nextCharacter = rollbackCharacterGrantSource(nextCharacter, questId);
  }

  const rewardPerkId = quest.reward?.perkId;
  const nextWithQuestFlags = produce(nextCharacter, (draft) => {
    if (completed) {
      draft.alchemy.completedQuestIds.push(questId);
      if (
        rewardPerkId &&
        !draft.alchemy.unlockedPerkIds.includes(rewardPerkId)
      ) {
        draft.alchemy.unlockedPerkIds.push(rewardPerkId);
      }
      return;
    }

    draft.alchemy.completedQuestIds = draft.alchemy.completedQuestIds.filter(
      (id) => id !== questId,
    );
    if (rewardPerkId) {
      draft.alchemy.unlockedPerkIds = draft.alchemy.unlockedPerkIds.filter(
        (perkId) => perkId !== rewardPerkId,
      );
    }
  });

  return applyDerivedFields(nextWithQuestFlags);
};
