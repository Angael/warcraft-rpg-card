import { UiTile } from "@/components/UiTile";
import battleClasses from "@/components/tabs/BattleTab.module.css";
import { BattleMetricCell } from "@/components/tabs/battle/BattleMetricCell";
import { PanelHeader } from "@/components/ui/PanelHeader";
import { calculateShotRange, calculateThrowRange } from "@/lib/calculations";
import { GAME_TOOLTIPS } from "@/lib/gameTooltips";
import { useCharacterStore } from "@/store/characterStore";
import { Grid, Stack } from "@mantine/core";
import { Crosshair, Hand, Target } from "lucide-react";

export function RangeStatsTile() {
  const getCharacteristicTotal = useCharacterStore(
    (state) => state.getCharacteristicTotal,
  );

  const per = getCharacteristicTotal("PER");
  const str = getCharacteristicTotal("STR");

  return (
    <UiTile collapsible={false}>
      <Stack gap="md">
        <PanelHeader icon={<Crosshair size={16} />} title="Zasięg" />
        <Grid gutter="sm">
          <Grid.Col span={{ base: 12, sm: 6 }}>
            <BattleMetricCell
              label="Strzał"
              value={`${calculateShotRange(per).toFixed(1)} j`}
              icon={<Target size={16} />}
              tone="range"
              surfaceClassName={battleClasses.laneCell}
              tooltip={GAME_TOOLTIPS.zasiegStrzalu}
            />
          </Grid.Col>
          <Grid.Col span={{ base: 12, sm: 6 }}>
            <BattleMetricCell
              label="Rzut"
              value={`${calculateThrowRange(str).toFixed(1)} j`}
              icon={<Hand size={16} />}
              tone="range"
              surfaceClassName={battleClasses.laneCell}
              tooltip={GAME_TOOLTIPS.zasiegRzutu}
            />
          </Grid.Col>
        </Grid>
      </Stack>
    </UiTile>
  );
}
