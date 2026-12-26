/**
 * Mounts and summoned creatures that are not hidden, in the battle view: Życie, reactions, attack and
 * getting on or off, each a card of its own in the column. Nothing is shown when there is nobody. Adding and editing
 * live in CompanionBoard.
 */
import { useCharacterStore } from "@/store/characterStore";
import { CompanionCard } from "./CompanionCard";

export function BattleCompanions() {
  const companions = useCharacterStore((state) => state.character.companions);
  return companions
    .filter(({ active }) => active)
    .map((companion) => (
      <CompanionCard key={companion.id} companion={companion} battle />
    ));
}
