import { AbilitiesTable } from "@/components/AbilitiesTable";
import { Card, Text, Title } from "@mantine/core";

export function AbilitiesTab() {
  return (
    <Card withBorder padding="md" pt="md">
      <Title order={3} className="mb-4">
        Zdolności i bonusy
      </Title>
      <Text size="sm" c="dimmed" className="mb-4">
        Zarządzaj zdolnościami specjalnymi, zaklęciami i stałymi bonusami
        postaci.
      </Text>
      <AbilitiesTable />
    </Card>
  );
}
