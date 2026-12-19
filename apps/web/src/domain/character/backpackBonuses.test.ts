// Check that equipment switches survive edits and reloads without storing derived totals.
import { deriveCharacter } from "@/domain/engine/characterDerived";
import { createDefaultLoadedCharacter } from "@/domain/save/persist";
import {
  characterFromSave,
  refreshDerivedFields,
  toSave,
} from "@/domain/save/saveV2";
import { calculateUM } from "@/lib/calculations";
import { CHARACTERISTICS } from "@/types/enums";
import { expect, it } from "vitest";
import {
  backpackTotal,
  setBackpackBonus,
  updateInventoryNotes,
} from "./backpackBonuses";
import { removeWeapon } from "./mutations";

it("keeps duplicate lines independent when inserting or deleting at the caret", () => {
  const line = "Pas +2 INT\n";
  const first = updateInventoryNotes(createDefaultLoadedCharacter(), line);
  const on = setBackpackBonus(first, 4, true);
  const copy = updateInventoryNotes(on, line + line, line.length);
  expect(backpackTotal(copy, "INT")).toBe(2);
  expect(backpackTotal(updateInventoryNotes(copy, line, 0), "INT")).toBe(2);
  expect(
    backpackTotal(updateInventoryNotes(copy, line, line.length), "INT"),
  ).toBe(0);
  const both = setBackpackBonus(copy, 4, true);
  expect(refreshDerivedFields(both).characteristics.INT.equipment).toBe(4);
  expect(backpackTotal(setBackpackBonus(both, 4, true), "INT")).toBe(4);
  expect(
    backpackTotal(updateInventoryNotes(both, `Pas +9 INT\n${line}`, 6), "INT"),
  ).toBe(2);
  expect(backpackTotal(updateInventoryNotes(both, "", 0), "INT")).toBe(0);
});

it("applies penalties and UM independently and clears a bonus absorbed into a formula", () => {
  const notes = "-2 STR, +3 UM";
  const initial = updateInventoryNotes(createDefaultLoadedCharacter(), notes);
  const on = setBackpackBonus(setBackpackBonus(initial, 0, true), 8, true);
  expect(refreshDerivedFields(on).characteristics.STR.equipment).toBe(-2);
  expect(backpackTotal(on, "UM")).toBe(3);
  expect(calculateUM(20, 1, 2, backpackTotal(on, "UM"))).toBe(35);
  expect(on.equipment.inventoryNotes).toBe(notes);
  const changed = updateInventoryNotes(on, `STA ${notes}`, 4);
  expect(backpackTotal(changed, "STR")).toBe(0);
  expect(backpackTotal(changed, "UM")).toBe(3);
  expect(backpackTotal(setBackpackBonus(changed, 12, false), "UM")).toBe(0);
});

it("derives weapon bonuses once and drops them with their weapon", () => {
  const base = createDefaultLoadedCharacter();
  const notes = '+4 do wszystkich statystyk\n+2 do "Szybkości"';
  const w = {
    name: "Kosa",
    type: "melee" as const,
    weight: 1,
    count: 1,
    damage: "",
    notes,
    hitModifier: 0,
  };
  base.weapons = [w, w];
  const active = setBackpackBonus(
    setBackpackBonus(base, 0, true, 1),
    notes.indexOf("+2"),
    true,
    1,
  );
  const save = toSave(active);
  expect(save.modifiers).toEqual(toSave(base).modifiers);
  const reloaded = characterFromSave(save);
  for (const stat of CHARACTERISTICS)
    expect(reloaded.characteristics[stat].equipment).toBe(4);
  expect(deriveCharacter(reloaded).speed.total).toBe(
    deriveCharacter(base).speed.total + 2,
  );
  const shifted = removeWeapon(reloaded, 0);
  expect(backpackTotal(shifted, "STR")).toBe(4);
  expect(backpackTotal(removeWeapon(shifted, 0), "STR")).toBe(0);
});
