import {
  AbilityHoverCard,
  statLabel,
} from "@/components/tabs/classTab/OptionEffects";
import type { SkillGrant } from "@/data/starting/classStartingData";
import { getSkillNameByKey } from "@/lib/skillReferenceData";
import { Card, Stack, Text } from "@/ui";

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
    <Card surface="inset" padding="sm">
      <Stack gap={6}>
        <Text size="sm" weight="semibold">
          {label}
        </Text>
        <Stack gap={2}>
          <Text size="xs" weight="semibold">
            Efekty:
          </Text>
          {effects.map((effect) => (
            <Text key={`${label}-effect-${effect}`} size="xs" color="muted">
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
