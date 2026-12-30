/** What is read from the printed lines of an ability, and that the hand-written rules match their entries. */
import assert from "node:assert/strict";
import { test } from "node:test";
import { ABILITY_USES } from "../src/abilityUseRules.ts";
import { readAbilityUses, readCost, readLimits } from "../src/abilityUses.ts";
import { ABILITY_TEXT_INDEX, ENGINE_ABILITY_INDEX } from "../src/catalog.ts";
import { stripLinks } from "../src/links.ts";

test("a price is points of resources, what is paid again, and words", () => {
  assert.deepEqual(readCost("brak"), { cost: [], takes: [], byHand: [] });
  assert.deepEqual(readCost("4 Energii, 1 Punkt Przygotowania, 1 ciało"), {
    cost: [
      { resource: "energy", amount: 4 },
      { resource: "preparation", amount: 1 },
    ],
    takes: [],
    byHand: ["1 ciało"],
  });
  assert.deepEqual(
    readCost("6 Energii + 3 Energii za każdą turę podtrzymania").upkeep,
    [{ resource: "energy", amount: 3 }],
  );
  assert.deepEqual(
    readCost("1 Energii, wstrzymuje bazową regenerację Energii").byHand,
    [],
  );
});

test("every limit of a cooldown, without those per target", () => {
  assert.deepEqual(readLimits("raz na 2 tury, 3 razy na dzień"), [
    { times: 1, every: 2, unit: "turn" },
    { times: 3, every: 1, unit: "day" },
  ]);
  assert.deepEqual(readLimits("raz na walkę"), [
    { times: 1, every: 1, unit: "fight" },
  ]);
  assert.deepEqual(readLimits("raz na dzień na cel"), []);
});

test("the turn of the use does not count when the print counts the next ones", () => {
  const turnsOf = (id: string) => {
    const [use] = readAbilityUses(
      id,
      ABILITY_TEXT_INDEX.abilities[id]!,
      ENGINE_ABILITY_INDEX.mechanics[id],
    );
    return use?.stays?.turns;
  };
  // "podtrzymywane (1)" and "3 tury (licząc od kolejnej tury Szamana…)"
  assert.equal(turnsOf("ability:ksiega_ognia:deszcz_meteorow"), 2);
  assert.equal(turnsOf("ability:woda:totem_przeplywu_many"), 4);
});

test("hand-written rules name real entries and words that are in their text", () => {
  for (const [id, rule] of Object.entries(ABILITY_USES)) {
    const entry = ABILITY_TEXT_INDEX.abilities[id];
    assert.ok(entry, id);
    if (rule === "none" || !("actions" in rule)) continue;
    const text = stripLinks(entry.text);
    for (const { at } of rule.actions)
      assert.ok(text.includes(at), `${id}: ${at}`);
    assert.equal(
      new Set(rule.actions.map(({ at }) => at)).size,
      rule.actions.length,
      id,
    );
  }
});
