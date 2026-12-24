// Check that bonus switches survive edits and reloads without storing derived totals.
import { deriveCharacter } from "@/domain/engine/characterDerived";
import { createDefaultLoadedCharacter } from "@/domain/save/persist";
import {
  characterFromSave,
  refreshDerivedFields,
  toSave,
} from "@/domain/save/saveV2";
import type { Character } from "@/types/character";
import { CHARACTERISTICS, type Characteristic } from "@/types/enums";
import { expect, it } from "vitest";
import { createGear } from "./gear";
import { equipmentModifiers } from "./gearEffects";
import { removeGear, setGearBonus, updateGear } from "./mutations";

const withNotes = (notes: string, enabledBonuses?: number[]): Character => ({
  ...createDefaultLoadedCharacter(),
  gear: [createGear({ id: "item", name: "Pas", notes, enabledBonuses })],
});
const edit = (character: Character, notes: string, caret?: number) =>
  updateGear(character, "item", { notes }, caret);
const total = (character: Character, stat: Characteristic | "UM") =>
  equipmentModifiers(character).reduce(
    (sum, { target, amount }) =>
      (target.kind === "um" && stat === "UM") ||
      (target.kind === "characteristic" && target.stat === stat)
        ? sum + amount
        : sum,
    0,
  );

it("keeps equal lines independent when inserting or deleting at the caret", () => {
  const line = "Pas +2 INT\n";
  const on = setGearBonus(withNotes(line), "item", 4, true);
  const copy = edit(on, line + line, line.length);
  expect(total(copy, "INT")).toBe(2);
  expect(total(edit(copy, line, 0), "INT")).toBe(2);
  expect(total(edit(copy, line, line.length), "INT")).toBe(0);
  const both = setGearBonus(copy, "item", 4, true);
  expect(refreshDerivedFields(both).characteristics.INT.equipment).toBe(4);
  expect(total(edit(both, `Pas +9 INT\n${line}`, 6), "INT")).toBe(11);
  expect(total(edit(both, "", 0), "INT")).toBe(0);
});

it("applies penalties and UM independently and clears a bonus absorbed into a formula", () => {
  const notes = "-2 STR, +3 UM";
  const on = withNotes(notes, [0, 8]);
  expect(refreshDerivedFields(on).characteristics.STR.equipment).toBe(-2);
  expect(deriveCharacter(on).magicSkill.equipment).toBe(3);
  const changed = edit(on, `STA ${notes}`, 4);
  expect(total(changed, "STR")).toBe(0);
  expect(total(changed, "UM")).toBe(3);
  expect(total(setGearBonus(changed, "item", 12, false), "UM")).toBe(0);
});

it("counts an item's bonuses once and drops them with the item", () => {
  const notes = '+4 do wszystkich statystyk\n+2 do "Szybkości"';
  const base = {
    ...createDefaultLoadedCharacter(),
    gear: ["a", "b"].map((id) => createGear({ id, name: "Kosa", notes })),
  };
  const active = setGearBonus(
    setGearBonus(base, "b", 0, true),
    "b",
    notes.indexOf("+2"),
    true,
  );
  const save = toSave(active);
  expect(save.modifiers).toEqual(toSave(base).modifiers);
  const reloaded = characterFromSave(save);
  for (const stat of CHARACTERISTICS)
    expect(reloaded.characteristics[stat].equipment).toBe(4);
  expect(deriveCharacter(reloaded).speed.total).toBe(
    deriveCharacter(base).speed.total + 2,
  );
  expect(total(removeGear(reloaded, "a"), "STR")).toBe(4);
  expect(total(removeGear(reloaded, "b"), "STR")).toBe(0);
});

function equipped(lines: string[]) {
  const c = createDefaultLoadedCharacter();
  c.characteristics.STR.base = 40;
  c.characteristics.STA.base = 20;
  c.characteristics.SPT.base = 10;
  c.gear = lines.map((notes, index) =>
    createGear({
      id: index ? `item-${index}` : "item",
      name: "Pas",
      notes,
      enabledBonuses: [0],
    }),
  );
  return refreshDerivedFields(c);
}
it("evaluates chained effects in dependency order, including cycles and invalid denominators", () => {
  for (const lines of [
    ["+20 STR", "+(STR/10) STA", "+ (STA + 4) / 10 SPT"],
    ["+ (STA + 4) / 10 SPT", "+(STR/10) STA", "+20 STR"],
  ]) {
    const c = equipped(lines);
    expect(c.characteristics.STA.equipment).toBe(6);
    expect(c.characteristics.SPT.equipment).toBe(3);
  }
  const cycle = equipped(["+(STA/10) STR", "+(STR/10) STA", "+(STR/0) SPT"]);
  expect(cycle.characteristics.STR.equipment).toBe(2);
  expect(cycle.characteristics.STA.equipment).toBe(4);
  expect(cycle.characteristics.SPT.equipment).toBe(0);
});
it("separates initiative and travel, adds skill chance without ranks, and never heals", () => {
  const plain = equipped([]);
  const c = equipped([
    "+2 do szybkości",
    "+0/+0/+1",
    "+5 Mistycyzmu",
    "+2 pancerza",
    "+3 odporności na magię",
    "+5 do maksymalnego życia",
    "+4 Energii",
    "+3 Kondycji",
  ]);
  const a = deriveCharacter(plain);
  const b = deriveCharacter(c);
  expect(b.speed.total - a.speed.total).toBe(2);
  expect(b.movement.run - a.movement.run).toBe(1);
  expect(b.movement.charge).toBe(a.movement.charge);
  expect(b.skills["skill:mistycyzm"]?.rank).toEqual(
    a.skills["skill:mistycyzm"]?.rank,
  );
  expect(b.skills["skill:mistycyzm"]?.chanceBonus.total).toBe(5);
  expect(b.armorBonus.total).toBe(2);
  expect(b.resistanceBonus.total).toBe(3);
  expect(b.resources.health.max - a.resources.health.max).toBe(5);
  expect(b.resources.stamina.max - a.resources.stamina.max).toBe(3);
  expect(c.resources.health.current).toEqual(plain.resources.health.current);
});
it("adds an item's Energia to Gniew for a warrior, who has no Energia", () => {
  const pools = (classId: string, enabledBonuses?: number[]) =>
    deriveCharacter({ ...withNotes("+4 Energii", enabledBonuses), classId })
      .resources;
  for (const [classId, key] of [
    ["class:mag", "energy"],
    ["class:wojownik", "rage"],
  ] as const)
    expect(pools(classId, [0])[key]?.max).toBe(
      (pools(classId)[key]?.max ?? 0) + 4,
    );
});
it("adds an item's critical chance to the granted one", () => {
  const { derivedStats } = deriveCharacter(
    withNotes("+5 szansy na trafienie krytyczne", [0]),
  );
  expect(derivedStats.criticalChance.bonus.total).toBe(5);
});
it("keeps a switch when the number changes, not when the target does", () => {
  const c = equipped(["+5 STR"]);
  expect(total(edit(c, "+7 STR"), "STR")).toBe(7);
  expect(total(edit(c, "+7 INT"), "INT")).toBe(0);
  // Deleting the digit first and typing the new one after.
  const erased = edit(c, "+ STR", 1);
  expect(total(erased, "STR")).toBe(0);
  expect(total(edit(erased, "+7 STR", 2), "STR")).toBe(7);
  expect(total(edit(erased, "+7 INT", 2), "INT")).toBe(0);
});
