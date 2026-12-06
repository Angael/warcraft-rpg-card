import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { abilityPuPrice } from "../src/abilityPrice.ts";
import type { AbilityTextIndex } from "../src/abilityText.ts";

test("price: printed puCost wins, else circle I → 1, II → 2", () => {
  assert.equal(abilityPuPrice({ circle: 1 }), 1);
  assert.equal(abilityPuPrice({ circle: 2 }), 2);
  assert.equal(abilityPuPrice({ circle: 3 }), undefined);
  assert.equal(abilityPuPrice({ circle: 3, puCost: 3 }), 3);
  assert.equal(abilityPuPrice({ circle: 1, puCost: 0 }), 0);
  assert.equal(abilityPuPrice({}), undefined);
});

// Known Krąg III abilities without a printed price (report them, don't guess).
const UNPRICED_CIRCLE_III = new Set([
  // A spell the pact "Umowa: Obietnica Ochrony" (1 PU) gives, not bought on its own; no price printed.
  "ability:ksiega_paktow:umowa_obietnica_ochrony_2",
]);

test("every book ability in a circle has a price (known Krąg III gaps listed)", () => {
  const index = JSON.parse(
    readFileSync(
      path.join(import.meta.dirname, "..", "ability-text.json"),
      "utf8",
    ),
  ) as AbilityTextIndex;
  const missing = Object.entries(index.abilities)
    .filter(
      ([, e]) =>
        e.parentId?.startsWith("abilitySchool:") && e.circle !== undefined,
    )
    .filter(([, e]) => abilityPuPrice(e) === undefined)
    .map(([id]) => id);
  assert.deepEqual(
    missing.filter((id) => !UNPRICED_CIRCLE_III.has(id)),
    [],
  );
});
