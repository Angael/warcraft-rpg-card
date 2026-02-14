import { SkillPointsPanel } from "@/components/SkillPointsPanel";
import { SkillsTable } from "@/components/SkillsTable";
import { TalentsTable } from "@/components/TalentsTable";
import { GAME_TOOLTIPS } from "@/lib/gameTooltips";
import {
  Card,
  Group,
  Paper,
  Stack,
  Switch,
  Text,
  Title,
  Tooltip,
} from "@mantine/core";
import { useState } from "react";

export function SkillsTab() {
  const [showBattleUnlearned, setShowBattleUnlearned] = useState(false);
  const [showBasicUnlearned, setShowBasicUnlearned] = useState(false);

  return (
    <Stack gap="lg">
      <Paper withBorder p="md" radius="md">
        <Group justify="space-between" mb="sm">
          <Title order={3}>Umiejętności bitewne</Title>
          <Switch
            label="Zobacz wszystkie efekty"
            checked={showBattleUnlearned}
            onChange={(event) =>
              setShowBattleUnlearned(event.currentTarget.checked)
            }
          />
        </Group>
        <SkillsTable
          categories={["battle"]}
          showSectionTitles={false}
          showUnlearnedEffects={showBattleUnlearned}
        />
      </Paper>

      <Paper withBorder p="md" radius="md">
        <Group justify="space-between" mb="sm">
          <Title order={3}>Umiejętności podstawowe</Title>
          <Switch
            label="Zobacz wszystkie efekty"
            checked={showBasicUnlearned}
            onChange={(event) =>
              setShowBasicUnlearned(event.currentTarget.checked)
            }
          />
        </Group>
        <SkillsTable
          categories={["basic"]}
          showSectionTitles={false}
          showUnlearnedEffects={showBasicUnlearned}
        />
      </Paper>

      <Paper withBorder p="md" radius="md">
        <Group justify="space-between" mb="sm">
          <Title order={3}>Umiejętności zaawansowane</Title>
          <Tooltip label={GAME_TOOLTIPS.um} multiline maw={460} withArrow>
            <Text size="sm" fw={600} style={{ cursor: "help" }}>
              UM
            </Text>
          </Tooltip>
        </Group>
        <SkillsTable categories={["advanced"]} showSectionTitles={false} />
      </Paper>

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
