/**
 * Why: one item of the inventory. Every value is edited where it is shown: the fields look like text until they
 * get focus, so nothing opens and nothing moves. Bonuses found in the description are switches above it, and
 * rolls that depend on the character are shown with their result.
 * Use in: InventoryTile.
 */
import { FormulaBreakdown } from "@/components/shared/FormulaText";
import {
  inferArmorSlot,
  inferGearType,
  isWeapon,
} from "@/domain/character/gear";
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
  Textarea,
  Tooltip,
  closeToast,
  showToast,
} from "@/ui";
import { ChevronDown, NotebookPen, Trash2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { GearBonus, SwitchChip } from "./GearBonus";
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
  isNew,
}: {
  item: GearItem;
  values: FormulaValues | null;
  /** Just added: scrolled into view and highlighted for a moment. */
  isNew: boolean;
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
  const tokens = parseBackpackNotes(notes, values);
  const bonuses = tokens.filter((token) => token.kind === "bonus");
  // A bare "STR" in a sentence is not a roll.
  const rolls = tokens.filter(
    (token) =>
      token.kind === "formula" &&
      /\d/.test(token.segment.text) &&
      token.segment.text !== token.segment.result,
  );
  // "+2 INT, +2 SPT" is already told by its switches.
  const prose = bonuses
    .reduceRight((text, b) => text.slice(0, b.start) + text.slice(b.end), notes)
    .match(/[\p{L}\d]/u);
  const showNotes = Boolean(prose) || notesOpen;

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
      <div className={s.actions}>
        {prose ? null : (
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
            <SwitchChip
              label="Na sobie"
              enabled={!item.stowed}
              onToggle={() => updateGear(id, { stowed: !item.stowed })}
            />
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

        {bonuses.length + rolls.length > 0 ? (
          <div className={s.effects}>
            {bonuses.map((bonus) => (
              <GearBonus key={bonus.start} item={item} bonus={bonus} />
            ))}
            {rolls.map((roll) =>
              roll.kind === "formula" ? (
                <Tooltip
                  key={roll.start}
                  content={<FormulaBreakdown segment={roll.segment} />}
                >
                  <span className={s.roll}>
                    {roll.segment.text} = <b>{roll.segment.result}</b>
                  </span>
                </Tooltip>
              ) : null,
            )}
          </div>
        ) : null}

        {showNotes ? (
          <Textarea
            ref={notesField}
            variant="plain"
            minRows={1}
            className={`${s.field} ${s.notes}`}
            aria-label={`Opis: ${name}`}
            placeholder="Opis albo premia, np. +2 STR"
            spellCheck={false}
            value={notes}
            onChange={({ currentTarget }) =>
              updateGear(
                id,
                { notes: currentTarget.value },
                currentTarget.selectionStart,
              )
            }
          />
        ) : null}
      </div>
    </li>
  );
}
