import { ResourcesPanel } from "@/components/ResourcesPanel";
import { WeaponsTable } from "@/components/WeaponsTable";
import { calculateCourage } from "@/lib/calculations";
import { useCharacterStore } from "@/store/characterStore";
import {
  ActionIcon,
  Badge,
  Button,
  Card,
  Grid,
  Group,
  NumberInput,
  Stack,
  Text,
  Title,
  Tooltip,
} from "@mantine/core";
import { RotateCcw } from "lucide-react";

export function CombatTab() {
  const combatStats = useCharacterStore((state) => state.character.combatStats);
  const armorPieces = useCharacterStore(
    (state) => state.character.equipment.armor,
  );
  const health = useCharacterStore((state) => state.character.resources.health);
  const energy = useCharacterStore((state) => state.character.resources.energy);
  const energyName = useCharacterStore(
    (state) => state.character.resources.energyName,
  );
  const stamina = useCharacterStore(
    (state) => state.character.resources.stamina,
  );
  const other = useCharacterStore((state) => state.character.resources.other);
  const level = useCharacterStore((state) => state.character.experience.level);
  const getCharacteristicTotal = useCharacterStore(
    (state) => state.getCharacteristicTotal,
  );
  const updateResource = useCharacterStore((state) => state.updateResource);
  const updateOtherResource = useCharacterStore(
    (state) => state.updateOtherResource,
  );
  const updateCombatStats = useCharacterStore(
    (state) => state.updateCombatStats,
  );

  const spt = getCharacteristicTotal("SPT");
  const courage = calculateCourage(level, spt);
  const suggestedArmor = Math.floor(
    armorPieces.reduce((sum, piece) => sum + (piece.armorValue || 0), 0),
  );
  const resetResourcesToMax = () => {
    updateResource("health", { current: health.max });
    const useGniew = energyName.toLocaleLowerCase("pl-PL") === "gniew";
    updateResource("energy", { current: useGniew ? 0 : energy.max });
    updateResource("stamina", { current: stamina.max });
    updateOtherResource({ current: other.max });
  };

  return (
    <Stack gap="lg">
      <Card withBorder padding="md">
        <Group justify="space-between" align="center" className="mb-4">
          <Title order={3}>Zasoby</Title>
          <Button size="xs" variant="light" onClick={resetResourcesToMax}>
            Reset
          </Button>
        </Group>
        <ResourcesPanel />
      </Card>

      <Card withBorder padding="md">
        <Title order={3} className="mb-4">
          Statystyki walki
        </Title>
        <Grid gutter="md" align="flex-end">
          <Grid.Col span={{ base: 12, sm: 6, lg: 3 }}>
            <NumberInput
              label="Pancerz"
              min={0}
              step={1}
              allowDecimal={false}
              value={combatStats.baseArmor}
              onChange={(value) =>
                updateCombatStats({
                  baseArmor: Math.max(0, Math.floor(Number(value) || 0)),
                })
              }
              description={`Sugerowane z ekwipunku: ${suggestedArmor}`}
              rightSection={
                <Tooltip label="Ustaw wartość sugerowaną" withArrow>
                  <ActionIcon
                    variant="transparent"
                    aria-label="Ustaw pancerz na wartość sugerowaną"
                    onClick={() =>
                      updateCombatStats({ baseArmor: suggestedArmor })
                    }
                  >
                    <RotateCcw size={16} />
                  </ActionIcon>
                </Tooltip>
              }
              rightSectionPointerEvents="all"
            />
          </Grid.Col>
          <Grid.Col span={{ base: 12, sm: 6, lg: 3 }}>
            <NumberInput
              label="Odporność na magię"
              value={combatStats.resistance}
              onChange={(value) =>
                updateCombatStats({ resistance: Number(value) || 0 })
              }
            />
          </Grid.Col>
          <Grid.Col span={{ base: 12, sm: 6, lg: 3 }}>
            <NumberInput
              label="Osłona"
              value={combatStats.shieldBonus}
              onChange={(value) =>
                updateCombatStats({ shieldBonus: Number(value) || 0 })
              }
            />
          </Grid.Col>
          <Grid.Col span={{ base: 12, sm: 6, lg: 3 }}>
            <Text size="sm" fw={600} mb={6}>
              Odwaga
            </Text>
            <Tooltip
              label="Wyliczane automatycznie: 20 + poziom + 1/2 SPT"
              withArrow
            >
              <Badge
                size="xl"
                variant="light"
                color="blue"
                style={{ cursor: "help" }}
              >
                {courage}
              </Badge>
            </Tooltip>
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
