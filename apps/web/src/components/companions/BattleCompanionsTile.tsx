/**
 * Mounts and summoned creatures that are with the character, in the battle view: Życie, reactions, attack and
 * getting on or off. Nothing is shown when nobody is along. Adding and editing live in CompanionsTab.
 */
import { useCharacterStore } from "@/store/characterStore";
import { Stack, UiTile } from "@/ui";
import { PawPrint } from "lucide-react";
import { CompanionCard } from "./CompanionCard";

export function BattleCompanionsTile() {
  const companions = useCharacterStore((state) => state.character.companions);
  const along = companions.filter(({ active }) => active);
  if (!along.length) return null;
  return (
    <UiTile title="Towarzysze" titleIcon={<PawPrint size={18} />}>
      <Stack gap="sm">
        {along.map((companion) => (
          <CompanionCard key={companion.id} companion={companion} battle />
        ))}
      </Stack>
    </UiTile>
  );
}
