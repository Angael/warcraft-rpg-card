import { ArmorTable } from "@/components/ArmorTable";
import { ItemsTable } from "@/components/ItemsTable";
import { WeaponLoadoutPanel } from "@/components/weapons/WeaponLoadoutPanel";
import { calculateAlchemyStockWeight } from "@/lib/alchemy/engine";
import {
  calculateEncumbrance,
  sumInventoryWeightsFromNotes,
} from "@/lib/calculations";
import { GAME_TOOLTIPS } from "@/lib/gameTooltips";
import { getSkillRankByKey } from "@/lib/skillReferenceData";
import { useCharacterStore } from "@/store/characterStore";
import { useDerivedCharacter } from "@/store/useDerivedCharacter";
import { Badge, Button, Group, Stack, Text, Tooltip, UiTile } from "@/ui";
import { Grid, Modal, NumberInput } from "@mantine/core";
import { Backpack, Coins, Shield, Sword, Weight } from "lucide-react";
import { useState } from "react";

export function EquipmentTab() {
  const currency = useCharacterStore(
    (state) => state.character.equipment.currency,
  );
  const inventoryNotes = useCharacterStore(
    (state) => state.character.equipment.inventoryNotes,
  );
  const weapons = useCharacterStore((state) => state.character.weapons);
  const alchemy = useCharacterStore((state) => state.character.alchemy);
  const size = useCharacterStore(
    (state) => state.character.physicalAttributes.size,
  );
  const getCharacteristicTotal = useCharacterStore(
    (state) => state.getCharacteristicTotal,
  );
  const athleticsRank = getSkillRankByKey(
    useDerivedCharacter().skillRanks,
    "skill:atletyka",
  );
  const updateCurrency = useCharacterStore((state) => state.updateCurrency);
  const [isCurrencyModalOpen, setIsCurrencyModalOpen] = useState(false);
  const [addedGold, setAddedGold] = useState(0);
  const [addedSilver, setAddedSilver] = useState(0);
  const [addedCopper, setAddedCopper] = useState(0);
  const str = getCharacteristicTotal("STR");
  const sta = getCharacteristicTotal("STA");
  const normalizedSize =
    size === "Mały" || size === "Średni" || size === "Duży" ? size : "Średni";
  const maxLoad = calculateEncumbrance(str, sta, normalizedSize, athleticsRank);
  const notesLoad = sumInventoryWeightsFromNotes(inventoryNotes);
  const weaponsLoad =
    Math.round(
      weapons.reduce((sum, weapon) => sum + weapon.weight * weapon.count, 0) *
        10,
    ) / 10;
  const alchemyLoad = calculateAlchemyStockWeight(alchemy);
  const currentLoad =
    Math.round((notesLoad + weaponsLoad + alchemyLoad) * 10) / 10;

  const openCurrencyModal = () => {
    setAddedGold(0);
    setAddedSilver(0);
    setAddedCopper(0);
    setIsCurrencyModalOpen(true);
  };

  const getCurrencyAdjustment = () => ({
    gold: Math.max(0, Math.floor(addedGold)),
    silver: Math.max(0, Math.floor(addedSilver)),
    copper: Math.max(0, Math.floor(addedCopper)),
  });

  const handleAdjustCurrency = (direction: 1 | -1) => {
    const adjustment = getCurrencyAdjustment();

    updateCurrency({
      gold: Math.max(0, currency.gold + direction * adjustment.gold),
      silver: Math.max(0, currency.silver + direction * adjustment.silver),
      copper: Math.max(0, currency.copper + direction * adjustment.copper),
    });
    setIsCurrencyModalOpen(false);
  };

  return (
    <>
      <Grid gutter="lg">
        <Grid.Col span={{ base: 12, lg: 6 }}>
          <Stack gap="lg">
            <UiTile
              title="Zbroja"
              titleIcon={<Shield size={18} />}
              description="Stałe sloty: Głowa, Tułów, Ręce, Nogi. Suma pancerza sugeruje wartość pancerza w walce."
              collapsible={false}
            >
              <ArmorTable />
            </UiTile>

            <UiTile
              title="Waluta"
              titleIcon={<Coins size={18} />}
              collapsible={false}
              rightSection={
                <Button
                  size="compact-xs"
                  variant="subtle"
                  onClick={openCurrencyModal}
                >
                  Dodaj
                </Button>
              }
            >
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

            <UiTile
              title="Obciążenie"
              titleIcon={<Weight size={18} />}
              collapsible={false}
            >
              <Stack gap="xs">
                <Text size="sm" color="muted">
                  <Tooltip label={GAME_TOOLTIPS.obciazenie} width={460}>
                    <Text as="span" style={{ cursor: "help" }}>
                      Obciążenie
                    </Text>
                  </Tooltip>
                  : 1/5 STR + 1/10 STA + 1 (mały) / 3 (średni) / 5 (duży)
                </Text>
                <Badge size="lg" variant="light" tone="info">
                  {currentLoad.toFixed(1)} / {maxLoad.toFixed(1)} j
                </Badge>
                <Text size="xs" color="muted">
                  Z notatek: {notesLoad.toFixed(1)}j, z broni:{" "}
                  {weaponsLoad.toFixed(1)}j
                </Text>
              </Stack>
            </UiTile>
          </Stack>
        </Grid.Col>
        <Grid.Col span={{ base: 12, lg: 6 }}>
          <Stack gap="lg">
            <UiTile
              title="Uzbrojenie"
              titleIcon={<Sword size={18} />}
              description="Wybierz broń i zarządzaj jej szczegółami."
              collapsible={false}
            >
              <WeaponLoadoutPanel />
            </UiTile>

            <UiTile
              title="Przedmioty i ekwipunek"
              titleIcon={<Backpack size={18} />}
              description="Prosta lista ekwipunku w formie notatki."
              collapsible={false}
            >
              <ItemsTable />
            </UiTile>
          </Stack>
        </Grid.Col>
      </Grid>

      <Modal
        opened={isCurrencyModalOpen}
        onClose={() => setIsCurrencyModalOpen(false)}
        title="Zmień walutę"
        centered
      >
        <Stack gap="sm">
          <NumberInput
            label="Złoto"
            min={0}
            step={1}
            allowDecimal={false}
            value={addedGold}
            onChange={(value) => setAddedGold(Math.max(0, Number(value) || 0))}
          />
          <NumberInput
            label="Srebro"
            min={0}
            step={1}
            allowDecimal={false}
            value={addedSilver}
            onChange={(value) =>
              setAddedSilver(Math.max(0, Number(value) || 0))
            }
          />
          <NumberInput
            label="Miedź"
            min={0}
            step={1}
            allowDecimal={false}
            value={addedCopper}
            onChange={(value) =>
              setAddedCopper(Math.max(0, Number(value) || 0))
            }
          />
          <Group justify="flex-end">
            <Button variant="default" onClick={() => handleAdjustCurrency(-1)}>
              Odejmij
            </Button>
            <Button onClick={() => handleAdjustCurrency(1)}>Dodaj</Button>
          </Group>
        </Stack>
      </Modal>
    </>
  );
}
