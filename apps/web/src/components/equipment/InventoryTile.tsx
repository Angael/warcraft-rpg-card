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
import { Backpack, Pencil } from "lucide-react";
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
  const hint =
    total === null
      ? "Tylko notatka"
      : `Wpis nie dolicza się automatycznie. Łącznie z ekwipunku: ${signed(total)} ${stat}.`;
  return (
    <Popover
      width={292}
      title={`${label} · ${entry}`}
      trigger={
        <PlainButton
          className={s.badge}
          title={hint}
          aria-label={`${entry}, ${total === null ? "tylko notatka" : `łącznie z ekwipunku ${signed(total)}`}`}
        >
          {entry}
          <Pencil size={11} aria-hidden />
        </PlainButton>
      }
    >
      {(close) => (
        <Stack gap="sm">
          <Text size="sm">
            {total === null
              ? "To tylko notatka. Ten wpis nie zmienia poziomu umiejętności."
              : `Ten wpis nie dolicza się automatycznie. Ustaw łączny bonus do ${stat} ze wszystkich przedmiotów.`}
          </Text>
          {noteOnly ? null : (
            <Group justify="space-between" gap="xs">
              <Text size="sm" weight="semibold">
                Łącznie na karcie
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
