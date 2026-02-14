import { ArmorTable } from "@/components/ArmorTable";
import { ItemsTable } from "@/components/ItemsTable";
import {
  calculateEncumbrance,
  sumInventoryWeightsFromNotes,
} from "@/lib/calculations";
import { GAME_TOOLTIPS } from "@/lib/gameTooltips";
import { useCharacterStore } from "@/store/characterStore";
import {
  Badge,
  Card,
  Grid,
  NumberInput,
  Stack,
  Text,
  Title,
  Tooltip,
} from "@mantine/core";

export function EquipmentTab() {
  const currency = useCharacterStore(
    (state) => state.character.equipment.currency,
  );
  const inventoryNotes = useCharacterStore(
    (state) => state.character.equipment.inventoryNotes,
  );
  const weapons = useCharacterStore((state) => state.character.weapons);
  const size = useCharacterStore(
    (state) => state.character.physicalAttributes.size,
  );
  const getCharacteristicTotal = useCharacterStore(
    (state) => state.getCharacteristicTotal,
  );
  const updateCurrency = useCharacterStore((state) => state.updateCurrency);
  const str = getCharacteristicTotal("STR");
  const sta = getCharacteristicTotal("STA");
  const normalizedSize =
    size === "Mały" || size === "Średni" || size === "Duży" ? size : "Średni";
  const maxLoad = calculateEncumbrance(str, sta, normalizedSize);
  const notesLoad = sumInventoryWeightsFromNotes(inventoryNotes);
  const weaponsLoad =
    Math.round(
      weapons.reduce((sum, weapon) => sum + weapon.weight * weapon.count, 0) *
        10,
    ) / 10;
  const currentLoad = Math.round((notesLoad + weaponsLoad) * 10) / 10;

  return (
    <Grid gutter="lg">
      <Grid.Col span={{ base: 12, lg: 6 }}>
        <Stack gap="lg">
          <Card withBorder padding="md">
            <Title order={3} className="mb-4">
              Zbroja
            </Title>
            <Text size="sm" c="dimmed" className="mb-4">
              Stałe sloty: Głowa, Tułów, Ręce, Nogi. Suma pancerza sugeruje
              wartość pancerza w walce.
            </Text>
            <ArmorTable />
          </Card>

          <Card withBorder padding="md">
            <Title order={3} className="mb-4">
              Waluta
            </Title>
            <Stack>
              <NumberInput
                label="Złoto"
                min={0}
                value={currency.gold}
                onChange={(value) =>
                  updateCurrency({ gold: Number(value) || 0 })
                }
              />
              <NumberInput
                label="Srebro"
                min={0}
                value={currency.silver}
                onChange={(value) =>
                  updateCurrency({ silver: Number(value) || 0 })
                }
              />
              <NumberInput
                label="Miedź"
                min={0}
                value={currency.copper}
                onChange={(value) =>
                  updateCurrency({ copper: Number(value) || 0 })
                }
              />
            </Stack>
          </Card>

          <Card withBorder padding="md">
            <Title order={3} className="mb-4">
              Udźwig
            </Title>
            <Stack gap="xs">
              <Text size="sm" c="dimmed">
                <Tooltip
                  label={GAME_TOOLTIPS.obciazenie}
                  multiline
                  maw={460}
                  withArrow
                >
                  <Text span style={{ cursor: "help" }}>
                    Obciążenie
                  </Text>
                </Tooltip>
                : 1/5 STR + 1/10 STA + 1 (mały) / 3 (średni) / 5 (duży)
              </Text>
              <Badge size="lg" variant="light" color="blue">
                {currentLoad.toFixed(1)} / {maxLoad.toFixed(1)} j
              </Badge>
              <Text size="xs" c="dimmed">
                Z notatek: {notesLoad.toFixed(1)}j, z broni:{" "}
                {weaponsLoad.toFixed(1)}j
              </Text>
            </Stack>
          </Card>
        </Stack>
      </Grid.Col>
      <Grid.Col span={{ base: 12, lg: 6 }}>
        <Card withBorder padding="md" h="100%">
          <Title order={3} className="mb-4">
            Przedmioty i ekwipunek
          </Title>
          <Text size="sm" c="dimmed" className="mb-4">
            Prosta lista ekwipunku w formie notatki.
          </Text>
          <ItemsTable />
        </Card>
      </Grid.Col>
    </Grid>
  );
}
