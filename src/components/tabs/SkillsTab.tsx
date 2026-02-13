import { SkillPointsPanel } from "@/components/SkillPointsPanel";
import { SkillsTable } from "@/components/SkillsTable";
import { TalentsTable } from "@/components/TalentsTable";
import { Card, Stack, Text, Title } from "@mantine/core";

export function SkillsTab() {
  return (
    <Stack gap="lg" pt="md">
      <Card withBorder padding="md">
        <Title order={3} className="mb-4">
          Umiejętności
        </Title>
        <Text size="sm" c="dimmed" className="mb-4">
          Lista umiejętności jest stała. Edytujesz tylko rangę, a bonus i
          szansa wyliczają się automatycznie.
        </Text>
        <SkillsTable />
      </Card>

      <Card withBorder padding="md">
        <Title order={3} className="mb-4">
          Talenty
        </Title>
        <Text size="sm" c="dimmed" className="mb-4">
          Wybierz talenty na poziomach 5, 10, 15, 20 i 25. Talenty dają unikalne
          bonusy i zdolności.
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
