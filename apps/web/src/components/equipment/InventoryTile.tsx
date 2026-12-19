import { AlchemyInventoryList } from "@/components/alchemy/AlchemyInventoryList";
import {
  FormulaBreakdown,
  useFormulaValues,
} from "@/components/shared/FormulaText";
/**
 * Why: the backpack: one free-text page, edited in place, plus the alchemy stock kept by the Alchemy tab.
 * What the sheet reads in the text is highlighted (`lib/backpackNotes`): weights ("0,5 j", counted in the
 * load), formulas ("INT/15", "1/10 INT", "STR", shown as this character's number while reading) and item
 * bonuses ("+7 INT"). Only explicitly enabled entries contribute to equipment.
 * Use in: EquipmentTab, BattleTab.
 */
import { backpackModifier } from "@/domain/character/backpackBonuses";
import { type BackpackToken, parseBackpackNotes } from "@/lib/backpackNotes";
import type { FormulaValues } from "@/lib/formula";
import { useCharacterStore } from "@/store/characterStore";
import {
  PlainButton,
  Popover,
  Stack,
  Switch,
  Text,
  TextPad,
  type TextPadMark,
  UiTile,
} from "@/ui";
import { Backpack, Check, ChevronDown, Pencil } from "lucide-react";
import { useCallback } from "react";
import s from "./InventoryTile.module.css";

const decimal = (n: number) => String(n).replace(".", ",");

function backpackMarks(
  notes: string,
  values: FormulaValues | null,
): TextPadMark[] {
  return parseBackpackNotes(notes, values).map((token): TextPadMark => {
    const range = { start: token.start, end: token.end };
    if (token.kind === "weight")
      return {
        ...range,
        tone: "info",
        tooltip: `Waga ${decimal(token.weight)} j, liczona do obciążenia`,
      };
    if (token.kind === "bonus")
      return {
        ...range,
        tone: "magic",
        control: (edit) => <BonusBadge bonus={token} edit={edit} />,
      };
    return {
      ...range,
      tone: "accent",
      display: token.segment.result,
      tooltip: <FormulaBreakdown segment={token.segment} />,
    };
  });
}

const signed = (n: number) => (n > 0 ? `+${n}` : String(n));

function BonusBadge({
  bonus,
  edit,
}: { bonus: Extract<BackpackToken, { kind: "bonus" }>; edit: () => void }) {
  const { token: stat, amount, label } = bonus;
  const modifier = backpackModifier(bonus);
  const enabled = useCharacterStore(
    (state) =>
      state.character.modifiers?.some((m) => m.id === modifier?.id) ?? false,
  );
  const setBonus = useCharacterStore((state) => state.setBackpackBonus);
  const entry = `${signed(amount)} ${stat}`;
  const action = `${amount < 0 ? "Odejmij" : "Dolicz"} ${Math.abs(amount)} ${amount < 0 ? "od" : "do"} aktualnej wartości ${stat}`;
  const status = !modifier
    ? "tylko notatka"
    : enabled
      ? "włączony"
      : "wyłączony";
  return (
    <Popover
      width={292}
      title={`${label} · ${entry}`}
      trigger={
        <PlainButton
          className={s.badge}
          data-active={enabled || undefined}
          title={modifier ? `${entry} — ${status}` : "Tylko notatka"}
          aria-label={`${entry}, ${status}`}
        >
          {enabled && <Check size={13} strokeWidth={3} aria-hidden />}
          {entry}
          <ChevronDown size={12} aria-hidden />
        </PlainButton>
      }
    >
      {(close) => (
        <Stack gap="sm">
          {modifier ? (
            <Switch
              checked={enabled}
              onChange={(event) =>
                setBonus(bonus.start, event.currentTarget.checked)
              }
              label={action}
            />
          ) : (
            <Text size="sm">Tylko notatka</Text>
          )}
          <PlainButton
            className={s.edit}
            onClick={() => {
              close();
              edit();
            }}
          >
            <Pencil size={13} aria-hidden />
            Edytuj wpis w plecaku
          </PlainButton>
        </Stack>
      )}
    </Popover>
  );
}

export function InventoryTile() {
  const inventoryNotes = useCharacterStore(
    (state) => state.character.equipment.inventoryNotes,
  );
  const updateInventoryNotes = useCharacterStore(
    (state) => state.updateInventoryNotes,
  );
  const values = useFormulaValues();
  const marks = useCallback(
    (notes: string) => backpackMarks(notes, values),
    [values],
  );

  return (
    <UiTile
      title="Plecak"
      titleIcon={<Backpack size={18} />}
      collapsible={false}
    >
      <Stack gap="sm">
        <TextPad
          label="Przedmioty i ekwipunek"
          hideLabel
          placeholder="Przedmioty, zasoby, notatki… Waga wpisana jako „0,5 j” liczy się do obciążenia; „INT/15” albo „1/10 INT” pokaże wynik."
          minRows={6}
          value={inventoryNotes}
          onChange={updateInventoryNotes}
          marks={marks}
        />
        <AlchemyInventoryList />
      </Stack>
    </UiTile>
  );
}
