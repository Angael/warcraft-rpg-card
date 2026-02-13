import { ResourcesPanel } from "@/components/ResourcesPanel";
import { WeaponsTable } from "@/components/WeaponsTable";
import { useCharacterStore } from "@/store/characterStore";
import {
  Badge,
  Card,
  Grid,
  NumberInput,
  Stack,
  Text,
  Title,
} from "@mantine/core";

export function CombatTab() {
  const combatStats = useCharacterStore((state) => state.character.combatStats);
  const updateCombatStats = useCharacterStore(
    (state) => state.updateCombatStats,
  );
  const totalArmor = useCharacterStore((state) => state.getTotalArmor());
  const totalInitiative = useCharacterStore((state) => state.getInitiative());

  return (
    <Stack gap="lg" pt="md">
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
        <Stack gap="md">
          <Grid>
            <Grid.Col span={3}>
              <NumberInput
                label="Bazowa zbroja"
                description="Bazowy KP (zwykle 10)"
                value={combatStats.baseArmor}
                onChange={(value) =>
                  updateCombatStats({ baseArmor: Number(value) || 10 })
                }
              />
            </Grid.Col>
            <Grid.Col span={3}>
              <NumberInput
                label="Bonus zbroi"
                description="Z noszonej zbroi"
                value={combatStats.armorBonus}
                onChange={(value) =>
                  updateCombatStats({ armorBonus: Number(value) || 0 })
                }
              />
            </Grid.Col>
            <Grid.Col span={3}>
              <NumberInput
                label="Bonus tarczy"
                description="Z tarczy"
                value={combatStats.shieldBonus}
                onChange={(value) =>
                  updateCombatStats({ shieldBonus: Number(value) || 0 })
                }
              />
            </Grid.Col>
            <Grid.Col span={3}>
              <div>
                <Text size="sm" fw={500} className="mb-1">
                  Łączna zbroja
                </Text>
                <Badge
                  size="xl"
                  variant="filled"
                  color="green"
                  style={{
                    fontFamily: "JetBrains Mono, monospace",
                    fontSize: "1.125rem",
                    padding: "0.5rem 0.75rem",
                    width: "100%",
                    display: "flex",
                    justifyContent: "center",
                  }}
                >
                  {totalArmor}
                </Badge>
                <Text size="xs" c="dimmed" className="mt-1">
                  Baza + Zbroja + Tarcza
                </Text>
              </div>
            </Grid.Col>
          </Grid>

          <Grid>
            <Grid.Col span={3}>
              <NumberInput
                label="Odporność"
                description="Odporność na magię"
                value={combatStats.resistance}
                onChange={(value) =>
                  updateCombatStats({ resistance: Number(value) || 0 })
                }
              />
            </Grid.Col>
            <Grid.Col span={3}>
              <NumberInput
                label="Reakcje"
                description="Na rundę"
                min={0}
                value={combatStats.reactions}
                onChange={(value) =>
                  updateCombatStats({ reactions: Number(value) || 1 })
                }
              />
            </Grid.Col>
            <Grid.Col span={3}>
              <NumberInput
                label="Modyfikator inicjatywy"
                description="Bonus do inicjatywy"
                value={combatStats.initiative}
                onChange={(value) =>
                  updateCombatStats({ initiative: Number(value) || 0 })
                }
              />
            </Grid.Col>
            <Grid.Col span={3}>
              <div>
                <Text size="sm" fw={500} className="mb-1">
                  Łączna inicjatywa
                </Text>
                <Badge
                  size="xl"
                  variant="filled"
                  color="orange"
                  style={{
                    fontFamily: "JetBrains Mono, monospace",
                    fontSize: "1.125rem",
                    padding: "0.5rem 0.75rem",
                    width: "100%",
                    display: "flex",
                    justifyContent: "center",
                  }}
                >
                  {totalInitiative >= 0 ? "+" : ""}
                  {totalInitiative}
                </Badge>
                <Text size="xs" c="dimmed" className="mt-1">
                  Mod. AGY + modyfikator
                </Text>
              </div>
            </Grid.Col>
          </Grid>
        </Stack>
      </Card>

      <Card withBorder padding="md">
        <Title order={3} className="mb-4">
          Zasięg ruchu
        </Title>
        <Grid>
          <Grid.Col span={4}>
            <Card withBorder padding="sm" className="bg-gray-50">
              <Text fw={600} className="mb-3">
                Ruch
              </Text>
              <Badge
                size="xl"
                variant="filled"
                color="blue"
                style={{
                  fontFamily: "JetBrains Mono, monospace",
                  fontSize: "1.5rem",
                  padding: "0.75rem 1rem",
                  width: "100%",
                  display: "flex",
                  justifyContent: "center",
                }}
              >
                {combatStats.movement} m
              </Badge>
              <Text size="xs" c="dimmed" className="mt-2">
                Obliczany z Zręczności
              </Text>
            </Card>
          </Grid.Col>
          <Grid.Col span={4}>
            <Card withBorder padding="sm" className="bg-gray-50">
              <Text fw={600} className="mb-3">
                Szarża
              </Text>
              <Badge
                size="xl"
                variant="filled"
                color="cyan"
                style={{
                  fontFamily: "JetBrains Mono, monospace",
                  fontSize: "1.5rem",
                  padding: "0.75rem 1rem",
                  width: "100%",
                  display: "flex",
                  justifyContent: "center",
                }}
              >
                {combatStats.charge} m
              </Badge>
              <Text size="xs" c="dimmed" className="mt-2">
                Ruch × 2
              </Text>
            </Card>
          </Grid.Col>
          <Grid.Col span={4}>
            <Card withBorder padding="sm" className="bg-gray-50">
              <Text fw={600} className="mb-3">
                Bieg
              </Text>
              <Badge
                size="xl"
                variant="filled"
                color="teal"
                style={{
                  fontFamily: "JetBrains Mono, monospace",
                  fontSize: "1.5rem",
                  padding: "0.75rem 1rem",
                  width: "100%",
                  display: "flex",
                  justifyContent: "center",
                }}
              >
                {combatStats.run} m
              </Badge>
              <Text size="xs" c="dimmed" className="mt-2">
                Ruch × 3
              </Text>
            </Card>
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
