import { HerbalismHelperPanel } from "@/components/alchemy/HerbalismHelperPanel";
import { calculateComputedPUSpending } from "@/lib/puSpending";
import { useCharacterStore } from "@/store/characterStore";
import { Chip, Stack, UiTile } from "@/ui";
import { FlaskConical } from "lucide-react";
import { useMemo } from "react";

export function AlchemyTab() {
  const character = useCharacterStore((state) => state.character);
  const alchemyPuUsed = useMemo(
    () => calculateComputedPUSpending(character).breakdown.alchemyRecipes,
    [character],
  );

  return (
    <Stack gap="lg">
      <UiTile
        title="Alchemia"
        titleIcon={<FlaskConical size={18} />}
        description="Składniki, receptury, warzenie oraz zadania Księgi Tajemnic Alchemicznych."
        defaultExpanded
        collapsible={false}
        rightSection={
          <Chip size="lg" label="Wykorzystane PU">
            {alchemyPuUsed}
          </Chip>
        }
      >
        <HerbalismHelperPanel />
      </UiTile>
    </Stack>
  );
}
