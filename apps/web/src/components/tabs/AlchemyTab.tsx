/**
 * Why: show the brewing tools and the general and restricted PU spent on recipes.
 * Use in: the character sheet's alchemy tab.
 */
import { HerbalismHelperPanel } from "@/components/alchemy/HerbalismHelperPanel";
import { calculateAlchemyRecipePuSpending } from "@/lib/alchemy/freeRecipes";
import { useCharacterStore } from "@/store/characterStore";
import { Chip, Group, Stack, UiTile } from "@/ui";
import { FlaskConical } from "lucide-react";
import { useMemo } from "react";

export function AlchemyTab() {
  const character = useCharacterStore((state) => state.character);
  const { totalSpentPU, restrictedPU } = useMemo(
    () => calculateAlchemyRecipePuSpending(character),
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
            {totalSpentPU}
          </Chip>
        }
      >
        <Stack gap="md">
          {restrictedPU.total > 0 ? (
            <Group>
              <Chip size="lg" label="PU alchemii">
                {restrictedPU.spent}/{restrictedPU.total}
              </Chip>
            </Group>
          ) : null}
          <HerbalismHelperPanel />
        </Stack>
      </UiTile>
    </Stack>
  );
}
