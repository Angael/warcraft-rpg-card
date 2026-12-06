import { calculateCourage } from "@/lib/calculations";
import { GAME_TOOLTIPS } from "@/lib/gameTooltips";
import { useCharacterStore } from "@/store/characterStore";
import { SimpleGrid, Stack, Stat, UiTile } from "@/ui";
import { Brain, Flame, Heart, Shield, Sword, Wind, Zap } from "lucide-react";

export function DefenseReactionsTile() {
  const character = useCharacterStore((state) => state.character);
  const getCharacteristicTotal = useCharacterStore(
    (state) => state.getCharacteristicTotal,
  );
  const getTotalArmor = useCharacterStore((state) => state.getTotalArmor);
  const getSpeed = useCharacterStore((state) => state.getSpeed);
  const getSkillChance = useCharacterStore((state) => state.getSkillChance);

  const spt = getCharacteristicTotal("SPT");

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
            value={Math.floor(getSpeed())}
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
            value={`${Math.floor(getSkillChance("skill:parada"))}%`}
            icon={<Sword size={16} />}
            tone="warning"
            hint={GAME_TOOLTIPS["skill:parada"]}
          />
          <Stat
            label="Unik"
            value={`${Math.floor(getSkillChance("skill:unik"))}%`}
            icon={<Wind size={16} />}
            tone="warning"
            hint={GAME_TOOLTIPS["skill:unik"]}
          />
          <Stat
            label="Koncentracja"
            value={`${Math.floor(getSkillChance("skill:koncentracja"))}%`}
            icon={<Brain size={16} />}
            tone="warning"
            hint={GAME_TOOLTIPS["skill:koncentracja"]}
          />
          <Stat
            label="Wytrzymałość"
            value={`${Math.floor(getSkillChance("skill:wytrzymalosc"))}%`}
            icon={<Heart size={16} />}
            tone="warning"
            hint={GAME_TOOLTIPS["skill:wytrzymalosc"]}
          />
        </SimpleGrid>
      </Stack>
    </UiTile>
  );
}
