import { SkillPointsPanel } from "@/components/SkillPointsPanel";
import { SkillsTable } from "@/components/SkillsTable";
import { TalentsTable } from "@/components/TalentsTable";
import { Card, Stack, Text, Title } from "@mantine/core";

export function SkillsTab() {
  return (
    <Stack gap="lg">
      <Card withBorder padding="md">
        <Title order={3} className="mb-4">
          Umiejętności
        </Title>
        <Text size="sm" c="dimmed" className="mb-4">
          Lista umiejętności jest stała. Edytujesz rangę i efekt, a bonusy oraz
          szanse są liczone automatycznie według tabel.
        </Text>
        <SkillsTable />
      </Card>

      <Card withBorder padding="md">
        <Title order={3} className="mb-4">
          Talenty
        </Title>
        <Text size="sm" c="dimmed" className="mb-4">
          Proste sloty talentów dostępne co 5 poziomów.
        </Text>
        <TalentsTable />
      </Card>

      <Card withBorder padding="md">
        <Title order={3} className="mb-4">
          Punkty Umiejętności
        </Title>
        <SkillPointsPanel />
      </Card>
    </Stack>
  );
}
