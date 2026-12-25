/**
 * The ridden mount of a character, and the bags its companions carry, ready to show.
 * `riddenMount` works for any character (DerivedStats in the party sheet too); the bags are the open character's.
 */
import { useFormulaValues } from "@/components/shared/FormulaText";
import { type Bag, companionBags } from "@/domain/companions/bags";
import {
  type CompanionView,
  companionView,
} from "@/domain/companions/companionStats";
import { useCharacterStore } from "@/store/characterStore";
import type { Character } from "@/types/character";
import type { Companion } from "@/types/companions";

export interface RiddenMount {
  companion: Companion;
  view: CompanionView;
}

export function riddenMount({
  companions,
  riddenCompanionId,
  companionBonuses,
}: Character): RiddenMount | null {
  const companion = companions.find(({ id }) => id === riddenCompanionId);
  return companion
    ? { companion, view: companionView(companion, companionBonuses) }
    : null;
}

export function useBags(): Bag[] {
  const companions = useCharacterStore((state) => state.character.companions);
  const bonuses = useCharacterStore(
    (state) => state.character.companionBonuses,
  );
  const gear = useCharacterStore((state) => state.character.gear);
  const values = useFormulaValues();
  return companionBags(companions, gear, values, bonuses);
}
