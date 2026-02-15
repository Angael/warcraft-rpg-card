import {
  type LegendGridColumn,
  type LegendGridRow,
  LegendInputGrid,
} from "@/components/ui/LegendInputGrid";
import { GAME_TOOLTIPS } from "@/lib/gameTooltips";
import { useCharacterStore } from "@/store/characterStore";
import type { Characteristic } from "@/types/enums";
import { useMediaQuery } from "@mantine/hooks";
import { memo } from "react";

interface CharacteristicCardProps {
  charKey: Characteristic;
  name: string;
}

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

const CHARACTERISTIC_TOOLTIPS: Record<Characteristic, string> = {
  WS: GAME_TOOLTIPS.ws,
  BS: GAME_TOOLTIPS.bs,
  STR: GAME_TOOLTIPS.str,
  AGY: GAME_TOOLTIPS.agy,
  STA: GAME_TOOLTIPS.sta,
  INT: GAME_TOOLTIPS.int,
  SPT: GAME_TOOLTIPS.spt,
  PER: GAME_TOOLTIPS.per,
  CHA: GAME_TOOLTIPS.cha,
};

export const CharacteristicCard = memo(function CharacteristicCard({
  charKey,
  name,
}: CharacteristicCardProps) {
  const isMobile = useMediaQuery("(max-width: 48em)");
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
      legendName: isMobile ? undefined : name,
      legendTooltip: CHARACTERISTIC_TOOLTIPS[charKey],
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

  return (
    <LegendInputGrid
      columns={COLUMNS}
      rows={rows}
      density="responsive"
      legendColumnWidth="96px"
      minTableWidth="480px"
    />
  );
});
