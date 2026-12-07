/**
 * Why: every component of every characteristic in one editable grid (base, development, EQ, temporary).
 * Use in: the "Edytuj cechy" dialog of CharacteristicsTile. The page itself shows only totals.
 */
import { GAME_TOOLTIPS } from "@/lib/gameTooltips";
import { CHARACTERISTIC_UPGRADE_COSTS } from "@/lib/puSpending";
import { useMediaQuery } from "@/lib/useMediaQuery";
import { useCharacterStore } from "@/store/characterStore";
import { useDerivedCharacter } from "@/store/useDerivedCharacter";
import { CHARACTERISTICS, CHARACTERISTIC_NAMES } from "@/types/enums";
import {
  type LegendGridColumn,
  type LegendGridRow,
  LegendInputGrid,
  Stack,
  Text,
} from "@/ui";

const COLUMNS: LegendGridColumn[] = [
  { key: "base", label: "Baza", variant: "numeric" },
  {
    key: "bonus",
    label: "Bonus",
    variant: "numeric",
  },
  { key: "development", label: "Rozwój", variant: "numeric" },
  { key: "equipment", label: "EQ", variant: "numeric" },
  { key: "temporary", label: "Tymcz.", variant: "numeric" },
  {
    key: "total",
    label: "Łączna",
    variant: "priority",
    width: "56px",
  },
];

const CHARACTERISTIC_TOOLTIPS = {
  WS: GAME_TOOLTIPS.ws,
  BS: GAME_TOOLTIPS.bs,
  STR: GAME_TOOLTIPS.str,
  AGY: GAME_TOOLTIPS.agy,
  STA: GAME_TOOLTIPS.sta,
  INT: GAME_TOOLTIPS.int,
  SPT: GAME_TOOLTIPS.spt,
  PER: GAME_TOOLTIPS.per,
  CHA: GAME_TOOLTIPS.cha,
} as const;

export function CharacteristicsGrid() {
  const isMobile = useMediaQuery("(max-width: 48em)");
  const characteristics = useCharacterStore(
    (state) => state.character.characteristics,
  );
  const derived = useDerivedCharacter();
  const updateCharacteristic = useCharacterStore(
    (state) => state.updateCharacteristic,
  );

  const rows: LegendGridRow[] = CHARACTERISTICS.map((characteristicKey) => {
    const characteristic = characteristics[characteristicKey];
    // Engine values (#35): grants from the handbook (plus any hand-edited
    // part of an old save's bonus), so the row still adds up to the total.
    const total = derived.characteristics[characteristicKey].total;
    const bonus =
      total -
      characteristic.base -
      characteristic.development -
      characteristic.equipment -
      characteristic.temporary;
    const normalizeDevelopment = (value: number): number => {
      const clamped = Math.max(0, Math.min(20, Math.floor(value)));
      return Math.round(clamped / 5) * 5;
    };

    return {
      key: characteristicKey,
      legendCode: characteristicKey,
      legendName: isMobile
        ? undefined
        : CHARACTERISTIC_NAMES[characteristicKey],
      legendTooltip: CHARACTERISTIC_TOOLTIPS[characteristicKey],
      cells: {
        base: {
          value: characteristic.base,
          type: "number",
          ariaLabel: `${characteristicKey} baza`,
          onChange: (next) =>
            updateCharacteristic(characteristicKey, {
              base: Number(next) || 0,
            }),
        },
        bonus: {
          value: bonus,
          type: "number",
          readOnly: true,
          description: "Bonus Cech jest wyliczany automatycznie",
          state: "granted",
          ariaLabel: `${characteristicKey} bonus`,
        },
        development: {
          value: characteristic.development,
          type: "number",
          min: 0,
          max: 20,
          step: 5,
          description:
            "Rozwój Cech działa skokami po 5 i maksymalnie do 20 (4 ulepszenia).",
          ariaLabel: `${characteristicKey} rozwój`,
          onChange: (next) =>
            updateCharacteristic(characteristicKey, {
              development: Math.max(0, Math.floor(Number(next) || 0)),
            }),
          onBlur: (next) =>
            updateCharacteristic(characteristicKey, {
              development: normalizeDevelopment(Number(next) || 0),
            }),
        },
        equipment: {
          value: characteristic.equipment,
          type: "number",
          ariaLabel: `${characteristicKey} ekwipunek`,
          onChange: (next) =>
            updateCharacteristic(characteristicKey, {
              equipment: Number(next) || 0,
            }),
        },
        temporary: {
          value: characteristic.temporary,
          type: "number",
          ariaLabel: `${characteristicKey} tymczasowe`,
          onChange: (next) =>
            updateCharacteristic(characteristicKey, {
              temporary: Number(next) || 0,
            }),
        },
        total: {
          value: total,
          type: "number",
          readOnly: true,
        },
      },
    };
  });

  const characteristicCostCaption = CHARACTERISTIC_UPGRADE_COSTS.map(
    (cost, index) => `${(index + 1) * 5}: ${cost} PU`,
  ).join(" • ");

  return (
    <Stack gap={8}>
      <LegendInputGrid
        columns={COLUMNS}
        rows={rows}
        legendColumnWidth={isMobile ? "44px" : "110px"}
        minTableWidth={isMobile ? "0px" : "410px"}
      />
      <Text size="xs" color="muted">
        Rozwój cech (progi): {characteristicCostCaption}. Maksymalnie 20.
      </Text>
    </Stack>
  );
}
