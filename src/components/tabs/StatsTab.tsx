import { CharacteristicsGrid } from "@/components/CharacteristicsGrid";
import { SkillPointsPanel } from "@/components/SkillPointsPanel";
import {
  calculateCriticalHitChance,
  calculateShotRange,
  calculateSkillChance,
  calculateSpeed,
  calculateThrowRange,
} from "@/lib/calculations";
import { GAME_TOOLTIPS } from "@/lib/gameTooltips";
import { useCharacterStore } from "@/store/characterStore";
import { Card, Grid, Stack, Table, Text, Title, Tooltip } from "@mantine/core";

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

export function StatsTab() {
  const character = useCharacterStore((state) => state.character);
  const getCharacteristicTotal = useCharacterStore(
    (state) => state.getCharacteristicTotal,
  );

  const ws = getCharacteristicTotal("WS");
  const str = getCharacteristicTotal("STR");
  const agy = getCharacteristicTotal("AGY");
  const sta = getCharacteristicTotal("STA");
  const spt = getCharacteristicTotal("SPT");
  const per = getCharacteristicTotal("PER");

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
    { label: "Parada", value: calculateSkillChance(ws, true, 0) },
    { label: "Unik", value: calculateSkillChance(agy, true, 0) },
    { label: "Koncentracja", value: calculateSkillChance(spt, false, 0) },
    { label: "Wytrzymałość", value: calculateSkillChance(sta, false, 0) },
  ];

  const otherRows: ReadOnlyRow[] = [
    { label: "Spostrzegawczość", value: calculateSkillChance(per, false, 0) },
    { label: "Wyczucie Aury", value: calculateSkillChance(spt, false, 0) },
    { label: "Ukrycie", value: calculateSkillChance(agy, false, 0) },
    { label: "Sztuki Walki", value: calculateSkillChance(ws, true, 0) },
    { label: "Trafienie krytyczne", value: calculateCriticalHitChance(per) },
    {
      label: "Szybkość",
      value: calculateSpeed(agy),
      tooltip: GAME_TOOLTIPS.szybkosc,
    },
  ];

  return (
    <Stack gap="lg">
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
              Statystyki pochodne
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

      <Card withBorder padding="md">
        <Title order={3} className="mb-4">
          Punkty Umiejętności
        </Title>
        <SkillPointsPanel />
      </Card>
    </Stack>
  );
}
