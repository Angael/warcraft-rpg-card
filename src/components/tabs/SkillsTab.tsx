import { SkillPointsPanel } from "@/components/SkillPointsPanel";
import { SkillsTable } from "@/components/SkillsTable";
import { TalentsTable } from "@/components/TalentsTable";
import { getMaxRankForLevel } from "@/lib/skillReferenceData";
import { useCharacterStore } from "@/store/characterStore";
import {
  Badge,
  Card,
  Group,
  Paper,
  Stack,
  Switch,
  Text,
  Title,
} from "@mantine/core";
import { useState } from "react";

export function SkillsTab() {
  const [showBattleUnlearned, setShowBattleUnlearned] = useState(false);
  const [showBasicUnlearned, setShowBasicUnlearned] = useState(false);
  const level = useCharacterStore((state) => state.character.experience.level);

  const battleMax = getMaxRankForLevel("battle", level);
  const basicMax = getMaxRankForLevel("basic", level);
  const advancedMax = getMaxRankForLevel("advanced", level);

  return (
    <Stack gap="lg">
      <Paper withBorder p="md" radius="md">
        <Group justify="space-between" mb="sm">
          <Group gap="xs">
            <Title order={3}>Umiejętności bitewne</Title>
            <Badge variant="light" color="gray" size="sm">
              maks. ranga: {battleMax}
            </Badge>
          </Group>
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
          <Group gap="xs">
            <Title order={3}>Umiejętności podstawowe</Title>
            <Badge variant="light" color="gray" size="sm">
              maks. ranga: {basicMax}
            </Badge>
          </Group>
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
        <Group gap="xs" mb="sm">
          <Title order={3}>Umiejętności zaawansowane</Title>
          <Badge variant="light" color="gray" size="sm">
            maks. ranga: {advancedMax}
          </Badge>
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

      <Card withBorder padding="sm">
        <SkillPointsPanel />
      </Card>
    </Stack>
  );
}
