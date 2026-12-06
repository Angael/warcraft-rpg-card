/**
 * Why: one reset flow for "Nowa postać": drops the local character, tracks it, then runs a follow-up
 * (usually navigating to the wizard). Resetting flips `isCreated`, which sends the user to the wizard.
 * Use in: CharacterRoster (which owns the confirm dialog and its wording).
 * Keep out: wizard logic, UI.
 */
import { analytics } from "@/analytics";
import { useCharacterStore } from "@/store/characterStore";

export function useResetCharacter(onAfterReset?: () => void) {
  const resetCharacter = useCharacterStore((state) => state.resetCharacter);
  return () => {
    resetCharacter();
    analytics.track("character_reset");
    onAfterReset?.();
  };
}
