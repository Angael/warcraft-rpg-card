import { UiTile } from "@/components/UiTile";
import battleClasses from "@/components/tabs/BattleTab.module.css";
import { BattleMetricCell } from "@/components/tabs/battle/BattleMetricCell";
import { Stack } from "@/components/ui/primitives";
import { GAME_TOOLTIPS } from "@/lib/gameTooltips";
import { useCharacterStore } from "@/store/characterStore";
import { Grid } from "@mantine/core";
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
        <Grid gutter="sm">
          <Grid.Col span={{ base: 12, sm: 6, md: 4 }}>
            <BattleMetricCell
              label="Ruch"
              value={`${character.combatStats.movement.toFixed(1)} j`}
              icon={<Move size={16} />}
              tone="movement"
              surfaceClassName={battleClasses.laneCell}
              tooltip={GAME_TOOLTIPS.ruch}
            />
          </Grid.Col>
          <Grid.Col span={{ base: 12, sm: 6, md: 4 }}>
            <BattleMetricCell
              label="Szarża"
              value={`${character.combatStats.charge.toFixed(1)} j`}
              icon={<ArrowRight size={16} />}
              tone="movement"
              surfaceClassName={battleClasses.laneCell}
              tooltip={GAME_TOOLTIPS.szarza}
            />
          </Grid.Col>
          <Grid.Col span={{ base: 12, sm: 6, md: 4 }}>
            <BattleMetricCell
              label="Bieg"
              value={`${character.combatStats.run.toFixed(1)} j`}
              icon={<Activity size={16} />}
              tone="movement"
              surfaceClassName={battleClasses.laneCell}
              tooltip={GAME_TOOLTIPS.bieg}
            />
          </Grid.Col>
        </Grid>
      </Stack>
    </UiTile>
  );
}
