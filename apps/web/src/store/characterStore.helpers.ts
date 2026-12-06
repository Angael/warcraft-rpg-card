/** Records alchemy quest completion and perk flags for the character store. */
import { ALCHEMY_QUESTS_BY_ID } from "@/data/alchemy";
import type { Character } from "@/types/character";
import { produce } from "immer";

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

  const rewardPerkId = quest.reward?.perkId;
  return produce(character, (draft) => {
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
};
