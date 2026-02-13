import { Grid, NumberInput, Text, Badge, Stack, Group } from '@mantine/core';
import { memo } from 'react';
import { calculateTotalPU, calculateTotalBasicPU } from '@/lib/calculations';

interface SkillPointsPanelProps {
  level: number;
  spentPU: number;
  spentBasicPU: number;
  onUpdateSpentPU: (value: number) => void;
  onUpdateSpentBasicPU: (value: number) => void;
}

export const SkillPointsPanel = memo(function SkillPointsPanel({
  level,
  spentPU,
  spentBasicPU,
  onUpdateSpentPU,
  onUpdateSpentBasicPU,
}: SkillPointsPanelProps) {
  const totalPU = calculateTotalPU(level);
  const totalBasicPU = calculateTotalBasicPU(level);
  const availablePU = totalPU - spentPU;
  const availableBasicPU = totalBasicPU - spentBasicPU;

  return (
    <Stack gap="md">
      <Group justify="space-between" className="mb-1">
        <Text size="sm" fw={600}>PU</Text>
        <Text size="xs" c="dimmed">Łącznie {totalPU} (5 + 2 na awans)</Text>
      </Group>
      <Grid align="flex-end">
        <Grid.Col span={4}>
          <NumberInput
            label="Zużyte PU"
            min={0}
            value={spentPU}
            onChange={(value) => onUpdateSpentPU(Number(value) || 0)}
          />
        </Grid.Col>
        <Grid.Col span={4}>
          <div>
            <Text size="sm" fw={500} className="mb-1">Dostępne</Text>
            <Badge
              size="xl"
              variant="filled"
              color={availablePU > 0 ? 'green' : 'gray'}
              style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '1.125rem', padding: '0.5rem 0.75rem', width: '100%', display: 'flex', justifyContent: 'center' }}
            >
              {availablePU} / {totalPU}
            </Badge>
          </div>
        </Grid.Col>
      </Grid>

      <Group justify="space-between" className="mb-1">
        <Text size="sm" fw={600}>PU Podstawowe</Text>
        <Text size="xs" c="dimmed">Łącznie {totalBasicPU} (1 na awans, tylko podst.)</Text>
      </Group>
      <Grid align="flex-end">
        <Grid.Col span={4}>
          <NumberInput
            label="Zużyte PU podstawowe"
            min={0}
            value={spentBasicPU}
            onChange={(value) => onUpdateSpentBasicPU(Number(value) || 0)}
          />
        </Grid.Col>
        <Grid.Col span={4}>
          <div>
            <Text size="sm" fw={500} className="mb-1">Dostępne</Text>
            <Badge
              size="xl"
              variant="filled"
              color={availableBasicPU > 0 ? 'green' : 'gray'}
              style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '1.125rem', padding: '0.5rem 0.75rem', width: '100%', display: 'flex', justifyContent: 'center' }}
            >
              {availableBasicPU} / {totalBasicPU}
            </Badge>
          </div>
        </Grid.Col>
      </Grid>
    </Stack>
  );
});
