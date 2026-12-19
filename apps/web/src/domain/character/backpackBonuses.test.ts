import { createDefaultLoadedCharacter } from "@/domain/save/persist";
import { refreshDerivedFields } from "@/domain/save/saveV2";
// Backpack switches must follow intact tokens without changing the saved note or manual equipment.
import { calculateUM } from "@/lib/calculations";
import { expect, it } from "vitest";
import {
  backpackTotal,
  setBackpackBonus,
  updateInventoryNotes,
} from "./backpackBonuses";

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
