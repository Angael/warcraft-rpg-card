/**
 * Why: one item of the inventory. Every value is edited where it is shown: the fields look like text until they
 * get focus, so nothing opens and nothing moves. Bonuses written in the description are switches right where
 * they are written, and rolls that depend on the character show their result in place.
 * Use in: InventoryTile.
 */
import { FormulaBreakdown } from "@/components/shared/FormulaText";
import {
  inferArmorSlot,
  inferGearType,
  isOnCharacter,
  isWeapon,
} from "@/domain/character/gear";
import { targetsFor } from "@/domain/character/gearEffects";
import type { Bag } from "@/domain/companions/bags";
import { parseBackpackNotes } from "@/lib/backpackNotes";
import { type FormulaValues, resolveFormulas } from "@/lib/formula";
import { useCharacterStore } from "@/store/characterStore";
import { ARMOR_SLOTS, type GearItem, type GearType } from "@/types/schemas";
import {
  Button,
  IconButton,
  Menu,
  MenuItem,
  NumberInput,
  PlainButton,
  TextPad,
  type TextPadMark,
  Textarea,
  closeToast,
  showToast,
} from "@/ui";
import { ChevronDown, NotebookPen, Trash2 } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { GearBonus, SwitchChip } from "./GearBonus";
import { GearMove } from "./GearMove";
import s from "./GearRow.module.css";
import { GearTypeMenu } from "./GearTypeMenu";
import { ARMOR_SLOT_ICON } from "./gearTypes";

function SlotMenu({ item }: { item: GearItem }) {
  const [open, setOpen] = useState(false);
  const updateGear = useCharacterStore((state) => state.updateGear);
  return (
    <Menu
      opened={open}
      onChange={setOpen}
      width={140}
      offset={4}
      trigger={
        <PlainButton
          className={s.slot}
          aria-label={`Część ciała: ${item.slot}`}
        >
          {item.slot}
          <ChevronDown size={13} aria-hidden />
        </PlainButton>
      }
    >
      {ARMOR_SLOTS.map((slot) => {
        const Icon = ARMOR_SLOT_ICON[slot];
        return (
          <MenuItem
            key={slot}
            leftSection={<Icon size={16} />}
            onSelect={() => updateGear(item.id, { slot })}
          >
            {slot}
          </MenuItem>
        );
      })}
    </Menu>
  );
}

/** Bonuses are switches in the text; a roll that depends on the character shows its result. */
function noteMarks(
  item: GearItem,
  notes: string,
  values: FormulaValues | null,
): TextPadMark[] {
  return parseBackpackNotes(notes, values).flatMap((token): TextPadMark[] => {
    const range = { start: token.start, end: token.end };
    if (token.kind === "bonus")
      // In a mount's bags it gives nothing, so there is nothing to switch.
      return targetsFor(token).length && isOnCharacter(item)
        ? [
            {
              ...range,
              tone: "magic",
              control: () => <GearBonus item={item} bonus={token} inline />,
            },
          ]
        : [];
    // A bare "STR" in a sentence is not a roll.
    if (
      token.kind !== "formula" ||
      !/\d/.test(token.segment.text) ||
      token.segment.text === token.segment.result
    )
      return [];
    return [
      {
        ...range,
        tone: "accent",
        display: token.segment.result,
        tooltip: <FormulaBreakdown segment={token.segment} />,
      },
    ];
  });
}

/** Damage with the character's numbers: "1d6+1/20 STR" → "1d6+2". */
const damageResult = (damage: string, values: FormulaValues | null) =>
  values
    ? resolveFormulas(damage, values)
        .map((part) => (part.type === "text" ? part.text : part.result))
        .join("")
    : damage;

export function GearRow({
  item,
  values,
  isNew = false,
  bags = [],
}: {
  item: GearItem;
  values: FormulaValues | null;
  /** Just added: scrolled into view and highlighted for a moment. */
  isNew?: boolean;
  /** Mounts' bags the item can be moved between. */
  bags?: readonly Bag[];
}) {
  const updateGear = useCharacterStore((state) => state.updateGear);
  const removeGear = useCharacterStore((state) => state.removeGear);
  const [notesOpen, setNotesOpen] = useState(false);
  const [renaming, setRenaming] = useState(false);
  const row = useRef<HTMLLIElement>(null);
  const notesField = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (isNew) row.current?.scrollIntoView({ block: "nearest" });
  }, [isNew]);

  const { id, notes } = item;
  const name = item.name.trim() || "Przedmiot bez nazwy";
  const marks = useCallback(
    (text: string) => noteMarks(item, text, values),
    [item, values],
  );
  const showNotes = notes.trim() !== "" || notesOpen;

  const guess = inferGearType(item.name);
  const type =
    renaming && !item.typePicked && guess !== "other" ? guess : item.type;
  const setType = (next: GearType, typePicked?: boolean) =>
    updateGear(id, {
      type: next,
      ...(typePicked ? { typePicked } : {}),
      ...(next === "armor"
        ? {
            slot: item.slot ?? inferArmorSlot(item.name),
            armorValue: item.armorValue ?? 0,
          }
        : {}),
    });

  const openNotes = () => {
    setNotesOpen(true);
    requestAnimationFrame(() => notesField.current?.focus());
  };
  const remove = () => {
    const { gear } = useCharacterStore.getState().character;
    const index = gear.findIndex((other) => other.id === id);
    removeGear(id);
    const toast = `gear-removed-${id}`;
    showToast({
      id: toast,
      title: `Usunięto: ${name}`,
      autoClose: 8000,
      message: (
        <Button
          size="compact-sm"
          variant="light"
          onClick={() => {
            useCharacterStore.getState().addGear(item, index);
            closeToast(toast);
          }}
        >
          Cofnij
        </Button>
      ),
    });
  };

  const damage = item.damage ?? "";
  const result = damageResult(damage, values);

  return (
    <li ref={row} className={s.row} data-new={isNew || undefined}>
      <GearTypeMenu
        type={type}
        slot={item.slot ?? inferArmorSlot(item.name)}
        itemName={name}
        onChange={(next) => setType(next, true)}
      />
      <Textarea
        variant="plain"
        minRows={1}
        className={`${s.field} ${s.name}`}
        aria-label={`Nazwa: ${name}`}
        placeholder="Nazwa przedmiotu"
        spellCheck={false}
        value={item.name}
        onFocus={() => setRenaming(true)}
        onBlur={() => {
          setRenaming(false);
          if (type !== item.type) setType(type);
        }}
        onChange={(event) =>
          updateGear(id, {
            name: event.currentTarget.value.replace(/\s*\n\s*/g, " "),
          })
        }
        onKeyDown={(event) => {
          if (event.key !== "Enter") return;
          event.preventDefault();
          event.currentTarget.blur();
        }}
      />
      <label className={s.number} data-empty={item.count === 1 || undefined}>
        <span aria-hidden>×</span>
        <NumberInput
          variant="inline"
          aria-label={`Ilość: ${name}`}
          min={0}
          value={item.count}
          onChange={(count) => updateGear(id, { count })}
        />
      </label>
      <label className={s.number} data-empty={item.weight === 0 || undefined}>
        <NumberInput
          variant="inline"
          aria-label={`Waga sztuki: ${name}`}
          min={0}
          step={0.1}
          decimals={3}
          value={item.weight}
          onChange={(weight) => updateGear(id, { weight })}
        />
        <span aria-hidden>j</span>
      </label>
      <div className={s.actions} data-movable={bags.length > 0 || undefined}>
        {notes.trim() ? null : (
          <IconButton
            size="sm"
            tooltip={notesOpen ? "Ukryj opis" : "Opis i premie"}
            aria-label={`Opis i premie: ${name}`}
            aria-expanded={notesOpen}
            onClick={notesOpen ? () => setNotesOpen(false) : openNotes}
          >
            <NotebookPen size={15} />
          </IconButton>
        )}
        <GearMove item={item} name={name} bags={bags} />
        <IconButton
          size="sm"
          tooltip="Usuń"
          aria-label={`Usuń: ${name}`}
          onClick={remove}
        >
          <Trash2 size={15} />
        </IconButton>
      </div>
      <div className={s.details}>
        {isWeapon(item.type) && (item.type !== "shield" || damage) ? (
          <div className={s.facts}>
            <small>Obrażenia</small>
            <Textarea
              variant="plain"
              minRows={1}
              className={`${s.field} ${s.damage}`}
              aria-label={`Obrażenia: ${name}`}
              placeholder="np. 1d6+1/20 STR"
              spellCheck={false}
              value={damage}
              onChange={(event) =>
                updateGear(id, {
                  damage: event.currentTarget.value.replaceAll("\n", ""),
                })
              }
            />
            {result !== damage ? <b>= {result}</b> : null}
          </div>
        ) : null}

        {item.type === "armor" ? (
          <div className={s.facts}>
            {isOnCharacter(item) ? (
              <SwitchChip
                label="Na sobie"
                enabled={!item.stowed}
                onToggle={() => updateGear(id, { stowed: !item.stowed })}
              />
            ) : null}
            <SlotMenu item={item} />
            <label className={s.number}>
              <small>Pancerz</small>
              <NumberInput
                variant="inline"
                aria-label={`Pancerz: ${name}`}
                min={0}
                step={0.5}
                decimals={2}
                value={item.armorValue ?? 0}
                onChange={(armorValue) => updateGear(id, { armorValue })}
              />
            </label>
          </div>
        ) : null}

        {showNotes ? (
          <TextPad
            ref={notesField}
            variant="inline"
            className={`${s.field} ${s.notes}`}
            label={`Opis: ${name}`}
            hideLabel
            minRows={1}
            placeholder="Opis albo premia, np. +2 STR"
            value={notes}
            marks={marks}
            onChange={(next, caret) => updateGear(id, { notes: next }, caret)}
          />
        ) : null}
      </div>
    </li>
  );
}
