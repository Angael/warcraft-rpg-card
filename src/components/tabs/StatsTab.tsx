import { CharacteristicsGrid } from "@/components/CharacteristicsGrid";
import { SkillPointsPanel } from "@/components/SkillPointsPanel";
import {
  calculateCriticalHitChance,
  calculateShotRange,
  calculateSkillChance,
  calculateSpeed,
  calculateThrowRange,
} from "@/lib/calculations";
import { useCharacterStore } from "@/store/characterStore";
import { Card, Grid, Stack, Table, Title } from "@mantine/core";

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
    { label: "Ruch", value: character.combatStats.movement },
    { label: "Szarża", value: character.combatStats.charge },
    { label: "Bieg", value: character.combatStats.run },
    { label: "Strzał", value: calculateShotRange(per) },
    { label: "Rzut", value: calculateThrowRange(str) },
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
    { label: "Szybkość", value: calculateSpeed(agy) },
  ];

  return (
    <Stack gap="lg" pt="md">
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
