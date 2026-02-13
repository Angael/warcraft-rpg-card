import { CharacteristicsGrid } from "@/components/CharacteristicsGrid";
import { SkillPointsPanel } from "@/components/SkillPointsPanel";
import { useCharacterStore } from "@/store/characterStore";
import { Card, Grid, NumberInput, Stack, Title } from "@mantine/core";

export function StatsTab() {
  const preparationPoints = useCharacterStore(
    (state) => state.character.resources.preparationPoints,
  );
  const destinyPoints = useCharacterStore(
    (state) => state.character.resources.destinyPoints,
  );
  const updatePreparationPoints = useCharacterStore(
    (state) => state.updatePreparationPoints,
  );
  const updateDestinyPoints = useCharacterStore(
    (state) => state.updateDestinyPoints,
  );

  return (
    <Stack gap="lg" pt="md">
      <Card withBorder padding="md">
        <Title order={3} className="mb-4">
          Cechy
        </Title>
        <CharacteristicsGrid />
      </Card>

      <Card withBorder padding="md">
        <Title order={3} className="mb-4">
          Punkty Umiejętności
        </Title>
        <SkillPointsPanel />
      </Card>

      <Card withBorder padding="md">
        <Title order={3} className="mb-4">
          Inne punkty
        </Title>
        <Grid>
          <Grid.Col span={6}>
            <NumberInput
              label="Punkty przygotowania"
              value={preparationPoints}
              onChange={(value) => updatePreparationPoints(Number(value) || 0)}
            />
          </Grid.Col>
          <Grid.Col span={6}>
            <NumberInput
              label="Punkty przeznaczenia"
              value={destinyPoints}
              onChange={(value) => updateDestinyPoints(Number(value) || 0)}
            />
          </Grid.Col>
        </Grid>
      </Card>
    </Stack>
  );
}
