import { AbilitiesTable } from "@/components/AbilitiesTable";
import { MagicSkillsPanel } from "@/components/MagicSkillsPanel";
import { SkillPointsPanel } from "@/components/SkillPointsPanel";
import { UiTile } from "@/components/UiTile";
import { HerbalismHelperPanel } from "@/components/alchemy/HerbalismHelperPanel";
import { TileValuePill } from "@/components/ui/TileValuePill";
import { resolveAbility } from "@/lib/abilityCatalog";
import { useCharacterStore } from "@/store/characterStore";
import { Button, Stack } from "@mantine/core";
import { BookOpenCheck, Sparkles } from "lucide-react";
import { useMemo, useState } from "react";

export function AbilitiesTab() {
  const [skillPointsDetailsOpen, setSkillPointsDetailsOpen] = useState(false);
  const abilities = useCharacterStore(
    (state) => state.character.abilities.abilities,
  );

  const totalPuUsed = useMemo(
    () =>
      abilities.reduce(
        (sum, ability) => sum + Math.max(0, resolveAbility(ability).puCost),
        0,
      ),
    [abilities],
  );
  const hasHerbalism = useMemo(
    () =>
      abilities.some(
        (ability) =>
          resolveAbility(ability).abilityId ===
          "school:prawa_mikstur:herbalizm",
      ),
    [abilities],
  );

  return (
    <Stack gap="lg">
      <UiTile
        title="Punkty umiejętności"
        titleIcon={<BookOpenCheck size={18} />}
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

      <MagicSkillsPanel />

      <UiTile
        title="Zdolności"
        titleIcon={<Sparkles size={18} />}
        description="Zarządzaj aktywnymi i pasywnymi zdolnościami postaci."
        rightSection={
          <TileValuePill label="Wykorzystane PU" value={totalPuUsed} />
        }
      >
        <AbilitiesTable />
      </UiTile>

      {hasHerbalism ? (
        <UiTile
          title="Alchemia"
          titleIcon={<Sparkles size={18} />}
          description="Składniki, receptury i zadania Księgi Mikstur."
          defaultExpanded
        >
          <HerbalismHelperPanel />
        </UiTile>
      ) : null}
    </Stack>
  );
}
