import {
  type LegendGridColumn,
  type LegendGridRow,
  LegendInputGrid,
} from "@/components/ui/LegendInputGrid";
import { GAME_TOOLTIPS } from "@/lib/gameTooltips";
import { useCharacterStore } from "@/store/characterStore";
import { CHARACTERISTICS, CHARACTERISTIC_NAMES } from "@/types/enums";
import { useMediaQuery } from "@mantine/hooks";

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
    width: "76px",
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
  const getCharacteristicTotal = useCharacterStore(
    (state) => state.getCharacteristicTotal,
  );
  const updateCharacteristic = useCharacterStore(
    (state) => state.updateCharacteristic,
  );

  const rows: LegendGridRow[] = CHARACTERISTICS.map((characteristicKey) => {
    const characteristic = characteristics[characteristicKey];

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
          value: characteristic.bonus,
          type: "number",
          ariaLabel: `${characteristicKey} bonus`,
          onChange: (next) =>
            updateCharacteristic(characteristicKey, {
              bonus: Number(next) || 0,
            }),
        },
        development: {
          value: characteristic.development,
          type: "number",
          ariaLabel: `${characteristicKey} rozwój`,
          onChange: (next) =>
            updateCharacteristic(characteristicKey, {
              development: Number(next) || 0,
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
          value: getCharacteristicTotal(characteristicKey),
          type: "number",
          readOnly: true,
        },
      },
    };
  });

  return (
    <LegendInputGrid
      columns={COLUMNS}
      rows={rows}
      density="responsive"
      legendColumnWidth="96px"
      minTableWidth="480px"
    />
  );
}
