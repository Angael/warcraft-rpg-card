import { ALCHEMY_QUESTS_BY_ID } from "@/data/alchemy";
import { applyDerivedFields } from "@/domain/character/persistence";
import {
  applyUnifiedGrantBundleToCharacter,
  rollbackUnifiedGrantSourceFromCharacter,
} from "@/lib/grants/applyUnifiedEffects";
import type { Character } from "@/types/character";
import type { UnifiedGrantEffects } from "@/types/grants/unified";
import { produce } from "immer";

export const rollbackCharacterGrantSource = (
  character: Character,
  sourceId: string,
): Character => rollbackUnifiedGrantSourceFromCharacter(character, sourceId);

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
      nextCharacter = applyUnifiedGrantBundleToCharacter(nextCharacter, {
        sourceId: questId,
        effects,
      });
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
