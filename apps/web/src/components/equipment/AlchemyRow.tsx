/**
 * Why: a plant or potion of the handbook in the inventory. It looks like the other items, but its picture, name, weight
 * and text come from the handbook: a click on the name shows the text. The player has the count, a note and the place.
 * Use in: InventoryTile.
 */
import { AlchemyDescriptionText } from "@/components/alchemy/AlchemyDescriptionText";
import { type AlchemyItem, alchemyItem } from "@/domain/alchemy/alchemyItems";
import { BREWER_RULE, brewerRoll } from "@/domain/character/brewerStats";
import type { Bag } from "@/domain/companions/bags";
import { parseBackpackNotes } from "@/lib/backpackNotes";
import { decimal } from "@/lib/decimal";
import type { FormulaValues } from "@/lib/formula";
import { useCharacterStore } from "@/store/characterStore";
import type { GearItem } from "@/types/schemas";
import { IconButton, NumberStepper, PlainButton, TextPad } from "@/ui";
import {
  ChevronDown,
  FlaskRound,
  Leaf,
  NotebookPen,
  Trash2,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import s from "./AlchemyRow.module.css";
import { GearMove } from "./GearMove";
import { useRemoveGear } from "./useRemoveGear";

function AlchemyIcon({ kind, imageSrc }: AlchemyItem) {
  const [missing, setMissing] = useState(false);
  const Fallback = kind === "potion" ? FlaskRound : Leaf;
  return (
    <span className={s.icon}>
      {missing ? (
        <Fallback size={17} aria-hidden />
      ) : (
        <img src={imageSrc} alt="" onError={() => setMissing(true)} />
      )}
    </span>
  );
}

export function AlchemyRow({
  item,
  values,
  isNew = false,
  bags,
}: {
  item: GearItem;
  values: FormulaValues | null;
  /** Just added: scrolled into view and highlighted for a moment. */
  isNew?: boolean;
  bags: readonly Bag[];
}) {
  const updateGear = useCharacterStore((state) => state.updateGear);
  const [textOpen, setTextOpen] = useState(false);
  const [noteOpen, setNoteOpen] = useState(false);
  const row = useRef<HTMLLIElement>(null);
  const noteField = useRef<HTMLTextAreaElement>(null);
  const { id, name, notes } = item;
  const remove = useRemoveGear(item, name);

  useEffect(() => {
    if (isNew) row.current?.scrollIntoView({ block: "nearest" });
  }, [isNew]);

  const facts = alchemyItem(item.alchemyId ?? "");
  if (!facts) return null;
  const hasNote = notes.trim() !== "";
  const brewerCounts =
    textOpen && brewerRoll(item, parseBackpackNotes(facts.text, values));

  return (
    <li
      ref={row}
      className={s.row}
      data-new={isNew || undefined}
      data-empty={item.count === 0 || undefined}
    >
      <AlchemyIcon {...facts} />
      <PlainButton
        className={s.name}
        aria-expanded={textOpen}
        onClick={() => setTextOpen(!textOpen)}
      >
        {name}
        <ChevronDown size={14} aria-hidden />
      </PlainButton>
      <NumberStepper
        label={`Ilość: ${name}`}
        min={0}
        value={item.count}
        onChange={(count) => updateGear(id, { count })}
      />
      <span className={s.weight}>{decimal(facts.weight)} j</span>
      <div className={s.actions} data-movable={bags.length > 0 || undefined}>
        {hasNote ? null : (
          <IconButton
            size="sm"
            tooltip={noteOpen ? "Ukryj notatkę" : "Notatka"}
            aria-label={`Dodaj notatkę: ${name}`}
            aria-expanded={noteOpen}
            onClick={() => {
              setNoteOpen(!noteOpen);
              if (!noteOpen)
                requestAnimationFrame(() => noteField.current?.focus());
            }}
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
        {hasNote || noteOpen ? (
          <TextPad
            ref={noteField}
            variant="inline"
            className={s.note}
            label={`Notatka: ${name}`}
            hideLabel
            minRows={1}
            placeholder={
              facts.kind === "potion"
                ? "Np. od kogo i ile leczy"
                : "Np. od kogo i za ile"
            }
            value={notes}
            onChange={(next) => updateGear(id, { notes: next })}
          />
        ) : null}
        {textOpen ? (
          <div className={s.text}>
            <AlchemyDescriptionText text={facts.text} />
            {brewerCounts ? <p>{BREWER_RULE}</p> : null}
          </div>
        ) : null}
      </div>
    </li>
  );
}
