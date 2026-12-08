/**
 * Why: show the brewing tools and the general and restricted PU spent on recipes.
 * Use in: the character sheet's alchemy tab.
 */
import { HerbalismHelperPanel } from "@/components/alchemy/HerbalismHelperPanel";
import { calculateAlchemyRecipePuSpending } from "@/lib/alchemy/freeRecipes";
import { useCharacterStore } from "@/store/characterStore";
import { FactStrip, Readout, UiTile } from "@/ui";
import { FlaskConical } from "lucide-react";
import { useMemo } from "react";

export function AlchemyTab() {
  const character = useCharacterStore((state) => state.character);
  const { totalSpentPU, restrictedPU } = useMemo(
    () => calculateAlchemyRecipePuSpending(character),
    [character],
  );

  return (
    <UiTile
      title="Alchemia"
      titleIcon={<FlaskConical size={18} />}
      collapsible={false}
      rightSection={
        <FactStrip>
          {restrictedPU.total > 0 ? (
            <Readout
              label="PU alchemii"
              value={restrictedPU.spent}
              max={restrictedPU.total}
              tone="magic"
            />
          ) : null}
          <Readout label="Wykorzystane PU" value={totalSpentPU} />
        </FactStrip>
      }
    >
      <HerbalismHelperPanel />
    </UiTile>
  );
}
