import { CharacteristicsGrid } from "@/components/CharacteristicsGrid";
import { ResourcesPanel } from "@/components/ResourcesPanel";
import { SkillPointsPanel } from "@/components/SkillPointsPanel";
import { UiTile } from "@/components/UiTile";
import {
  calculateCourage,
  calculateCriticalHitChance,
  calculateShotRange,
  calculateSkillChance,
  calculateSpeed,
  calculateThrowRange,
} from "@/lib/calculations";
import { GAME_TOOLTIPS } from "@/lib/gameTooltips";
import {
  getSkillBonusForRank,
  getSkillRankByName,
  getSkillReferenceByName,
} from "@/lib/skillReferenceData";
import { useCharacterStore } from "@/store/characterStore";
import {
  Badge,
  Button,
  Grid,
  NumberInput,
  Stack,
  Table,
  Text,
  Title,
  Tooltip,
} from "@mantine/core";
import { HeartPulse, Shield, Swords, Target } from "lucide-react";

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
      <Title order={5} ta="left" mb={4} c="gray.8">
        {title}
      </Title>
      <Table
        withTableBorder
        withColumnBorders
        striped={false}
        highlightOnHover={false}
        verticalSpacing={6}
        horizontalSpacing="sm"
        fz="sm"
      >
        <Table.Tbody>
          {rows.map((row) => (
            <Table.Tr key={row.label}>
              <Table.Td fw={500}>
                {row.tooltip ? (
                  <Tooltip label={row.tooltip} multiline maw={460} withArrow>
                    <Text span fz="sm" style={{ cursor: "help" }}>
                      {row.label}
                    </Text>
                  </Tooltip>
                ) : (
                  <Text span fz="sm">
                    {row.label}
                  </Text>
                )}
              </Table.Td>
              {row.value !== undefined ? (
                <Table.Td ta="right" fw={600}>
                  {formatStat(row.value)}
                </Table.Td>
              ) : (
                <>
                  <Table.Td ta="right">{formatStat(row.current ?? 0)}</Table.Td>
                  <Table.Td ta="center" w={18}>
                    /
                  </Table.Td>
                  <Table.Td ta="right" fw={600}>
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

  const ws = getCharacteristicTotal("WS");
  const str = getCharacteristicTotal("STR");
  const agy = getCharacteristicTotal("AGY");
  const sta = getCharacteristicTotal("STA");
  const spt = getCharacteristicTotal("SPT");
  const per = getCharacteristicTotal("PER");
  const courage = calculateCourage(experience.level, spt);
  const suggestedArmor = Math.floor(
    armorPieces.reduce((sum, piece) => sum + (piece.armorValue || 0), 0),
  );
  const computedArmor = Math.max(
    0,
    suggestedArmor + combatStats.armorBonus + combatStats.armorBonusFromTalents,
  );

  const getBattleSkillBonus = (name: string): number => {
    const rank = getSkillRankByName(skills, name);
    const reference = getSkillReferenceByName(name);
    return reference ? getSkillBonusForRank(reference, rank) : 0;
  };

  const withEquation = (description: string, equation: string): string =>
    `${description}\n\nRównanie: ${equation}`;
  const withSkillEquation = (skillName: string, equation: string): string => {
    const description =
      getSkillReferenceByName(skillName)?.description ??
      "Umiejętność bitewna postaci.";
    return withEquation(description, equation);
  };

  const rangesRows: ReadOnlyRow[] = [
    {
      label: "Ruch",
      value: character.combatStats.movement,
      tooltip: withEquation(GAME_TOOLTIPS.ruchSzarzaBieg, "1 + 1/10 AGY"),
    },
    {
      label: "Szarża",
      value: character.combatStats.charge,
      tooltip: withEquation(GAME_TOOLTIPS.ruchSzarzaBieg, "3 + 1/10 AGY"),
    },
    {
      label: "Bieg",
      value: character.combatStats.run,
      tooltip: withEquation(GAME_TOOLTIPS.ruchSzarzaBieg, "4 + 1/5 AGY"),
    },
    {
      label: "Strzał",
      value: calculateShotRange(per),
      tooltip: withEquation(GAME_TOOLTIPS.zasiegStrzalu, "6 + 1/10 PER"),
    },
    {
      label: "Rzut",
      value: calculateThrowRange(str),
      tooltip: withEquation(GAME_TOOLTIPS.zasiegRzutu, "5 + 1/20 STR"),
    },
  ];

  const reactionsRows: ReadOnlyRow[] = [
    {
      label: "Parada",
      value: calculateSkillChance(ws, true, getBattleSkillBonus("Parada")),
      tooltip: withSkillEquation("Parada", "3/5 WS + 10 + modyfikator Parady"),
    },
    {
      label: "Unik",
      value: calculateSkillChance(agy, true, getBattleSkillBonus("Unik")),
      tooltip: withSkillEquation("Unik", "3/5 AGY + 10 + modyfikator Uniku"),
    },
    {
      label: "Koncentracja",
      value: calculateSkillChance(
        spt,
        true,
        getBattleSkillBonus("Koncentracja"),
      ),
      tooltip: withSkillEquation(
        "Koncentracja",
        "3/5 SPT + 10 + modyfikator Koncentracji",
      ),
    },
    {
      label: "Wytrzymałość",
      value: calculateSkillChance(
        sta,
        true,
        getBattleSkillBonus("Wytrzymałość"),
      ),
      tooltip: withSkillEquation(
        "Wytrzymałość",
        "3/5 STA + 10 + modyfikator Wytrzymałości",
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
      tooltip: withSkillEquation(
        "Spostrzegawczość",
        "3/5 PER + 10 + modyfikator Spostrzegawczości",
      ),
    },
    {
      label: "Wyczucie Aury",
      value: calculateSkillChance(
        spt,
        true,
        getBattleSkillBonus("Wyczucie Aury"),
      ),
      tooltip: withSkillEquation(
        "Wyczucie Aury",
        "3/5 SPT + 10 + modyfikator Wyczucia Aury",
      ),
    },
    {
      label: "Ukrycie",
      value: calculateSkillChance(agy, true, getBattleSkillBonus("Ukrycie")),
      tooltip: withSkillEquation(
        "Ukrycie",
        "3/5 AGY + 10 + modyfikator Ukrycia",
      ),
    },
    {
      label: "Sztuki Walki",
      value: calculateSkillChance(
        ws,
        true,
        getBattleSkillBonus("Sztuki Walki"),
      ),
      tooltip: withSkillEquation(
        "Sztuki Walki",
        "3/5 WS + 10 + modyfikator Sztuk Walki",
      ),
    },
    {
      label: "Trafienie krytyczne",
      value: calculateCriticalHitChance(per),
      tooltip: "Szansa na trafienie krytyczne.\n\nRównanie: 10 + 1/5 PER",
    },
    {
      label: "Szybkość",
      value: calculateSpeed(agy),
      tooltip: withEquation(GAME_TOOLTIPS.szybkosc, "1/5 AGY"),
    },
  ];

  const resetResourcesToMax = () => {
    updateResource("health", { current: health.max });
    const useGniew = energyName.toLocaleLowerCase("pl-PL") === "gniew";
    updateResource("energy", { current: useGniew ? 0 : energy.max });
    updateResource("stamina", { current: stamina.max });
    updateOtherResource({ current: other.max });
  };

  return (
    <Stack gap="lg">
      <Grid>
        <Grid.Col span={{ base: 12, md: 8 }}>
          <UiTile
            title="Cechy"
            titleIcon={<Target size={18} />}
            collapsible={false}
          >
            <Stack gap="md">
              <CharacteristicsGrid />
              <SkillPointsPanel show="pu" inspectable={false} />
            </Stack>
          </UiTile>
        </Grid.Col>
        <Grid.Col span={{ base: 12, md: 4 }}>
          <UiTile
            title="Statystyki pochodne i umiejętności bitewne"
            titleIcon={<Shield size={18} />}
            collapsible={false}
          >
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
          </UiTile>
        </Grid.Col>
      </Grid>

      <UiTile
        title="Zasoby"
        titleIcon={<HeartPulse size={18} />}
        collapsible={false}
        rightSection={
          <Button size="xs" variant="light" onClick={resetResourcesToMax}>
            Reset
          </Button>
        }
      >
        <ResourcesPanel />
      </UiTile>

      <UiTile
        title="Statystyki walki"
        titleIcon={<Swords size={18} />}
        collapsible={false}
      >
        <Grid gutter="md" align="flex-end">
          <Grid.Col span={{ base: 12, sm: 6, lg: 3 }}>
            <Text size="sm" fw={600} mb={6}>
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
            </Text>
            <Tooltip
              label={`Wyliczane automatycznie: EQ (${suggestedArmor}) + bonusy (${combatStats.armorBonus}) + talenty (${combatStats.armorBonusFromTalents})`}
              withArrow
            >
              <Badge
                size="xl"
                variant="light"
                color="blue"
                style={{ cursor: "help" }}
              >
                {computedArmor}
              </Badge>
            </Tooltip>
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
      </UiTile>
    </Stack>
  );
}
