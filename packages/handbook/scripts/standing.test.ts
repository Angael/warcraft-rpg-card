import assert from "node:assert/strict";
import { test } from "node:test";
import { HANDBOOK_ENTRIES } from "../src/catalog.ts";
import { stripLinks } from "../src/links.ts";
import { STANDING_BONUSES, STANDING_THINGS } from "../src/standing.ts";

const textOf = new Map(
  HANDBOOK_ENTRIES.map((entry) => [entry.id, stripLinks(entry.text ?? "")]),
);

test("things that stand on the field have the numbers of their text", () => {
  for (const [id, { health, armor, count }] of Object.entries(
    STANDING_THINGS,
  )) {
    const text = textOf.get(id) ?? "";
    assert.match(text, new RegExp(`\\b${health} (punktów )?życia`, "i"), id);
    if (armor)
      assert.match(
        text,
        new RegExp(`\\b${armor} (punkty? )?pancerza`, "i"),
        id,
      );
    if (count) assert.match(text, new RegExp(`\\b${count} `), id);
  }
});

test("what raises them says so", () => {
  for (const { by, health, armor } of STANDING_BONUSES) {
    const text = textOf.get(by) ?? "";
    if (health) assert.ok(text.includes(String(health)), by);
    if (armor)
      assert.match(
        text,
        new RegExp(`Pancerz o ${armor}|${Math.abs(armor)} Pancerza mniej`),
        by,
      );
  }
});

test("no ability of the books is forgotten", () => {
  const known = new Set(Object.keys(STANDING_THINGS));
  const missing = HANDBOOK_ENTRIES.filter(
    ({ id, kind, summons }) =>
      ["ability", "talent", "pathOption"].includes(kind) &&
      !summons &&
      !known.has(id) &&
      /(Totem|Mechanizm|Stacja|Statuetka|Filar|Portal)[^.]{0,30} (ma|posiada|na) \d+[^.]{0,20}życia/i.test(
        textOf.get(id) ?? "",
      ),
  ).map(({ id }) => id);
  assert.deepEqual(missing, []);
});
