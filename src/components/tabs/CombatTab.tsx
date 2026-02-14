import { ResourcesPanel } from "@/components/ResourcesPanel";
import { WeaponsTable } from "@/components/WeaponsTable";
import { calculateCourage } from "@/lib/calculations";
import { useCharacterStore } from "@/store/characterStore";
import {
  Badge,
  Button,
  Card,
  Grid,
  NumberInput,
  Stack,
  Text,
  Title,
} from "@mantine/core";

export function CombatTab() {
  const combatStats = useCharacterStore((state) => state.character.combatStats);
  const armorPieces = useCharacterStore(
    (state) => state.character.equipment.armor,
  );
  const level = useCharacterStore((state) => state.character.experience.level);
  const getCharacteristicTotal = useCharacterStore(
    (state) => state.getCharacteristicTotal,
  );
  const updateCombatStats = useCharacterStore(
    (state) => state.updateCombatStats,
  );

  const spt = getCharacteristicTotal("SPT");
  const courage = calculateCourage(level, spt);
  const suggestedArmor = armorPieces.reduce(
    (sum, piece) => sum + (piece.armorValue || 0),
    0,
  );

  return (
    <Stack gap="lg">
      <Card withBorder padding="md">
        <Title order={3} className="mb-4">
          Zasoby
        </Title>
        <ResourcesPanel />
      </Card>

      <Card withBorder padding="md">
        <Title order={3} className="mb-4">
          Statystyki walki
        </Title>
        <Grid gutter="md">
          <Grid.Col span={{ base: 12, sm: 6 }}>
            <NumberInput
              label="Pancerz"
              min={0}
              value={combatStats.baseArmor}
              onChange={(value) =>
                updateCombatStats({
                  baseArmor: Math.max(0, Number(value) || 0),
                })
              }
              description={`Sugerowane z ekwipunku: ${suggestedArmor}`}
            />
            <Button
              size="xs"
              variant="subtle"
              mt="xs"
              onClick={() => updateCombatStats({ baseArmor: suggestedArmor })}
            >
              Ustaw pancerz na wartość sugerowaną
            </Button>
          </Grid.Col>
          <Grid.Col span={{ base: 12, sm: 6 }}>
            <NumberInput
              label="Odporność na magię"
              value={combatStats.resistance}
              onChange={(value) =>
                updateCombatStats({ resistance: Number(value) || 0 })
              }
            />
          </Grid.Col>
          <Grid.Col span={{ base: 12, sm: 6 }}>
            <NumberInput
              label="Osłona"
              value={combatStats.shieldBonus}
              onChange={(value) =>
                updateCombatStats({ shieldBonus: Number(value) || 0 })
              }
            />
          </Grid.Col>
          <Grid.Col span={{ base: 12, sm: 6 }}>
            <Text size="sm" fw={600} mb={6}>
              Odwaga
            </Text>
            <Badge size="xl" variant="light" color="blue">
              {courage}
            </Badge>
            <Text size="xs" c="dimmed" mt={6}>
              Wyliczane automatycznie: 20 + poziom + 1/2 SPT
            </Text>
          </Grid.Col>
        </Grid>
      </Card>

      <Card withBorder padding="md">
        <Title order={3} className="mb-4">
          Bronie
        </Title>
        <WeaponsTable />
      </Card>
    </Stack>
  );
}
