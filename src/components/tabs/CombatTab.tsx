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
import { GAME_TOOLTIPS } from "@/lib/gameTooltips";
import { useCharacterStore } from "@/store/characterStore";
import {
  ActionIcon,
  Badge,
  Button,
  Card,
  Grid,
  Group,
  Modal,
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
  tooltip?: string;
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
              <Table.Td fw={600}>
                {row.tooltip ? (
                  <Tooltip label={row.tooltip} multiline maw={460} withArrow>
                    <Text span style={{ cursor: "help" }}>
                      {row.label}
                    </Text>
                  </Tooltip>
                ) : (
                  row.label
                )}
              </Table.Td>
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
  const [isSetExperienceModalOpen, setIsSetExperienceModalOpen] =
    useState(false);
  const [isAddExperienceModalOpen, setIsAddExperienceModalOpen] =
    useState(false);
  const [setLevelDraft, setSetLevelDraft] = useState(1);
  const [setCurrentXPDraft, setSetCurrentXPDraft] = useState(0);
  const [addRawXPDraft, setAddRawXPDraft] = useState(0);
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
  const nextLevelXP = calculateXPForNextLevel(experience.level);

  const getBattleSkillBonus = (name: string): number =>
    skills.find((skill) => skill.name === name)?.bonus ?? 0;

  const rangesRows: ReadOnlyRow[] = [
    {
      label: "Ruch",
      value: character.combatStats.movement,
      tooltip: GAME_TOOLTIPS.ruchSzarzaBieg,
    },
    {
      label: "Szarża",
      value: character.combatStats.charge,
      tooltip: GAME_TOOLTIPS.ruchSzarzaBieg,
    },
    {
      label: "Bieg",
      value: character.combatStats.run,
      tooltip: GAME_TOOLTIPS.ruchSzarzaBieg,
    },
    {
      label: "Strzał",
      value: calculateShotRange(per),
      tooltip: GAME_TOOLTIPS.zasiegStrzalu,
    },
    {
      label: "Rzut",
      value: calculateThrowRange(str),
      tooltip: GAME_TOOLTIPS.zasiegRzutu,
    },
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
    {
      label: "Szybkość",
      value: calculateSpeed(agy),
      tooltip: GAME_TOOLTIPS.szybkosc,
    },
  ];

  const resetResourcesToMax = () => {
    updateResource("health", { current: health.max });
    const useGniew = energyName.toLocaleLowerCase("pl-PL") === "gniew";
    updateResource("energy", { current: useGniew ? 0 : energy.max });
    updateResource("stamina", { current: stamina.max });
    updateOtherResource({ current: other.max });
  };

  const openSetExperienceModal = () => {
    setSetLevelDraft(experience.level);
    setSetCurrentXPDraft(experience.currentXP);
    setIsSetExperienceModalOpen(true);
  };

  const openAddExperienceModal = () => {
    setAddRawXPDraft(experience.sessionRawXP);
    setIsAddExperienceModalOpen(true);
  };

  const saveSetExperience = () => {
    const normalizedLevel = Math.min(
      25,
      Math.max(1, Math.floor(setLevelDraft)),
    );
    updateExperience({
      level: normalizedLevel,
      currentXP: Math.max(0, Math.floor(setCurrentXPDraft)),
    });
    setIsSetExperienceModalOpen(false);
  };

  const addExperienceFromModal = () => {
    const rawXP = Math.max(0, Math.floor(addRawXPDraft));
    const effectiveXP = applyExperienceCoefficient(rawXP, intTotal);
    if (effectiveXP <= 0) return;
    const projected = calculateLevelUps(
      experience.level,
      experience.currentXP,
      effectiveXP,
    );
    updateExperience({
      level: projected.newLevel,
      currentXP: projected.remainingXP,
      sessionRawXP: 0,
    });
    setIsAddExperienceModalOpen(false);
  };

  const addModalEffectiveXP = applyExperienceCoefficient(
    addRawXPDraft,
    intTotal,
  );
  const addModalProjected = calculateLevelUps(
    experience.level,
    experience.currentXP,
    addModalEffectiveXP,
  );
  const addModalLevelsGained = addModalProjected.newLevel - experience.level;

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
              label={
                <Tooltip
                  label={GAME_TOOLTIPS.pancerz}
                  multiline
                  maw={460}
                  withArrow
                >
                  <Text span style={{ cursor: "help" }}>
                    Pancerz
                  </Text>
                </Tooltip>
              }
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
              label={
                <Tooltip
                  label={GAME_TOOLTIPS.odpornoscNaMagie}
                  multiline
                  maw={460}
                  withArrow
                >
                  <Text span style={{ cursor: "help" }}>
                    Odporność na magię
                  </Text>
                </Tooltip>
              }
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
              <Tooltip
                label={GAME_TOOLTIPS.odwaga}
                multiline
                maw={460}
                withArrow
              >
                <Text span style={{ cursor: "help" }}>
                  Odwaga
                </Text>
              </Tooltip>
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
          <Group justify="space-between" align="center" className="mb-4">
            <Title order={3}>Doświadczenie</Title>
            <Group>
              <Button variant="default" onClick={openSetExperienceModal}>
                Ustaw
              </Button>
              <Button onClick={openAddExperienceModal}>Dodaj</Button>
            </Group>
          </Group>
          <Stack gap="md">
            <Group justify="space-between" align="center">
              <Text fw={700}>Aktualny poziom: {experience.level}</Text>
              <Text size="sm" c="dimmed">
                Współczynnik:{" "}
                <Tooltip
                  label={GAME_TOOLTIPS.wspolczynnikDoswiadczenia}
                  multiline
                  maw={460}
                  withArrow
                >
                  <Text span style={{ cursor: "help" }}>
                    {expCoefficient}%
                  </Text>
                </Tooltip>
              </Text>
            </Group>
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

      <Modal
        opened={isSetExperienceModalOpen}
        onClose={() => setIsSetExperienceModalOpen(false)}
        title="Ustaw doświadczenie"
        centered
      >
        <Stack gap="md">
          <NumberInput
            label="Poziom"
            min={1}
            max={25}
            value={setLevelDraft}
            onChange={(value) =>
              setSetLevelDraft(Math.floor(Number(value) || 1))
            }
          />
          <NumberInput
            label="Punkty doświadczenia"
            min={0}
            value={setCurrentXPDraft}
            onChange={(value) =>
              setSetCurrentXPDraft(Math.floor(Number(value) || 0))
            }
          />
          <Group justify="flex-end">
            <Button
              variant="default"
              onClick={() => setIsSetExperienceModalOpen(false)}
            >
              Anuluj
            </Button>
            <Button onClick={saveSetExperience}>Zapisz</Button>
          </Group>
        </Stack>
      </Modal>

      <Modal
        opened={isAddExperienceModalOpen}
        onClose={() => setIsAddExperienceModalOpen(false)}
        title="Dodaj doświadczenie"
        centered
      >
        <Stack gap="md">
          <NumberInput
            label="Surowe PD z sesji"
            min={0}
            value={addRawXPDraft}
            onChange={(value) =>
              setAddRawXPDraft(Math.floor(Number(value) || 0))
            }
          />
          <Group justify="space-between">
            <Text size="sm" c="dimmed">
              Po mnożniku: {addModalEffectiveXP} PD
            </Text>
            {addModalLevelsGained > 0 ? (
              <Badge variant="filled" color="green">
                +{addModalLevelsGained} poziom
                {addModalLevelsGained === 1 ? "" : "y"}
              </Badge>
            ) : null}
          </Group>
          {addRawXPDraft > 0 ? (
            <Text size="xs" c="dimmed">
              Po dodaniu: poziom {addModalProjected.newLevel},{" "}
              {addModalProjected.remainingXP} PD
            </Text>
          ) : null}
          <Group justify="flex-end">
            <Button
              variant="default"
              onClick={() => setIsAddExperienceModalOpen(false)}
            >
              Anuluj
            </Button>
            <Button
              disabled={addRawXPDraft <= 0}
              onClick={addExperienceFromModal}
            >
              Dodaj doświadczenie
            </Button>
          </Group>
        </Stack>
      </Modal>
    </Stack>
  );
}
