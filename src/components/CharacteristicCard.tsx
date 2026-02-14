import {
  type LegendGridColumn,
  type LegendGridRow,
  LegendInputGrid,
} from "@/components/ui/LegendInputGrid";
import { useCharacterStore } from "@/store/characterStore";
import type { Characteristic } from "@/types/enums";
import { memo } from "react";

interface CharacteristicCardProps {
  charKey: Characteristic;
  name: string;
}

const COLUMNS: LegendGridColumn[] = [
  { key: "base", label: "Baza" },
  {
    key: "bonus",
    label: "Bonus",
    style: {
      headerBackgroundToken: "var(--mantine-color-cyan-1)",
      headerColorToken: "var(--mantine-color-cyan-9)",
      cellColorToken: "var(--mantine-color-cyan-8)",
      cellFontWeightToken: "700",
    },
  },
  { key: "development", label: "Rozwój" },
  { key: "equipment", label: "EQ" },
  { key: "temporary", label: "Tymcz." },
  {
    key: "total",
    label: "Łączna",
    style: {
      headerBackgroundToken: "var(--mantine-color-blue-1)",
      headerColorToken: "var(--mantine-color-blue-9)",
      readOnlyBackgroundToken: "var(--mantine-color-blue-0)",
      readOnlyColorToken: "var(--mantine-color-blue-9)",
      readOnlyFontWeightToken: "800",
    },
  },
];

export const CharacteristicCard = memo(function CharacteristicCard({
  charKey,
  name,
}: CharacteristicCardProps) {
  const value = useCharacterStore(
    (state) => state.character.characteristics[charKey],
  );
  const total = useCharacterStore((state) =>
    state.getCharacteristicTotal(charKey),
  );
  const updateCharacteristic = useCharacterStore(
    (state) => state.updateCharacteristic,
  );

  const rows: LegendGridRow[] = [
    {
      key: charKey,
      legendCode: charKey,
      legendName: name,
      cells: {
        base: {
          value: value.base,
          type: "number",
          ariaLabel: `${charKey} baza`,
          onChange: (next) =>
            updateCharacteristic(charKey, { base: Number(next) || 0 }),
        },
        bonus: {
          value: value.bonus,
          type: "number",
          ariaLabel: `${charKey} bonus`,
          onChange: (next) =>
            updateCharacteristic(charKey, { bonus: Number(next) || 0 }),
        },
        development: {
          value: value.development,
          type: "number",
          ariaLabel: `${charKey} rozwój`,
          onChange: (next) =>
            updateCharacteristic(charKey, { development: Number(next) || 0 }),
        },
        equipment: {
          value: value.equipment,
          type: "number",
          ariaLabel: `${charKey} ekwipunek`,
          onChange: (next) =>
            updateCharacteristic(charKey, { equipment: Number(next) || 0 }),
        },
        temporary: {
          value: value.temporary,
          type: "number",
          ariaLabel: `${charKey} tymczasowe`,
          onChange: (next) =>
            updateCharacteristic(charKey, { temporary: Number(next) || 0 }),
        },
        total: {
          value: total,
          type: "number",
          readOnly: true,
        },
      },
    },
  ];

  return <LegendInputGrid columns={COLUMNS} rows={rows} />;
});
