import {
  type LegendGridColumn,
  type LegendGridRow,
  LegendInputGrid,
} from "@/components/ui/LegendInputGrid";
import { useCharacterStore } from "@/store/characterStore";
import { CHARACTERISTICS, CHARACTERISTIC_NAMES } from "@/types/enums";

const COLUMNS: LegendGridColumn[] = [
  { key: "base", label: "Baza" },
  { key: "bonus", label: "Bonus" },
  { key: "development", label: "Rozwój" },
  { key: "equipment", label: "EQ" },
  { key: "temporary", label: "Tymcz." },
  { key: "total", label: "Łączna" },
];

export function CharacteristicsGrid() {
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
      legendName: CHARACTERISTIC_NAMES[characteristicKey],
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

  return <LegendInputGrid columns={COLUMNS} rows={rows} />;
}
