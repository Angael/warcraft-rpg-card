import assert from "node:assert/strict";
import { test } from "node:test";
import { HANDBOOK_ENTRIES } from "../src/catalog.ts";
import { CREATURE_VARIANTS } from "../src/creatureVariants.ts";
import { stripLinks } from "../src/links.ts";

test("a creature described by another one has the numbers of its text", () => {
  const byId = new Map(HANDBOOK_ENTRIES.map((entry) => [entry.id, entry]));
  for (const [id, { of, move, charge, ability }] of Object.entries(
    CREATURE_VARIANTS,
  )) {
    const text = stripLinks(byId.get(id)?.text ?? "");
    assert.equal(byId.get(of)?.kind, "creature", id);
    assert.ok(text.includes(`${move}/${charge}/`), id);
    assert.ok(text.includes(ability.name), id);
  }
});
