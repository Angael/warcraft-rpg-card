/**
 * Companions of the open character, ready to show: the ones along and the ridden one.
 * Used by the companions tab, the battle tab and tiles whose numbers change on a mount.
 */
import {
  type CompanionView,
  companionView,
} from "@/domain/companions/companionStats";
import type { DerivedRiding } from "@/domain/engine/riding";
import { useCharacterStore } from "@/store/characterStore";
import { useDerivedCharacter } from "@/store/useDerivedCharacter";
import type { Companion } from "@/types/companions";
import { useMemo } from "react";

export interface RiddenMount {
  companion: Companion;
  view: CompanionView;
  riding: DerivedRiding;
}

export function useRiddenMount(): RiddenMount | null {
  const { companions, riddenCompanionId } = useCharacterStore(
    (state) => state.character,
  );
  const { riding } = useDerivedCharacter();
  return useMemo(() => {
    const companion = companions.find(({ id }) => id === riddenCompanionId);
    return companion
      ? { companion, view: companionView(companion), riding }
      : null;
  }, [companions, riddenCompanionId, riding]);
}
