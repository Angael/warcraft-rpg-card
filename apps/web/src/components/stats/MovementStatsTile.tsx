import { GAME_TOOLTIPS } from "@/lib/gameTooltips";
import { useCharacterStore } from "@/store/characterStore";
import { SimpleGrid, Stack, Stat, UiTile } from "@/ui";
import { Activity, ArrowRight, Footprints, Move } from "lucide-react";

export function MovementStatsTile() {
  const character = useCharacterStore((state) => state.character);

  return (
    <UiTile
      title="Ruch"
      titleIcon={<Footprints size={18} />}
      collapsible={false}
    >
      <Stack gap="md">
        <SimpleGrid minColWidth={190} spacing="sm">
          <Stat
            label="Ruch"
            value={`${character.combatStats.movement.toFixed(1)} j`}
            icon={<Move size={16} />}
            tone="success"
            hint={GAME_TOOLTIPS.ruch}
          />
          <Stat
            label="Szarża"
            value={`${character.combatStats.charge.toFixed(1)} j`}
            icon={<ArrowRight size={16} />}
            tone="success"
            hint={GAME_TOOLTIPS.szarza}
          />
          <Stat
            label="Bieg"
            value={`${character.combatStats.run.toFixed(1)} j`}
            icon={<Activity size={16} />}
            tone="success"
            hint={GAME_TOOLTIPS.bieg}
          />
        </SimpleGrid>
      </Stack>
    </UiTile>
  );
}
