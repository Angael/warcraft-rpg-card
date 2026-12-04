import { ALCHEMY_QUESTS_BY_ID } from "@/data/alchemy";
import { applyDerivedFields } from "@/domain/character/persistence";
import { applyUnifiedGrantEffectsToCharacter } from "@/lib/grants/applyUnifiedEffects";
import { applyGrantBundle, rollbackSource } from "@/lib/grants/engine";
import type { Character } from "@/types/character";
import type { UnifiedGrantEffects } from "@/types/grants/unified";
import { produce } from "immer";

/**
 * Takes a grant source out of the in-session ledger and takes back its
 * one-off current points. Derived values (bonuses, maxima, ranks) follow the
 * choices through derive() and are never written here.
 */
export const rollbackCharacterGrantSource = (
  character: Character,
  sourceId: string,
): Character => {
  const previousLedger = character.grantLedger;
  const rolledBackLedger = rollbackSource(previousLedger, sourceId);
  return produce(character, (draft) => {
    draft.grantLedger = rolledBackLedger;
    const prepBonus =
      (previousLedger.resourceMaxBonuses.preparationPoints?.[sourceId] ?? 0) +
      (previousLedger.pointsBonuses.preparationPoints?.[sourceId] ?? 0);
    const destinyBonus =
      previousLedger.resourceMaxBonuses.destinyPoints?.[sourceId] ?? 0;
    if (prepBonus) {
      draft.resources.preparationPoints = Math.max(
        0,
        draft.resources.preparationPoints - prepBonus,
      );
    }
    if (destinyBonus) {
      draft.resources.destinyPoints = Math.max(
        0,
        draft.resources.destinyPoints - destinyBonus,
      );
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
