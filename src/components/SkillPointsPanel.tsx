import { calculateTotalBasicPU, calculateTotalPU } from "@/lib/calculations";
import { useCharacterStore } from "@/store/characterStore";
import {
  Badge,
  Card,
  Divider,
  Grid,
  Group,
  NumberInput,
  Stack,
  Text,
} from "@mantine/core";
import { memo } from "react";

type PointBlockProps = {
  title: string;
  description: string;
  total: number;
  spent: number;
  spentLabel: string;
  onSpentChange: (value: number) => void;
};

function PointBlock({
  title,
  description,
  total,
  spent,
  spentLabel,
  onSpentChange,
}: PointBlockProps) {
  const remaining = total - spent;
  const overspent = remaining < 0;

  return (
    <Card withBorder radius="md" padding="md" className="bg-gray-50">
      <Stack gap="sm">
        <Group justify="space-between" align="flex-start">
          <div>
            <Text fw={700}>{title}</Text>
            <Text size="xs" c="dimmed">
              {description}
            </Text>
          </div>
          <Badge
            size="lg"
            variant={overspent ? "filled" : "light"}
            color={overspent ? "red" : remaining > 0 ? "green" : "gray"}
            style={{ fontFamily: "JetBrains Mono, monospace" }}
          >
            Pozostało: {remaining}
          </Badge>
        </Group>

        <Grid align="flex-end">
          <Grid.Col span={{ base: 12, sm: 8 }}>
            <NumberInput
              label={spentLabel}
              min={0}
              value={spent}
              onChange={(value) => onSpentChange(Number(value) || 0)}
              w={150}
            />
          </Grid.Col>
          <Grid.Col span={{ base: 12, sm: 4 }}>
            <Text size="xs" c="dimmed">
              Łącznie
            </Text>
            <Text fw={700} style={{ fontFamily: "JetBrains Mono, monospace" }}>
              {total}
            </Text>
          </Grid.Col>
        </Grid>

        {overspent && (
          <Text size="xs" c="red" fw={600}>
            Przekroczono pulę o {Math.abs(remaining)} pkt.
          </Text>
        )}
      </Stack>
    </Card>
  );
}

export const SkillPointsPanel = memo(function SkillPointsPanel() {
  const level = useCharacterStore((state) => state.character.experience.level);
  const spentPU = useCharacterStore(
    (state) => state.character.experience.spentPU,
  );
  const spentBasicPU = useCharacterStore(
    (state) => state.character.experience.spentBasicPU,
  );
  const updateExperience = useCharacterStore((state) => state.updateExperience);

  const totalPU = calculateTotalPU(level);
  const totalBasicPU = calculateTotalBasicPU(level);
  const totalRemaining = totalPU - spentPU + (totalBasicPU - spentBasicPU);

  return (
    <Stack gap="md">
      <Group justify="space-between" align="center">
        <div>
          <Text fw={700}>Zarządzanie punktami</Text>
          <Text size="xs" c="dimmed">
            Poziom postaci: {level}
          </Text>
        </div>
        <Badge
          size="lg"
          variant={totalRemaining < 0 ? "filled" : "light"}
          color={
            totalRemaining < 0 ? "red" : totalRemaining > 0 ? "green" : "gray"
          }
          style={{ fontFamily: "JetBrains Mono, monospace" }}
        >
          Suma pozostałych: {totalRemaining}
        </Badge>
      </Group>

      <Divider />

      <PointBlock
        title="PU"
        description="Pula ogólna (5 + 2 na każdy awans, +2 bonus na 10 poziomie)"
        total={totalPU}
        spent={spentPU}
        spentLabel="Zużyte PU"
        onSpentChange={(value) => updateExperience({ spentPU: value })}
      />

      <PointBlock
        title="PU Podstawowe"
        description="Pula podstawowa (1 na awans, tylko umiejętności podstawowe)"
        total={totalBasicPU}
        spent={spentBasicPU}
        spentLabel="Zużyte PU podstawowe"
        onSpentChange={(value) => updateExperience({ spentBasicPU: value })}
      />
    </Stack>
  );
});
