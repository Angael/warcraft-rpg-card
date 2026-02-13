import { ResourceCard } from "@/components/ResourceCard";
import { useCharacterStore } from "@/store/characterStore";
import type { Resource } from "@/types/schemas";
import { Grid } from "@mantine/core";
import { memo } from "react";

export const ResourcesPanel = memo(function ResourcesPanel() {
  const health = useCharacterStore((state) => state.character.resources.health);
  const energy = useCharacterStore((state) => state.character.resources.energy);
  const stamina = useCharacterStore(
    (state) => state.character.resources.stamina,
  );
  const updateResource = useCharacterStore((state) => state.updateResource);

  return (
    <Grid>
      <Grid.Col span={4}>
        <ResourceCard
          title="Zdrowie"
          resource={health}
          color="red"
          onUpdate={(updates: Partial<Resource>) =>
            updateResource("health", updates)
          }
        />
      </Grid.Col>
      <Grid.Col span={4}>
        <ResourceCard
          title="Energia"
          resource={energy}
          color="blue"
          onUpdate={(updates: Partial<Resource>) =>
            updateResource("energy", updates)
          }
        />
      </Grid.Col>
      <Grid.Col span={4}>
        <ResourceCard
          title="Wytrzymałość"
          resource={stamina}
          color="yellow"
          onUpdate={(updates: Partial<Resource>) =>
            updateResource("stamina", updates)
          }
        />
      </Grid.Col>
    </Grid>
  );
});
