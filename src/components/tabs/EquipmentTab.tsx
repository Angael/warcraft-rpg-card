import { ArmorTable } from "@/components/ArmorTable";
import { ItemsTable } from "@/components/ItemsTable";
import { UiTile } from "@/components/UiTile";
import { WeaponsTable } from "@/components/WeaponsTable";
import { WeaponLoadoutPanel } from "@/components/weapons/WeaponLoadoutPanel";
import {
  calculateEncumbrance,
  sumInventoryWeightsFromNotes,
} from "@/lib/calculations";
import { GAME_TOOLTIPS } from "@/lib/gameTooltips";
import { useCharacterStore } from "@/store/characterStore";
import { Badge, Grid, NumberInput, Stack, Text, Tooltip } from "@mantine/core";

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
          <UiTile
            title="Uzbrojenie"
            description="Podgląd bieżącego arsenału i pełna lista broni."
            collapsible={false}
          >
            <Stack gap="md">
              <WeaponLoadoutPanel />
              <WeaponsTable />
            </Stack>
          </UiTile>

          <UiTile
            title="Zbroja"
            description="Stałe sloty: Głowa, Tułów, Ręce, Nogi. Suma pancerza sugeruje wartość pancerza w walce."
            collapsible={false}
          >
            <ArmorTable />
          </UiTile>

          <UiTile title="Waluta" collapsible={false}>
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
          </UiTile>

          <UiTile title="Udźwig" collapsible={false}>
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
          </UiTile>
        </Stack>
      </Grid.Col>
      <Grid.Col span={{ base: 12, lg: 6 }}>
        <UiTile
          title="Przedmioty i ekwipunek"
          description="Prosta lista ekwipunku w formie notatki."
          collapsible={false}
          h="100%"
        >
          <ItemsTable />
        </UiTile>
      </Grid.Col>
    </Grid>
  );
}
