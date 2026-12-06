import { calculateShotRange, calculateThrowRange } from "@/lib/calculations";
import { GAME_TOOLTIPS } from "@/lib/gameTooltips";
import { getSkillRankByKey } from "@/lib/skillReferenceData";
import { useCharacterStore } from "@/store/characterStore";
import { useDerivedCharacter } from "@/store/useDerivedCharacter";
import { SimpleGrid, Stack, Stat, UiTile } from "@/ui";
import { Crosshair, Hand, Target } from "lucide-react";

export function RangeStatsTile() {
  const getCharacteristicTotal = useCharacterStore(
    (state) => state.getCharacteristicTotal,
  );

  const per = getCharacteristicTotal("PER");
  const str = getCharacteristicTotal("STR");
  const athleticsRank = getSkillRankByKey(
    useDerivedCharacter().skillRanks,
    "skill:atletyka",
  );

  return (
    <UiTile
      title="Zasięg"
      titleIcon={<Crosshair size={18} />}
      collapsible={false}
    >
      <Stack gap="md">
        <SimpleGrid minColWidth={190} spacing="sm">
          <Stat
            label="Strzał"
            value={`${calculateShotRange(per).toFixed(1)} j`}
            icon={<Target size={16} />}
            tone="info"
            hint={GAME_TOOLTIPS.zasiegStrzalu}
          />
          <Stat
            label="Rzut"
            value={`${calculateThrowRange(str, athleticsRank).toFixed(1)} j`}
            icon={<Hand size={16} />}
            tone="info"
            hint={GAME_TOOLTIPS.zasiegRzutu}
          />
        </SimpleGrid>
      </Stack>
    </UiTile>
  );
}
