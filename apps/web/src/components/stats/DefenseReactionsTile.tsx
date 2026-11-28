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
import { SimpleGrid, Stack, Stat, UiTile } from "@/ui";
import { Brain, Flame, Heart, Shield, Sword, Wind, Zap } from "lucide-react";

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
    <UiTile
      title="Obrona i Reakcje"
      titleIcon={<Shield size={18} />}
      collapsible={false}
    >
      <Stack gap="md">
        <SimpleGrid minColWidth={190} spacing="sm">
          <Stat
            label="Pancerz"
            value={totalArmor}
            icon={<Shield size={16} />}
            tone="warning"
            hint={GAME_TOOLTIPS.pancerz}
          />
          <Stat
            label="Szybkość"
            value={Math.floor(calculateSpeed(agy))}
            icon={<Zap size={16} />}
            tone="warning"
            hint={GAME_TOOLTIPS.szybkosc}
          />
          <Stat
            label="Odwaga"
            value={Math.floor(courage)}
            icon={<Flame size={16} />}
            tone="warning"
            hint={GAME_TOOLTIPS.odwagaRownanie}
          />
        </SimpleGrid>

        <SimpleGrid minColWidth={190} spacing="sm">
          <Stat
            label="Parada"
            value={`${Math.floor(parry)}%`}
            icon={<Sword size={16} />}
            tone="warning"
            hint={GAME_TOOLTIPS.parada}
          />
          <Stat
            label="Unik"
            value={`${Math.floor(dodge)}%`}
            icon={<Wind size={16} />}
            tone="warning"
            hint={GAME_TOOLTIPS.unik}
          />
          <Stat
            label="Koncentracja"
            value={`${Math.floor(concentration)}%`}
            icon={<Brain size={16} />}
            tone="warning"
            hint={GAME_TOOLTIPS.koncentracja}
          />
          <Stat
            label="Wytrzymałość"
            value={`${Math.floor(endurance)}%`}
            icon={<Heart size={16} />}
            tone="warning"
            hint={GAME_TOOLTIPS.wytrzymalosc}
          />
        </SimpleGrid>
      </Stack>
    </UiTile>
  );
}
