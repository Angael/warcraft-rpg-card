/**
 * Inline fixtures for the combat index and the rules enforced by combat-checks.ts.
 * Run with the handbook's node:test suite.
 */
import assert from "node:assert/strict";
import { test } from "node:test";
import type { CombatData } from "../src/combat.ts";
import { flattenContent } from "../src/content.ts";
import type { AbilityEntry, HandbookEntry } from "../src/types.ts";
import { combatIssues } from "./combat-checks.ts";

const source: AbilityEntry = {
  id: "ability:test:source",
  kind: "ability",
  name: "Source",
  page: 1,
  text: "",
  fields: { Typ: "[[STAN|keyword:stan]]" },
};
const school: HandbookEntry = {
  id: "abilitySchool:test",
  kind: "abilitySchool",
  name: "School",
  page: 1,
  text: "",
};
const target: HandbookEntry = {
  id: "talent:test:target",
  kind: "talent",
  name: "Target",
  page: 1,
  text: "",
  classId: "class:test",
  level: 1,
};
const charge = { id: "charge", name: "Charge" };
const way = { id: "first", label: "First" };
const ownerId = /ability:test:source/;
const missingId = "ability:test:missing";

const check = (data: CombatData, owner = source) =>
  combatIssues(
    { [owner.id]: data, [target.id]: { counters: [charge] } },
    new Map([owner, school, target].map((entry) => [entry.id, entry])),
  );

function assertError(data: CombatData, message: RegExp) {
  const { errors, warnings } = check(data);
  assert.deepEqual(warnings, []);
  assert.equal(errors.length, 1);
  assert.match(errors[0], ownerId);
  assert.match(errors[0], message);
}

test("valid combat data can reference a local or another entry's counter", () => {
  assert.deepEqual(
    check({
      counters: [charge],
      ways: [
        { ...way, counterCost: [{ counter: charge.id, amount: 1 }] },
        { id: "second", label: "Second" },
      ],
      effect: {
        kind: "stance",
        bonuses: [
          {
            kind: "chance",
            scope: { kind: "school", schoolId: school.id },
            amount: 5,
          },
        ],
        triggers: [
          {
            on: "hit",
            scope: { kind: "ability", abilityId: target.id },
            when: [{ kind: "effectActive", entryId: source.id }],
            gain: [
              { pool: { counter: charge.id, entryId: target.id }, amount: 1 },
            ],
          },
        ],
      },
      pending: [
        { need: "counter", note: "A separate counter cost is pending." },
      ],
    }),
    { errors: [], warnings: [] },
  );
});

for (const entryId of [missingId, school.id]) {
  test(`effectActive rejects ${entryId}`, () => {
    assertError(
      {
        passive: [
          {
            kind: "reminder",
            note: "Note",
            when: [{ kind: "effectActive", entryId }],
          },
        ],
      },
      /effectActive\.entryId/,
    );
  });

  test(`ability scope rejects ${entryId}`, () => {
    assertError(
      {
        triggers: [
          { on: "hit", scope: { kind: "ability", abilityId: entryId } },
        ],
      },
      /ability\.abilityId/,
    );
  });
}

for (const schoolId of [missingId, target.id]) {
  test(`school scope rejects ${schoolId}`, () => {
    assertError(
      {
        ways: [
          {
            ...way,
            bonuses: [
              {
                kind: "chance",
                scope: { kind: "school", schoolId },
                amount: 5,
              },
            ],
          },
          { id: "second", label: "Second" },
        ],
      },
      /school\.schoolId/,
    );
  });
}

test("an implicit counter owner defaults to the current entry", () => {
  assertError(
    {
      triggers: [
        { on: "hit", gain: [{ pool: { counter: charge.id }, amount: 1 }] },
      ],
    },
    /unknown counter charge/,
  );
});

test("a counter condition checks the referenced entry's counters", () => {
  assertError(
    {
      counters: [{ id: "local", name: "Local" }],
      effect: {
        kind: "buff",
        bonuses: [
          {
            kind: "reactionsPerTurn",
            amount: 1,
            when: [
              {
                kind: "poolAtLeast",
                pool: { counter: "local", entryId: target.id },
                amount: 1,
              },
            ],
          },
        ],
      },
    },
    /unknown counter local on talent:test:target/,
  );
});

test("a way of use can only spend a defined local counter", () => {
  assertError(
    {
      ways: [
        { ...way, counterCost: [{ counter: charge.id, amount: 1 }] },
        { id: "second", label: "Second" },
      ],
    },
    /unknown counter charge/,
  );
});

test("duplicate counter ids fail", () => {
  assertError({ counters: [charge, charge] }, /duplicate counter id charge/);
});

test("duplicate way ids fail", () => {
  assertError({ ways: [way, way] }, /duplicate way id first/);
});

test("a ways list needs at least two items", () => {
  assertError({ ways: [] }, /ways must have at least two items/);
  assertError({ ways: [way] }, /ways must have at least two items/);
});

test("a prose-defined stance raises a warning", () => {
  const { errors, warnings } = check(
    { effect: { kind: "stance", bonuses: [] } },
    { ...source, fields: { Typ: "[[wzmocnienie|keyword:stan]]" } },
  );
  assert.deepEqual(errors, []);
  assert.equal(warnings.length, 1);
  assert.match(warnings[0], ownerId);
  assert.match(warnings[0], /stance effect without "stan" in fields\.Typ/);
});

test("pending needs a non-empty note", () => {
  assertError({ pending: [{ need: "counter", note: " " }] }, /non-empty note/);
});

test("flattenContent separates combat data without dropping empty classifications", () => {
  const { combat, entries } = flattenContent([
    {
      path: "leftovers.ts",
      data: { entries: [{ ...source, combat: {} }], reasons: {} },
    },
  ]);
  assert.deepEqual(combat, { [source.id]: {} });
  assert.deepEqual(entries, [source]);
});

test("flattenContent rejects combat data on an ability school", () => {
  assert.throws(
    () =>
      flattenContent([
        {
          path: "test.ts",
          data: { school: { ...school, combat: {} }, abilities: [] },
        },
      ]),
    /abilitySchool:test/,
  );
});

test("uses need a positive count or a formula, and the uses counter id is reserved", () => {
  assert.deepEqual(check({ uses: { per: "day", count: 3 } }).errors, []);
  assert.deepEqual(
    check({ uses: { per: "fight", count: "1+1/10 SPT" } }).errors,
    [],
  );
  assertError({ uses: { per: "day", count: 0 } }, /uses\.count/);
  assertError({ counters: [{ id: "uses", name: "X" }] }, /reserved/);
});

test("a manual trigger needs a label; other triggers take none", () => {
  assertError({ triggers: [{ on: "manual" }] }, /manual trigger needs a label/);
  assertError(
    { triggers: [{ on: "hit", label: "Trafienie" }] },
    /label is only for manual triggers/,
  );
  assert.deepEqual(
    check({
      triggers: [
        {
          on: "manual",
          label: "Udana Parada",
          gain: [
            {
              pool: { resource: "energy" },
              or: [{ resource: "rage" }],
              amount: "1d4+1",
            },
          ],
        },
      ],
    }),
    { errors: [], warnings: [] },
  );
});

test("abilityNote references combat entries; counterCost needs a local counter and no ways", () => {
  assertError(
    { passive: [{ kind: "abilityNote", abilityIds: [missingId], note: "x" }] },
    /abilityNote\.abilityIds/,
  );
  assertError(
    { counterCost: [{ counter: charge.id, amount: 1 }] },
    /unknown counter charge/,
  );
  assert.deepEqual(
    check({
      counters: [charge],
      counterCost: [{ counter: charge.id, amount: 2 }],
      uses: { per: "turn", count: 1 },
      passive: [{ kind: "abilityNote", abilityIds: [target.id], note: "d8" }],
    }),
    { errors: [], warnings: [] },
  );
});
