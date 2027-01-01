/**
 * Why: adding an item starts with its name. While the player types, the type is guessed from the name, until they
 * choose one. Quantity, weight and bonuses may be typed along ("2x Lina 1 j"); a pasted description becomes
 * one item. Items the handbook knows are suggested, and a picked one brings its description, weight and numbers.
 * A plant or potion of the handbook joins the pieces the character already has.
 * Use in: InventoryTile.
 */
import { createGear, gearFromText } from "@/domain/character/gear";
import {
  type CatalogItem,
  gearFromCatalog,
  namedAlchemy,
} from "@/domain/character/gearCatalog";
import { useCharacterStore } from "@/store/characterStore";
import type { GearType } from "@/types/schemas";
import { Button, TextInput } from "@/ui";
import { Plus } from "lucide-react";
import { useRef, useState } from "react";
import s from "./GearAdd.module.css";
import { useGearSuggestions } from "./GearSuggestions";
import { GearTypeMenu } from "./GearTypeMenu";

export function GearAdd({ onAdded }: { onAdded: (id: string) => void }) {
  const addGear = useCharacterStore((state) => state.addGear);
  const addAlchemy = useCharacterStore((state) => state.addAlchemy);
  const [text, setText] = useState("");
  const [picked, setPicked] = useState<GearType | null>(null);
  const input = useRef<HTMLInputElement>(null);
  const guess = gearFromText(text);

  const add = (source: string, found?: CatalogItem) => {
    if (!source.trim()) {
      input.current?.focus();
      return;
    }
    const written = gearFromText(source);
    const known = found ?? namedAlchemy(written);
    const { type, ...read } = known ? gearFromCatalog(known, written) : written;
    if (read.alchemyId)
      onAdded(addAlchemy(read.alchemyId, read.count, read.notes));
    else {
      const item = createGear({
        ...read,
        name: read.name || "Nowy przedmiot",
        type: picked ?? type,
        ...(picked ? { typePicked: true } : {}),
      });
      addGear(item);
      onAdded(item.id);
    }
    setText("");
    setPicked(null);
    suggestions.close();
    input.current?.focus();
  };
  const suggestions = useGearSuggestions(guess, (found) => add(text, found));
  const { marked } = suggestions;

  return (
    <form
      className={s.form}
      onSubmit={(event) => {
        event.preventDefault();
        add(text, marked);
      }}
    >
      <GearTypeMenu
        withLabel
        type={picked ?? marked?.type ?? guess.type}
        slot={marked?.slot ?? guess.slot}
        onChange={(type) => {
          setPicked(type);
          requestAnimationFrame(() => input.current?.focus());
        }}
      />
      <TextInput
        {...suggestions.field}
        ref={(element) => {
          input.current = element;
          suggestions.setReference(element);
        }}
        className={s.input}
        size="sm"
        aria-label="Nazwa nowego przedmiotu"
        placeholder="Np. Miecz +2 STR"
        autoComplete="off"
        value={text}
        onChange={(event) => {
          setText(event.currentTarget.value);
          suggestions.reopen();
        }}
        onPaste={(event) => {
          const pasted = event.clipboardData.getData("text").trim();
          if (!pasted.includes("\n")) return;
          event.preventDefault();
          add(`${text} ${pasted}`.trim());
        }}
      />
      {suggestions.list}
      <Button
        type="submit"
        size="sm"
        variant="light"
        leftSection={<Plus size={15} />}
        // A press must not take the focus from the field: that closes the list and forgets the marked item.
        onMouseDown={(event) => event.preventDefault()}
      >
        Dodaj
      </Button>
    </form>
  );
}
