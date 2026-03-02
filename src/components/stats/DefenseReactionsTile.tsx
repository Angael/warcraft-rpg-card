import { UiTile } from "@/components/UiTile";
import battleClasses from "@/components/tabs/BattleTab.module.css";
import { BattleMetricCell } from "@/components/tabs/battle/BattleMetricCell";
import { PanelHeader } from "@/components/ui/PanelHeader";
import {
  calculateCourage,
  calculateSkillChance,
  calculateSpeed,
} from "@/lib/calculations";
import { GAME_TOOLTIPS } from "@/lib/gameTooltips";
import {
  getSkillBonusForRank,
  getSkillRankByName,
  getSkillReferenceByName,
} from "@/lib/skillReferenceData";
import { useCharacterStore } from "@/store/characterStore";
import { Grid, Stack } from "@mantine/core";
import { Brain, Flame, Gauge, Heart, Shield, Sword, Wind } from "lucide-react";

export function DefenseReactionsTile() {
  const character = useCharacterStore((state) => state.character);
  const getCharacteristicTotal = useCharacterStore(
    (state) => state.getCharacteristicTotal,
  );
  const getTotalArmor = useCharacterStore((state) => state.getTotalArmor);

  const ws = getCharacteristicTotal("WS");
  const agy = getCharacteristicTotal("AGY");
  const sta = getCharacteristicTotal("STA");
  const spt = getCharacteristicTotal("SPT");

  const getBattleSkillBonus = (name: string): number => {
    const rank = getSkillRankByName(character.skills, name);
    const reference = getSkillReferenceByName(name);
    return reference ? getSkillBonusForRank(reference, rank) : 0;
  };

  const parry = calculateSkillChance(ws, true, getBattleSkillBonus("Parada"));
  const dodge = calculateSkillChance(agy, true, getBattleSkillBonus("Unik"));
  const concentration = calculateSkillChance(
    spt,
    true,
    getBattleSkillBonus("Koncentracja"),
  );
  const endurance = calculateSkillChance(
    sta,
    true,
    getBattleSkillBonus("Wytrzymałość"),
  );

  const courage = calculateCourage(character.experience.level, spt);
  const totalArmor = getTotalArmor();

  return (
    <UiTile collapsible={false}>
      <Stack gap="md">
        <PanelHeader icon={<Shield size={16} />} title="Obrona i Reakcje" />

        <Grid gutter="sm">
          <Grid.Col span={{ base: 12, sm: 6, md: 4 }}>
            <BattleMetricCell
              label="Pancerz"
              value={totalArmor.toFixed(1)}
              icon={<Shield size={16} />}
              tone="defense"
              surfaceClassName={battleClasses.combatSummaryItem}
              tooltip={GAME_TOOLTIPS.pancerz}
            />
          </Grid.Col>
          <Grid.Col span={{ base: 12, sm: 6, md: 4 }}>
            <BattleMetricCell
              label="Inicjatywa"
              value={calculateSpeed(agy).toFixed(1)}
              icon={<Gauge size={16} />}
              tone="defense"
              surfaceClassName={battleClasses.combatSummaryItem}
              tooltip={GAME_TOOLTIPS.szybkosc}
            />
          </Grid.Col>
          <Grid.Col span={{ base: 12, sm: 6, md: 4 }}>
            <BattleMetricCell
              label="Odwaga"
              value={courage.toFixed(1)}
              icon={<Flame size={16} />}
              tone="defense"
              surfaceClassName={battleClasses.combatSummaryItem}
              tooltip={GAME_TOOLTIPS.odwagaRownanie}
            />
          </Grid.Col>
        </Grid>

        <Grid gutter="sm">
          <Grid.Col span={{ base: 12, sm: 6 }}>
            <BattleMetricCell
              label="Parada"
              value={`${parry.toFixed(1)}%`}
              icon={<Sword size={16} />}
              tone="defense"
              surfaceClassName={battleClasses.chip}
              tooltip={GAME_TOOLTIPS.parada}
            />
          </Grid.Col>
          <Grid.Col span={{ base: 12, sm: 6 }}>
            <BattleMetricCell
              label="Unik"
              value={`${dodge.toFixed(1)}%`}
              icon={<Wind size={16} />}
              tone="defense"
              surfaceClassName={battleClasses.chip}
              tooltip={GAME_TOOLTIPS.unik}
            />
          </Grid.Col>
          <Grid.Col span={{ base: 12, sm: 6 }}>
            <BattleMetricCell
              label="Koncentracja"
              value={`${concentration.toFixed(1)}%`}
              icon={<Brain size={16} />}
              tone="defense"
              surfaceClassName={battleClasses.chip}
              tooltip={GAME_TOOLTIPS.koncentracja}
            />
          </Grid.Col>
          <Grid.Col span={{ base: 12, sm: 6 }}>
            <BattleMetricCell
              label="Wytrzymałość"
              value={`${endurance.toFixed(1)}%`}
              icon={<Heart size={16} />}
              tone="defense"
              surfaceClassName={battleClasses.chip}
              tooltip={GAME_TOOLTIPS.wytrzymalosc}
            />
          </Grid.Col>
        </Grid>
      </Stack>
    </UiTile>
  );
}
