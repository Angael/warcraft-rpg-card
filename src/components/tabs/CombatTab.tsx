import { CharacteristicsGrid } from "@/components/CharacteristicsGrid";
import { ResourcesPanel } from "@/components/ResourcesPanel";
import { SkillPointsPanel } from "@/components/SkillPointsPanel";
import { WeaponsTable } from "@/components/WeaponsTable";
import {
  applyExperienceCoefficient,
  calculateCourage,
  calculateCriticalHitChance,
  calculateExperienceCoefficient,
  calculateLevelUps,
  calculateShotRange,
  calculateSkillChance,
  calculateSpeed,
  calculateThrowRange,
  calculateXPForNextLevel,
} from "@/lib/calculations";
import { useCharacterStore } from "@/store/characterStore";
import {
  ActionIcon,
  Badge,
  Button,
  Card,
  Grid,
  Group,
  NumberInput,
  Progress,
  Stack,
  Switch,
  Table,
  Text,
  Title,
  Tooltip,
} from "@mantine/core";
import { BarChart3, RotateCcw, Swords } from "lucide-react";
import { useState } from "react";

const formatStat = (value: number) => value.toFixed(1);

interface ReadOnlyRow {
  label: string;
  current?: number;
  max?: number;
  value?: number;
}

interface StatTableProps {
  title: string;
  rows: ReadOnlyRow[];
}

function StatTable({ title, rows }: StatTableProps) {
  return (
    <div>
      <Title order={4} ta="center" className="mb-2">
        {title}
      </Title>
      <Table
        withTableBorder
        withColumnBorders
        striped={false}
        highlightOnHover={false}
      >
        <Table.Tbody>
          {rows.map((row) => (
            <Table.Tr key={row.label}>
              <Table.Td fw={600}>{row.label}</Table.Td>
              {row.value !== undefined ? (
                <Table.Td ta="right" fw={700}>
                  {formatStat(row.value)}
                </Table.Td>
              ) : (
                <>
                  <Table.Td ta="right">{formatStat(row.current ?? 0)}</Table.Td>
                  <Table.Td ta="center" w={24}>
                    /
                  </Table.Td>
                  <Table.Td ta="right" fw={700}>
                    {formatStat(row.max ?? 0)}
                  </Table.Td>
                </>
              )}
            </Table.Tr>
          ))}
        </Table.Tbody>
      </Table>
    </div>
  );
}

export function CombatTab() {
  const [fightMode, setFightMode] = useState(false);
  const [modeCardHovered, setModeCardHovered] = useState(false);
  const combatStats = useCharacterStore((state) => state.character.combatStats);
  const skills = useCharacterStore((state) => state.character.skills);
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
  const experience = useCharacterStore((state) => state.character.experience);
  const character = useCharacterStore((state) => state.character);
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
  const updateExperience = useCharacterStore((state) => state.updateExperience);

  const ws = getCharacteristicTotal("WS");
  const str = getCharacteristicTotal("STR");
  const agy = getCharacteristicTotal("AGY");
  const sta = getCharacteristicTotal("STA");
  const spt = getCharacteristicTotal("SPT");
  const per = getCharacteristicTotal("PER");
  const intTotal = getCharacteristicTotal("INT");
  const courage = calculateCourage(experience.level, spt);
  const suggestedArmor = Math.floor(
    armorPieces.reduce((sum, piece) => sum + (piece.armorValue || 0), 0),
  );
  const expCoefficient = calculateExperienceCoefficient(intTotal);
  const sessionEffectiveXP = applyExperienceCoefficient(
    experience.sessionRawXP,
    intTotal,
  );
  const sessionLevelUp = calculateLevelUps(
    experience.level,
    experience.currentXP,
    sessionEffectiveXP,
  );
  const levelsGained = sessionLevelUp.newLevel - experience.level;
  const nextLevelXP = calculateXPForNextLevel(experience.level);

  const getBattleSkillBonus = (name: string): number =>
    skills.find((skill) => skill.name === name)?.bonus ?? 0;

  const rangesRows: ReadOnlyRow[] = [
    { label: "Ruch", value: character.combatStats.movement },
    { label: "Szarża", value: character.combatStats.charge },
    { label: "Bieg", value: character.combatStats.run },
    { label: "Strzał", value: calculateShotRange(per) },
    { label: "Rzut", value: calculateThrowRange(str) },
  ];

  const reactionsRows: ReadOnlyRow[] = [
    {
      label: "Parada",
      value: calculateSkillChance(ws, true, getBattleSkillBonus("Parada")),
    },
    {
      label: "Unik",
      value: calculateSkillChance(agy, true, getBattleSkillBonus("Unik")),
    },
    {
      label: "Koncentracja",
      value: calculateSkillChance(
        spt,
        true,
        getBattleSkillBonus("Koncentracja"),
      ),
    },
    {
      label: "Wytrzymałość",
      value: calculateSkillChance(
        sta,
        true,
        getBattleSkillBonus("Wytrzymałość"),
      ),
    },
  ];

  const otherRows: ReadOnlyRow[] = [
    {
      label: "Spostrzegawczość",
      value: calculateSkillChance(
        per,
        true,
        getBattleSkillBonus("Spostrzegawczość"),
      ),
    },
    {
      label: "Wyczucie Aury",
      value: calculateSkillChance(
        spt,
        true,
        getBattleSkillBonus("Wyczucie Aury"),
      ),
    },
    {
      label: "Ukrycie",
      value: calculateSkillChance(agy, true, getBattleSkillBonus("Ukrycie")),
    },
    {
      label: "Sztuki Walki",
      value: calculateSkillChance(
        ws,
        true,
        getBattleSkillBonus("Sztuki Walki"),
      ),
    },
    { label: "Trafienie krytyczne", value: calculateCriticalHitChance(per) },
    { label: "Szybkość", value: calculateSpeed(agy) },
  ];

  const resetResourcesToMax = () => {
    updateResource("health", { current: health.max });
    const useGniew = energyName.toLocaleLowerCase("pl-PL") === "gniew";
    updateResource("energy", { current: useGniew ? 0 : energy.max });
    updateResource("stamina", { current: stamina.max });
    updateOtherResource({ current: other.max });
  };

  const handleApplySessionXP = () => {
    if (sessionEffectiveXP <= 0) return;
    updateExperience({
      level: sessionLevelUp.newLevel,
      currentXP: sessionLevelUp.remainingXP,
      sessionRawXP: 0,
    });
  };

  return (
    <Stack gap="lg">
      <Card
        component="button"
        type="button"
        withBorder
        padding="md"
        onClick={() => setFightMode((current) => !current)}
        onMouseEnter={() => setModeCardHovered(true)}
        onMouseLeave={() => setModeCardHovered(false)}
        style={{
          transition:
            "border-color 160ms ease, box-shadow 160ms ease, background-position 220ms ease",
          borderColor: fightMode
            ? "var(--mantine-color-orange-4)"
            : "var(--mantine-color-gray-3)",
          boxShadow: modeCardHovered
            ? `0 0 0 2px ${
                fightMode
                  ? "var(--mantine-color-orange-4)"
                  : "var(--mantine-color-blue-4)"
              }`
            : `0 0 0 1px ${
                fightMode
                  ? "var(--mantine-color-orange-2)"
                  : "var(--mantine-color-blue-2)"
              }`,
          background: fightMode
            ? "linear-gradient(120deg, var(--mantine-color-red-1), var(--mantine-color-orange-1) 45%, var(--mantine-color-yellow-0))"
            : "linear-gradient(120deg, var(--mantine-color-blue-0), var(--mantine-color-gray-0) 55%, var(--mantine-color-cyan-0))",
          backgroundSize: "140% 140%",
          backgroundPosition: modeCardHovered ? "82% 50%" : "0% 50%",
          cursor: "pointer",
          textAlign: "left",
        }}
      >
        <Group justify="space-between" align="center" wrap="nowrap">
          <div style={{ flex: 1 }}>
            <Group gap="md" wrap="nowrap">
              {fightMode ? (
                <Swords
                  size={38}
                  color="var(--mantine-color-red-7)"
                  style={{ flexShrink: 0 }}
                />
              ) : (
                <BarChart3
                  size={38}
                  color="var(--mantine-color-blue-7)"
                  style={{ flexShrink: 0 }}
                />
              )}
              <div>
                <Title order={3}>
                  {fightMode ? "Tryb walki aktywny" : "Tryb statystyk aktywny"}
                </Title>
                <Text size="sm" c={fightMode ? "red.7" : "dimmed"}>
                  {fightMode
                    ? "Widok bojowy: szybki dostęp do zasobów i statystyk walki."
                    : "Widok pełny: cechy, pochodne statystyki i planowanie postaci."}
                </Text>
                <Text size="xs" c={fightMode ? "red.6" : "gray.6"} mt={4}>
                  Kliknij kartę, aby przełączyć tryb.
                </Text>
              </div>
            </Group>
          </div>
          <div
            onClick={(event) => event.stopPropagation()}
            onKeyDown={(event) => event.stopPropagation()}
          >
            <Switch
              size="md"
              checked={fightMode}
              onChange={(event) => setFightMode(event.currentTarget.checked)}
              aria-label="Przełącz tryb walki"
            />
          </div>
        </Group>
      </Card>

      {fightMode ? (
        <Card withBorder padding="md">
          <Group justify="space-between" align="center" className="mb-4">
            <Title order={3}>Zasoby</Title>
            <Button size="xs" variant="light" onClick={resetResourcesToMax}>
              Reset
            </Button>
          </Group>
          <ResourcesPanel />
        </Card>
      ) : null}

      {!fightMode ? (
        <Grid>
          <Grid.Col span={{ base: 12, md: 8 }}>
            <Card withBorder padding="md">
              <Title order={3} className="mb-4">
                Cechy
              </Title>
              <CharacteristicsGrid />
            </Card>
          </Grid.Col>
          <Grid.Col span={{ base: 12, md: 4 }}>
            <Card withBorder padding="md">
              <Title order={3} className="mb-4">
                Statystyki pochodne i umiejętności bitewne
              </Title>
              <Grid gutter="md">
                <Grid.Col span={{ base: 12, xs: 6, md: 12 }}>
                  <StatTable title="Zasięgi" rows={rangesRows} />
                </Grid.Col>
                <Grid.Col span={{ base: 12, xs: 6, md: 12 }}>
                  <StatTable title="Reakcje" rows={reactionsRows} />
                </Grid.Col>
                <Grid.Col span={{ base: 12, xs: 6, md: 12 }}>
                  <StatTable title="Pozostałe" rows={otherRows} />
                </Grid.Col>
              </Grid>
            </Card>
          </Grid.Col>
        </Grid>
      ) : (
        <Card withBorder padding="md">
          <Title order={3} className="mb-4">
            Statystyki pochodne i umiejętności bitewne
          </Title>
          <Grid gutter="md">
            <Grid.Col span={{ base: 12, md: 4 }}>
              <StatTable title="Zasięgi" rows={rangesRows} />
            </Grid.Col>
            <Grid.Col span={{ base: 12, md: 5 }}>
              <StatTable title="Reakcje" rows={reactionsRows} />
            </Grid.Col>
            <Grid.Col span={{ base: 12, md: 3 }}>
              <StatTable title="Pozostałe" rows={otherRows} />
            </Grid.Col>
          </Grid>
        </Card>
      )}

      {!fightMode ? (
        <Card withBorder padding="md">
          <Group justify="space-between" align="center" className="mb-4">
            <Title order={3}>Zasoby</Title>
            <Button size="xs" variant="light" onClick={resetResourcesToMax}>
              Reset
            </Button>
          </Group>
          <ResourcesPanel />
        </Card>
      ) : null}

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

      {!fightMode ? (
        <Card withBorder padding="md">
          <Title order={3} className="mb-4">
            Punkty Umiejętności
          </Title>
          <SkillPointsPanel />
        </Card>
      ) : null}

      {!fightMode ? (
        <Card withBorder padding="md">
          <Title order={3} className="mb-4">
            Doświadczenie
          </Title>
          <Stack gap="md">
            <Grid align="flex-end">
              <Grid.Col span={{ base: 12, sm: 6 }}>
                <NumberInput
                  label="Poziom"
                  min={1}
                  max={25}
                  value={experience.level}
                  onChange={(value) =>
                    updateExperience({ level: Number(value) || 1 })
                  }
                />
              </Grid.Col>
              <Grid.Col span={{ base: 12, sm: 6 }}>
                <NumberInput
                  label="Punkty doświadczenia"
                  min={0}
                  value={experience.currentXP}
                  onChange={(value) =>
                    updateExperience({ currentXP: Number(value) || 0 })
                  }
                />
              </Grid.Col>
            </Grid>

            <div>
              <Group justify="space-between" className="mb-1">
                <Text size="sm">Postęp do poziomu {experience.level + 1}</Text>
                <Text size="sm" c="dimmed">
                  {experience.currentXP} / {nextLevelXP} PD
                </Text>
              </Group>
              <Progress
                value={Math.min(
                  100,
                  (experience.currentXP / nextLevelXP) * 100,
                )}
                size="lg"
                radius="md"
                color="blue"
              />
            </div>
          </Stack>
        </Card>
      ) : null}

      {!fightMode ? (
        <Card withBorder padding="md">
          <Title order={3} className="mb-4">
            Doświadczenie z sesji
          </Title>
          <Stack gap="md">
            <Grid align="flex-end">
              <Grid.Col span={{ base: 12, sm: 6, lg: 3 }}>
                <NumberInput
                  label="Surowe PD z sesji"
                  min={0}
                  value={experience.sessionRawXP}
                  onChange={(value) =>
                    updateExperience({ sessionRawXP: Number(value) || 0 })
                  }
                />
              </Grid.Col>
              <Grid.Col span={{ base: 12, sm: 6, lg: 3 }}>
                <div>
                  <Text size="sm" fw={500} className="mb-1">
                    Po mnożniku ({expCoefficient}%)
                  </Text>
                  <Badge
                    size="lg"
                    variant="light"
                    color="blue"
                    style={{
                      fontFamily: "JetBrains Mono, monospace",
                      fontSize: "0.95rem",
                      padding: "0.45rem 0.7rem",
                    }}
                  >
                    {sessionEffectiveXP} PD
                  </Badge>
                </div>
              </Grid.Col>
              <Grid.Col span={{ base: 12, sm: 6, lg: 3 }}>
                {levelsGained > 0 && (
                  <div>
                    <Text size="sm" fw={500} className="mb-1">
                      Awans!
                    </Text>
                    <Badge
                      size="lg"
                      variant="filled"
                      color="green"
                      style={{
                        fontFamily: "JetBrains Mono, monospace",
                        fontSize: "0.95rem",
                      }}
                    >
                      +{levelsGained}{" "}
                      {levelsGained === 1
                        ? "poziom"
                        : levelsGained < 5
                          ? "poziomy"
                          : "poziomów"}
                    </Badge>
                  </div>
                )}
              </Grid.Col>
              <Grid.Col span={{ base: 12, sm: 6, lg: 3 }}>
                <Button
                  fullWidth
                  disabled={experience.sessionRawXP <= 0}
                  onClick={handleApplySessionXP}
                >
                  Dodaj doświadczenie
                </Button>
              </Grid.Col>
            </Grid>
            {experience.sessionRawXP > 0 && (
              <Text size="xs" c="dimmed">
                Po dodaniu: Poziom {sessionLevelUp.newLevel},{" "}
                {sessionLevelUp.remainingXP} PD
                {levelsGained > 0 &&
                  ` (+${levelsGained * 2} PU, +${levelsGained} PU podst.)`}
              </Text>
            )}
          </Stack>
        </Card>
      ) : null}
    </Stack>
  );
}
