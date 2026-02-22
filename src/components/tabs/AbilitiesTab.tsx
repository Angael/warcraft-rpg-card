import { AbilitiesTable } from "@/components/AbilitiesTable";
import { MagicSkillsPanel } from "@/components/MagicSkillsPanel";
import { SkillPointsPanel } from "@/components/SkillPointsPanel";
import { UiTile } from "@/components/UiTile";
import { Stack } from "@mantine/core";

export function AbilitiesTab() {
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
      >
        <AbilitiesTable />
      </UiTile>
    </Stack>
  );
}
