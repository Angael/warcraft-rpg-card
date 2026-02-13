import { Grid } from '@mantine/core';
import { memo, useCallback } from 'react';
import { ResourceCard } from '@/components/ResourceCard';
import type { Resource } from '@/types/schemas';

interface ResourcesPanelProps {
  health: Resource;
  energy: Resource;
  stamina: Resource;
  onUpdateResource: (resource: 'health' | 'energy' | 'stamina', updates: Partial<Resource>) => void;
}

export const ResourcesPanel = memo(function ResourcesPanel({
  health,
  energy,
  stamina,
  onUpdateResource,
}: ResourcesPanelProps) {
  const handleHealthUpdate = useCallback(
    (updates: Partial<Resource>) => onUpdateResource('health', updates),
    [onUpdateResource]
  );
  const handleEnergyUpdate = useCallback(
    (updates: Partial<Resource>) => onUpdateResource('energy', updates),
    [onUpdateResource]
  );
  const handleStaminaUpdate = useCallback(
    (updates: Partial<Resource>) => onUpdateResource('stamina', updates),
    [onUpdateResource]
  );

  return (
    <Grid>
      <Grid.Col span={4}>
        <ResourceCard
          title="Zdrowie"
          resource={health}
          color="red"
          onUpdate={handleHealthUpdate}
        />
      </Grid.Col>
      <Grid.Col span={4}>
        <ResourceCard
          title="Energia"
          resource={energy}
          color="blue"
          onUpdate={handleEnergyUpdate}
        />
      </Grid.Col>
      <Grid.Col span={4}>
        <ResourceCard
          title="Wytrzymałość"
          resource={stamina}
          color="yellow"
          onUpdate={handleStaminaUpdate}
        />
      </Grid.Col>
    </Grid>
  );
});
