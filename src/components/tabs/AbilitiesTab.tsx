import { AbilitiesTable } from "@/components/AbilitiesTable";
import { MagicSkillsPanel } from "@/components/MagicSkillsPanel";
import { SkillPointsPanel } from "@/components/SkillPointsPanel";
import { Card, Stack, Text, Title } from "@mantine/core";

export function AbilitiesTab() {
  return (
    <Stack gap="lg">
      <Card withBorder padding="md">
        <MagicSkillsPanel />
      </Card>

      <Card withBorder padding="md">
        <Title order={3} className="mb-4">
          Zdolności
        </Title>
        <Text size="sm" c="dimmed" className="mb-4">
          Zarządzaj aktywnymi i pasywnymi zdolnościami postaci.
        </Text>
        <AbilitiesTable />
      </Card>
    </Stack>
  );
}
