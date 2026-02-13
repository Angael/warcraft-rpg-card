import { Card, NumberInput, Grid, Group, Text, Badge } from '@mantine/core';
import { memo } from 'react';
import type { CharacteristicValue } from '@/types/schemas';
import type { Characteristic } from '@/types/enums';

interface CharacteristicCardProps {
  charKey: Characteristic;
  name: string;
  value: CharacteristicValue;
  total: number;
  onUpdate: (char: Characteristic, updates: Partial<CharacteristicValue>) => void;
}

export const CharacteristicCard = memo(function CharacteristicCard({
  charKey,
  name,
  value,
  total,
  onUpdate,
}: CharacteristicCardProps) {
  return (
    <Card withBorder padding="md" className="bg-gray-50">
      <Group justify="space-between" align="flex-start" wrap="nowrap">
        <div className="min-w-[140px]">
          <Text fw={600}>{name}</Text>
          <Text size="sm" c="dimmed">{charKey}</Text>
        </div>
        <Grid gutter="xs" className="flex-1">
          <Grid.Col span={2}>
            <NumberInput
              label="Baza"
              size="xs"
              value={value.base}
              onChange={(val) => onUpdate(charKey, { base: Number(val) || 0 })}
            />
          </Grid.Col>
          <Grid.Col span={2}>
            <NumberInput
              label="Bonus"
              size="xs"
              value={value.bonus}
              onChange={(val) => onUpdate(charKey, { bonus: Number(val) || 0 })}
            />
          </Grid.Col>
          <Grid.Col span={2}>
            <NumberInput
              label="Rozwój"
              size="xs"
              value={value.development}
              onChange={(val) => onUpdate(charKey, { development: Number(val) || 0 })}
            />
          </Grid.Col>
          <Grid.Col span={2}>
            <NumberInput
              label="Ekwip."
              size="xs"
              value={value.equipment}
              onChange={(val) => onUpdate(charKey, { equipment: Number(val) || 0 })}
            />
          </Grid.Col>
          <Grid.Col span={2}>
            <NumberInput
              label="Tymcz."
              size="xs"
              value={value.temporary}
              onChange={(val) => onUpdate(charKey, { temporary: Number(val) || 0 })}
            />
          </Grid.Col>
          <Grid.Col span={2}>
            <div>
              <Text size="xs" c="dimmed" className="mb-1">Suma</Text>
              <Badge
                size="xl"
                variant="filled"
                color="blue"
                style={{
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: '1.125rem',
                  padding: '0.5rem 0.75rem',
                  width: '100%',
                  display: 'flex',
                  justifyContent: 'center'
                }}
              >
                {total}
              </Badge>
            </div>
          </Grid.Col>
        </Grid>
      </Group>
    </Card>
  );
});
