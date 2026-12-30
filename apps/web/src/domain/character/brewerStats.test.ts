import { parseBackpackNotes } from "@/lib/backpackNotes";
import type { FormulaValues } from "@/lib/formula";
import { expect, it } from "vitest";
import { BREWER_RULE, brewerRoll } from "./brewerStats";
import { GEAR_CATALOG } from "./gearCatalog";

const values = Object.fromEntries(
  ["WS", "BS", "STR", "AGY", "STA", "PER", "INT", "SPT", "CHA", "UM"].map(
    (token) => [token, 30],
  ),
) as FormulaValues;
values.LVL = 5;

const reminded = GEAR_CATALOG.filter((item) =>
  brewerRoll(item, parseBackpackNotes(item.notes, values)),
);

it("quotes the whole rule", () => {
  expect(BREWER_RULE).toBe(
    "Jeżeli efekt mikstury zależy od Cech, liczą się statystyki alchemika, a nie osoby pijącej.",
  );
});

it("concerns exactly the potions with a roll from INT", () => {
  expect(reminded.map((item) => item.name)).toEqual(
    GEAR_CATALOG.filter(
      (item) => item.type === "potion" && /\d\/\d+ INT/.test(item.notes),
    ).map((item) => item.name),
  );
  expect(reminded).toHaveLength(17);
});

it("ends when the number is written, and ignores the level and plain mentions", () => {
  const roll = (notes: string) =>
    brewerRoll({ type: "potion" }, parseBackpackNotes(notes, values));
  expect(roll("Przywraca 1d8+1/15 INT Życia.")).toEqual({
    start: 10,
    end: 22,
    characteristic: "INT",
  });
  expect(roll("Przywraca 1d8+5 Życia.")).toBeNull();
  expect(roll("Zwiększa Siłę (STR) o 5+Poziom, +2 INT.")).toBeNull();
});
