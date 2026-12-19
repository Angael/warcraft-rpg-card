/**
 * Why: the backpack: one free-text page, edited in place, plus the alchemy stock kept by the Alchemy tab.
 * What the sheet reads in the text is highlighted (`lib/backpackNotes`): weights ("0,5 j", counted in the
 * load), formulas ("INT/15", "1/10 INT", "STR", shown as this character's number while reading) and item
 * bonuses ("+7 INT"). Notes never change the manual equipment totals edited from each inline badge.
 * Use in: EquipmentTab, BattleTab.
 */
import { AlchemyInventoryList } from "@/components/alchemy/AlchemyInventoryList";
import {
  FormulaBreakdown,
  useFormulaValues,
} from "@/components/shared/FormulaText";
import { type BackpackToken, parseBackpackNotes } from "@/lib/backpackNotes";
import type { FormulaValues } from "@/lib/formula";
import { useCharacterStore } from "@/store/characterStore";
import {
  Group,
  NumberStepper,
  PlainButton,
  Popover,
  Stack,
  Text,
  TextPad,
  type TextPadMark,
  UiTile,
} from "@/ui";
import {
  Backpack,
  ChevronDown,
  CircleDashed,
  NotebookPen,
  Pencil,
  Sigma,
} from "lucide-react";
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

// A save has one total per stat and no link between that total and individual items.
function BonusBadge({
  bonus,
  edit,
}: { bonus: Extract<BackpackToken, { kind: "bonus" }>; edit: () => void }) {
  const { token: stat, amount, label } = bonus;
  const noteOnly =
    stat === "MBB" || stat === "MBS" || stat === "SM" || stat === "LVL";
  const total = useCharacterStore(({ character }) => {
    if (stat === "UM") return character.abilities.bumBonusFromEquipment ?? 0;
    if (noteOnly) return null;
    return character.characteristics[stat].equipment;
  });
  const update = useCharacterStore((state) => state.updateCharacteristic);
  const setUm = useCharacterStore((state) => state.updateBumBonusFromEquipment);
  const entry = `${signed(amount)} ${stat}`;
  const Icon =
    total === null ? NotebookPen : total === 0 ? CircleDashed : Sigma;
  const tone =
    total === null || total === 0
      ? "neutral"
      : total > 0
        ? "success"
        : "danger";
  return (
    <Popover
      width={292}
      title={`${label} · ${entry}`}
      trigger={
        <PlainButton
          className={s.badge}
          aria-label={`${entry}, ${total === null ? "tylko notatka" : `łącznie z ekwipunku ${signed(total)}`}`}
        >
          <b>{entry}</b>
          <span data-tone={tone}>
            <Icon size={14} strokeWidth={2.25} aria-hidden />
            {total === null ? "Tylko notatka" : `Na karcie ${signed(total)}`}
            <ChevronDown size={12} aria-hidden />
          </span>
        </PlainButton>
      }
    >
      {(close) => (
        <Stack gap="sm">
          <Text size="sm">
            {total === null
              ? "To tylko notatka. Ten wpis nie zmienia poziomu umiejętności."
              : `Wpis ${entry} nie dolicza się automatycznie. Na karcie liczy się jedna suma dla ${stat} ze wszystkich używanych przedmiotów.`}
          </Text>
          {noteOnly ? null : (
            <Group justify="space-between" gap="xs">
              <Text size="sm" weight="semibold">
                Suma z ekwipunku
              </Text>
              <NumberStepper
                label={`${stat} ekwipunek`}
                value={total ?? 0}
                min={stat === "UM" ? 0 : undefined}
                onChange={(equipment) =>
                  stat === "UM" ? setUm(equipment) : update(stat, { equipment })
                }
              />
            </Group>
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
