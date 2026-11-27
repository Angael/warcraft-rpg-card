import { SkillPointsPanel } from "@/components/SkillPointsPanel";
import { UiTile } from "@/components/UiTile";
import { HerbalismHelperPanel } from "@/components/alchemy/HerbalismHelperPanel";
import { TileValuePill } from "@/components/ui/TileValuePill";
import { Stack } from "@/components/ui/primitives";
import { calculateComputedPUSpending } from "@/lib/puSpending";
import { useCharacterStore } from "@/store/characterStore";
import { Button } from "@mantine/core";
import { FlaskConical } from "lucide-react";
import { useMemo, useState } from "react";

export function AlchemyTab() {
  const [skillPointsDetailsOpen, setSkillPointsDetailsOpen] = useState(false);
  const character = useCharacterStore((state) => state.character);
  const alchemyPuUsed = useMemo(
    () => calculateComputedPUSpending(character).breakdown.alchemyRecipes,
    [character],
  );

  return (
    <Stack gap="lg">
      <UiTile
        title="Punkty umiejętności"
        titleIcon={<FlaskConical size={18} />}
        collapsible={false}
        rightSection={
          <Button
            variant="light"
            size="xs"
            onClick={() => setSkillPointsDetailsOpen((open) => !open)}
          >
            {skillPointsDetailsOpen ? "Ukryj szczegóły" : "Pokaż szczegóły"}
          </Button>
        }
      >
        <SkillPointsPanel
          show="pu"
          detailsOpen={skillPointsDetailsOpen}
          onToggleDetails={() => setSkillPointsDetailsOpen((open) => !open)}
          showDetailsToggle={false}
        />
      </UiTile>

      <UiTile
        title="Alchemia"
        titleIcon={<FlaskConical size={18} />}
        description="Składniki, receptury, warzenie oraz zadania Księgi Tajemnic Alchemicznych."
        defaultExpanded
        collapsible={false}
        rightSection={
          <TileValuePill label="Wykorzystane PU" value={alchemyPuUsed} />
        }
      >
        <HerbalismHelperPanel />
      </UiTile>
    </Stack>
  );
}
