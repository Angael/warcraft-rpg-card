import { ArmorTable } from "@/components/ArmorTable";
import { ItemsTable } from "@/components/ItemsTable";
import { useCharacterStore } from "@/store/characterStore";
import { Card, Grid, NumberInput, Stack, Text, Title } from "@mantine/core";

export function EquipmentTab() {
  const currency = useCharacterStore(
    (state) => state.character.equipment.currency,
  );
  const updateCurrency = useCharacterStore((state) => state.updateCurrency);

  return (
    <Stack gap="lg">
      <Card withBorder padding="md">
        <Title order={3} className="mb-4">
          Waluta
        </Title>
        <Grid>
          <Grid.Col span={4}>
            <NumberInput
              label="Złoto"
              min={0}
              value={currency.gold}
              onChange={(value) => updateCurrency({ gold: Number(value) || 0 })}
            />
          </Grid.Col>
          <Grid.Col span={4}>
            <NumberInput
              label="Srebro"
              min={0}
              value={currency.silver}
              onChange={(value) =>
                updateCurrency({ silver: Number(value) || 0 })
              }
            />
          </Grid.Col>
          <Grid.Col span={4}>
            <NumberInput
              label="Miedź"
              min={0}
              value={currency.copper}
              onChange={(value) =>
                updateCurrency({ copper: Number(value) || 0 })
              }
            />
          </Grid.Col>
        </Grid>
      </Card>

      <Card withBorder padding="md">
        <Title order={3} className="mb-4">
          Zbroja
        </Title>
        <Text size="sm" c="dimmed" className="mb-4">
          Stałe sloty: Głowa, Tułów, Ręce, Nogi. Suma pancerza sugeruje wartość
          pancerza w walce.
        </Text>
        <ArmorTable />
      </Card>

      <Card withBorder padding="md">
        <Title order={3} className="mb-4">
          Przedmioty i ekwipunek
        </Title>
        <Text size="sm" c="dimmed" className="mb-4">
          Prosta lista ekwipunku w formie notatki.
        </Text>
        <ItemsTable />
      </Card>
    </Stack>
  );
}
