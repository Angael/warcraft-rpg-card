import { Grid, NumberInput, Text, Badge, Stack } from '@mantine/core';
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
      <Grid align="flex-end">
        <Grid.Col span={3}>
          <NumberInput
            label="Łączne PU"
            value={totalPU}
            disabled
            description="5 + 2 na awans"
          />
        </Grid.Col>
        <Grid.Col span={3}>
          <NumberInput
            label="Zużyte PU"
            min={0}
            max={totalPU}
            value={spentPU}
            onChange={(value) => onUpdateSpentPU(Number(value) || 0)}
          />
        </Grid.Col>
        <Grid.Col span={3}>
          <div>
            <Text size="sm" fw={500} className="mb-1">Dostępne PU</Text>
            <Badge
              size="xl"
              variant="filled"
              color={availablePU > 0 ? 'green' : 'gray'}
              style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '1.125rem', padding: '0.5rem 0.75rem', width: '100%', display: 'flex', justifyContent: 'center' }}
            >
              {availablePU}
            </Badge>
          </div>
        </Grid.Col>
      </Grid>

      <Grid align="flex-end">
        <Grid.Col span={3}>
          <NumberInput
            label="Łączne PU podstawowe"
            value={totalBasicPU}
            disabled
            description="1 na awans, tylko podst."
          />
        </Grid.Col>
        <Grid.Col span={3}>
          <NumberInput
            label="Zużyte PU podstawowe"
            min={0}
            max={totalBasicPU}
            value={spentBasicPU}
            onChange={(value) => onUpdateSpentBasicPU(Number(value) || 0)}
          />
        </Grid.Col>
        <Grid.Col span={3}>
          <div>
            <Text size="sm" fw={500} className="mb-1">Dostępne PU podst.</Text>
            <Badge
              size="xl"
              variant="filled"
              color={availableBasicPU > 0 ? 'green' : 'gray'}
              style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '1.125rem', padding: '0.5rem 0.75rem', width: '100%', display: 'flex', justifyContent: 'center' }}
            >
              {availableBasicPU}
            </Badge>
          </div>
        </Grid.Col>
      </Grid>
    </Stack>
  );
});
