import { CharacteristicCard } from "@/components/CharacteristicCard";
import { SkillPointsPanel } from "@/components/SkillPointsPanel";
import { useCharacterStore } from "@/store/characterStore";
import type { Characteristic } from "@/types/enums";
import { Card, Grid, NumberInput, Stack, Title } from "@mantine/core";

const CHARACTERISTICS: Array<{ key: Characteristic; name: string }> = [
  { key: "WS", name: "Walka Wręcz" },
  { key: "BS", name: "Strzelnictwo" },
  { key: "STR", name: "Siła" },
  { key: "AGY", name: "Zręczność" },
  { key: "STA", name: "Żywotność" },
  { key: "INT", name: "Inteligencja" },
  { key: "SPT", name: "Duch" },
  { key: "PER", name: "Percepcja" },
  { key: "CHA", name: "Charyzma" },
];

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
        <Stack gap="sm">
          {CHARACTERISTICS.map((char) => (
            <CharacteristicCard
              key={char.key}
              charKey={char.key}
              name={char.name}
            />
          ))}
        </Stack>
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
