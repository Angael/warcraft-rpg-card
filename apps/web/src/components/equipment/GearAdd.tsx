/**
 * Why: adding an item starts with its name. While the player types, the type is guessed from the name, until they
 * choose one. Quantity, weight and bonuses may be typed along ("2x Lina 1 j"); a pasted description becomes
 * one item.
 * Use in: InventoryTile.
 */
import { createGear, gearFromText } from "@/domain/character/gear";
import { useCharacterStore } from "@/store/characterStore";
import type { GearType } from "@/types/schemas";
import { Button, TextInput } from "@/ui";
import { Plus } from "lucide-react";
import { useRef, useState } from "react";
import s from "./GearAdd.module.css";
import { GearTypeMenu } from "./GearTypeMenu";

export function GearAdd({ onAdded }: { onAdded: (id: string) => void }) {
  const addGear = useCharacterStore((state) => state.addGear);
  const [text, setText] = useState("");
  const [picked, setPicked] = useState<GearType | null>(null);
  const input = useRef<HTMLInputElement>(null);
  const guess = gearFromText(text);

  const add = (source: string) => {
    if (!source.trim()) {
      input.current?.focus();
      return;
    }
    const { type, ...read } = gearFromText(source);
    const item = createGear({
      ...read,
      name: read.name || "Nowy przedmiot",
      type: picked ?? type,
      ...(picked ? { typePicked: true } : {}),
    });
    addGear(item);
    onAdded(item.id);
    setText("");
    setPicked(null);
    input.current?.focus();
  };

  return (
    <form
      className={s.form}
      onSubmit={(event) => {
        event.preventDefault();
        add(text);
      }}
    >
      <GearTypeMenu
        withLabel
        type={picked ?? guess.type}
        slot={guess.slot}
        onChange={(type) => {
          setPicked(type);
          requestAnimationFrame(() => input.current?.focus());
        }}
      />
      <TextInput
        ref={input}
        className={s.input}
        size="sm"
        aria-label="Nazwa nowego przedmiotu"
        placeholder="Np. Miecz +2 STR"
        autoComplete="off"
        value={text}
        onChange={(event) => setText(event.currentTarget.value)}
        onPaste={(event) => {
          const pasted = event.clipboardData.getData("text").trim();
          if (!pasted.includes("\n")) return;
          event.preventDefault();
          add(`${text} ${pasted}`.trim());
        }}
      />
      <Button
        type="submit"
        size="sm"
        variant="light"
        leftSection={<Plus size={15} />}
      >
        Dodaj
      </Button>
    </form>
  );
}
