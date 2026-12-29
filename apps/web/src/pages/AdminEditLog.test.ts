import { expect, it } from "vitest";
import { adminChangeText } from "./AdminEditLog";

it.each([
  [
    { field: "gear.7.damage", item: "Kosa", before: null, after: "1d10" },
    "Ekwipunek, Kosa, obrażenia: było puste, jest 1d10",
  ],
  [
    { field: "gear.3", item: "Znak lasu", before: { id: "a" }, after: null },
    "Ekwipunek, Znak lasu: usunięto",
  ],
  [
    { field: "gear.3", item: "Znak lasu", before: null, after: { id: "a" } },
    "Ekwipunek, Znak lasu: dodano",
  ],
  [
    { field: "gear.1.inUse", item: "Pawęż", before: null, after: true },
    "Ekwipunek, Pawęż, w użyciu: było puste, jest tak",
  ],
  [
    { field: "gear.order", before: ["a", "b"], after: ["b", "a"] },
    "Ekwipunek, kolejność: zmieniona",
  ],
  [
    { field: "characteristics.INT.base", before: 49, after: 43 },
    "Cechy, INT, wartość bazowa: było 49, jest 43",
  ],
  [
    { field: "talentIds.0", before: "talent:x", after: null },
    "talentIds, 1.: było talent:x, jest puste",
  ],
])("%j", (change, text) => {
  expect(adminChangeText(change)).toBe(text);
});
