import { AbilitiesTable } from "@/components/AbilitiesTable";
import { MagicSkillsPanel } from "@/components/MagicSkillsPanel";
import { SkillPointsPanel } from "@/components/SkillPointsPanel";
import { UiTile } from "@/components/UiTile";
import { resolveAbility } from "@/lib/abilityCatalog";
import { useCharacterStore } from "@/store/characterStore";
import { Badge, Stack } from "@mantine/core";
import { useMemo } from "react";

export function AbilitiesTab() {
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

  return (
    <Stack gap="lg">
      <UiTile title="Punkty umiejętności" collapsible={false}>
        <SkillPointsPanel
          show="pu"
          title="Rozliczenie PU dla zdolności i rozwoju"
        />
      </UiTile>

      <UiTile>
        <MagicSkillsPanel />
      </UiTile>

      <UiTile
        title="Zdolności"
        description="Zarządzaj aktywnymi i pasywnymi zdolnościami postaci."
        rightSection={
          <Badge variant="outline" size="lg">
            Wykorzystane PU: {totalPuUsed}
          </Badge>
        }
      >
        <AbilitiesTable />
      </UiTile>
    </Stack>
  );
}
