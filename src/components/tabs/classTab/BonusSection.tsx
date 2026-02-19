import { statLabel } from "@/components/tabs/classTab/OptionEffects";
import type { SkillGrant } from "@/data/starting/classStartingData";
import { Badge, Card, Group, Stack, Text } from "@mantine/core";

export interface AbilityPreview {
  name: string;
  isPassive: boolean;
}

export const BonusSection = ({
  label,
  stats,
  skills,
  abilities,
}: {
  label: string;
  stats: Partial<Record<string, number>>;
  skills: SkillGrant[];
  abilities: AbilityPreview[];
}) => {
  const hasContent =
    Object.keys(stats).length > 0 || skills.length > 0 || abilities.length > 0;
  if (!hasContent) return null;

  return (
    <Card withBorder p="sm">
      <Stack gap={6}>
        <Text size="sm" fw={600}>
          {label}
        </Text>
        {Object.keys(stats).length > 0 ? (
          <Group gap={6}>
            {Object.entries(stats).map(([stat, amount]) => (
              <Badge
                key={`${label}-stat-${stat}`}
                color={(amount ?? 0) >= 0 ? "blue" : "red"}
                variant="light"
                size="sm"
              >
                {statLabel(stat, amount ?? 0)}
              </Badge>
            ))}
          </Group>
        ) : null}
        {skills.length > 0 ? (
          <Group gap={6}>
            {skills.map((skill) => (
              <Badge
                key={`${label}-skill-${skill.name}-${skill.rank}`}
                color="teal"
                variant="light"
                size="sm"
              >
                {skill.name} ({skill.rank})
              </Badge>
            ))}
          </Group>
        ) : null}
        {abilities.length > 0 ? (
          <Group gap={6}>
            {abilities.map((ability) => (
              <Badge
                key={`${label}-ability-${ability.name}`}
                color="grape"
                variant="light"
                size="sm"
              >
                {ability.name} ({ability.isPassive ? "pasywna" : "aktywna"})
              </Badge>
            ))}
          </Group>
        ) : null}
      </Stack>
    </Card>
  );
};
