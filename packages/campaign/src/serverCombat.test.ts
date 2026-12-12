/** Checks the API adapter against saved pool shapes and the shared combat rules. */
import assert from "node:assert/strict";
import { test } from "node:test";
import { EMPTY_COMBAT } from "./combat.ts";
import {
  combatChange,
  poolOfSaved,
  readBattle,
  readCombatMeta,
  serverCombatContext,
} from "./serverCombat.ts";

const character = {
  resources: {
    health: 9,
    energy: 2,
    stamina: 15,
    preparationPoints: 1,
    other: { name: "Triumf", current: 3 },
  },
};
const limits = { health: 20, energy: 10, stamina: 100, preparationPoints: 2 };
const combat = { owned: ["stance"], otherMax: 4 };
const envelope = { meta: { limits, combat } };

test("combat metadata is optional, validated and deduplicated", () => {
  assert.equal(readCombatMeta({}), null);
  for (const invalid of [
    null,
    {},
    { owned: [""] },
    { owned: [1] },
    { owned: [], otherMax: -1 },
    { owned: [], otherMax: 1.5 },
  ])
    assert.equal(readCombatMeta({ meta: { combat: invalid } }), null);
  assert.deepEqual(
    readCombatMeta({ meta: { combat: { owned: ["x", "x"] } } }),
    { owned: ["x"] },
  );
  assert.deepEqual(readCombatMeta(envelope), combat);
});

test("saved pools follow the energy label and named class resource", () => {
  const pool = poolOfSaved(character);
  assert.equal(pool("energy"), "energy");
  assert.equal(pool("rage"), "other");
  assert.equal(pool("preparation"), "preparationPoints");
  assert.equal(pool("triumph"), "other");
  assert.equal(pool("runicPower"), null);
  const warrior = poolOfSaved({
    resources: { energyName: "Gniew", other: { name: "Moc Runiczna" } },
  });
  assert.equal(warrior("rage"), "energy");
  assert.equal(warrior("runicPower"), "other");
});

test("the server context reads flat pools, nested other, limits and ownership", () => {
  const defs = () => ({});
  const ctx = serverCombatContext(character, envelope, { inFight: true }, defs);
  assert.equal(ctx.defs, defs);
  assert.equal(ctx.inFight, true);
  assert.deepEqual(ctx.owned, combat.owned);
  assert.deepEqual(ctx.values, { ...character.resources, other: 3 });
  assert.equal(ctx.poolOf("triumph"), "other");
  assert.equal(ctx.max("other"), 4);
  assert.equal(ctx.max("energy"), 10);
  const legacy = serverCombatContext(character, {}, { inFight: false }, defs);
  assert.deepEqual(legacy.owned, []);
  assert.equal(legacy.max("energy"), undefined);
  assert.equal(legacy.max("other"), undefined);
});

test("battle hydration accepts live state and cleans malformed or missing data", () => {
  const battle = {
    ...EMPTY_COMBAT,
    active: [{ entryId: "stance", turnsLeft: 2 }],
    counters: { charge: 1 },
  };
  assert.deepEqual(readBattle({ battle }), battle);
  assert.deepEqual(readBattle({}), EMPTY_COMBAT);
  assert.deepEqual(
    readBattle({
      battle: { turn: [{}], active: [null], counters: { x: "bad" } },
    }),
    EMPTY_COMBAT,
  );
});

test("blocked turn renewal skips energy but still runs turn-start triggers", () => {
  const change = combatChange(
    character,
    envelope,
    { inFight: true },
    () => ({
      passive: [{ kind: "renewal", resource: "energy", stop: true }],
      triggers: [
        {
          on: "turnStart",
          gain: [{ pool: { resource: "stamina" }, amount: 2 }],
        },
      ],
    }),
    [{ type: "turnStart" }],
  );
  assert.deepEqual(change, { stamina: 17 });
});
