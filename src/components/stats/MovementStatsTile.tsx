import { UiTile } from "@/components/UiTile";
import battleClasses from "@/components/tabs/BattleTab.module.css";
import { BattleMetricCell } from "@/components/tabs/battle/BattleMetricCell";
import { PanelHeader } from "@/components/ui/PanelHeader";
import { calculateSpeed } from "@/lib/calculations";
import { GAME_TOOLTIPS } from "@/lib/gameTooltips";
import { useCharacterStore } from "@/store/characterStore";
import { Grid, Stack } from "@mantine/core";
import { Activity, ArrowRight, Footprints, Move, Zap } from "lucide-react";

export function MovementStatsTile() {
  const character = useCharacterStore((state) => state.character);
  const getCharacteristicTotal = useCharacterStore(
    (state) => state.getCharacteristicTotal,
  );

  const agy = getCharacteristicTotal("AGY");

  return (
    <UiTile collapsible={false}>
      <Stack gap="md">
        <PanelHeader icon={<Footprints size={16} />} title="Ruch" />
        <Grid gutter="sm">
          <Grid.Col span={{ base: 12, sm: 6, md: 3 }}>
            <BattleMetricCell
              label="Ruch"
              value={`${character.combatStats.movement.toFixed(1)} j`}
              icon={<Move size={16} />}
              tone="movement"
              surfaceClassName={battleClasses.laneCell}
              tooltip={GAME_TOOLTIPS.ruch}
            />
          </Grid.Col>
          <Grid.Col span={{ base: 12, sm: 6, md: 3 }}>
            <BattleMetricCell
              label="Szarża"
              value={`${character.combatStats.charge.toFixed(1)} j`}
              icon={<ArrowRight size={16} />}
              tone="movement"
              surfaceClassName={battleClasses.laneCell}
              tooltip={GAME_TOOLTIPS.szarza}
            />
          </Grid.Col>
          <Grid.Col span={{ base: 12, sm: 6, md: 3 }}>
            <BattleMetricCell
              label="Bieg"
              value={`${character.combatStats.run.toFixed(1)} j`}
              icon={<Activity size={16} />}
              tone="movement"
              surfaceClassName={battleClasses.laneCell}
              tooltip={GAME_TOOLTIPS.bieg}
            />
          </Grid.Col>
          <Grid.Col span={{ base: 12, sm: 6, md: 3 }}>
            <BattleMetricCell
              label="Szybkość"
              value={calculateSpeed(agy).toFixed(1)}
              icon={<Zap size={16} />}
              tone="movement"
              surfaceClassName={battleClasses.laneCell}
              tooltip={GAME_TOOLTIPS.szybkosc}
            />
          </Grid.Col>
        </Grid>
      </Stack>
    </UiTile>
  );
}
