import {
  AbilityHoverCard,
  statLabel,
} from "@/components/tabs/classTab/OptionEffects";
import { Stack, Text } from "@/components/ui/primitives";
import type { SkillGrant } from "@/data/starting/classStartingData";
import { getSkillNameByKey } from "@/lib/skillReferenceData";
import { Card } from "@mantine/core";

export interface AbilityPreview {
  id?: string;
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

  const effects: string[] = [];

  for (const [stat, amount] of Object.entries(stats)) {
    effects.push(statLabel(stat, amount ?? 0));
  }
  for (const skill of skills) {
    effects.push(`${getSkillNameByKey(skill.skillKey)} (${skill.rank})`);
  }

  return (
    <Card withBorder p="sm">
      <Stack gap={6}>
        <Text size="sm" fw={600}>
          {label}
        </Text>
        <Stack gap={2}>
          <Text size="xs" fw={600}>
            Efekty:
          </Text>
          {effects.map((effect) => (
            <Text key={`${label}-effect-${effect}`} size="xs" c="dimmed">
              • {effect}
            </Text>
          ))}
          {abilities.map((ability) => (
            <AbilityHoverCard
              key={`${label}-ability-${ability.id ?? ability.name}`}
              ability={{
                id: ability.id ?? "",
                name: ability.name,
                isPassive: ability.isPassive,
              }}
            />
          ))}
        </Stack>
      </Stack>
    </Card>
  );
};
