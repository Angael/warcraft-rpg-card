import { AbilitiesTable } from "@/components/AbilitiesTable";
import { MagicSkillsPanel } from "@/components/MagicSkillsPanel";
import { UiTile } from "@/components/UiTile";
import { Stack } from "@mantine/core";

export function AbilitiesTab() {
  return (
    <Stack gap="lg">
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
