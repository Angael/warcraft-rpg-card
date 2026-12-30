import assert from "node:assert/strict";
import { describe, it, test } from "node:test";
import { EMPTY_CAMPAIGN_STATE, viewForPlayer } from "./index.ts";
import {
  applyResourceValues,
  canEditResources,
  parseResourceValues,
  parseXpAward,
  pendingXpOf,
  readResourceLimits,
} from "./resources.ts";

describe("GM resource values", () => {
  it("accepts known integer fields within their individual bounds", () => {
    const values = {
      health: -99_999,
      energy: 99_999,
      stamina: 0,
      triumph: 2,
      "custom:lx3k": 1,
      destinyPoints: 1,
    };
    assert.deepEqual(parseResourceValues(values), values);
  });

  it("rejects unknown keys, non-integers and out-of-range values", () => {
    for (const body of [
      {},
      { health: 1, mana: 2 },
      { energy: 1.5 },
      { health: -100_000 },
      { triumph: 100_000 },
      { other: 1 },
      { "custom:": 1 },
      { "custom:a b": 1 },
      { destinyPoints: -1 },
      { otherMax: 4 },
      { healthMaxBonus: 1 },
      { stamina: "2" },
      null,
      [],
    ])
      assert.equal(parseResourceValues(body), null, JSON.stringify(body));
  });

  it("applies the current values and leaves the rest of the save alone", () => {
    const previous = {
      name: "Sali",
      resources: {
        health: 4,
        energy: 2,
        stamina: 1,
        destinyPoints: 0,
        triumph: 1,
        custom: [
          { id: "a", name: "Ładunki", max: 4, current: 1 },
          { id: "b", name: "Determinacja", max: 7, current: 5 },
        ],
      },
      modifiers: [{ id: "armor", target: { kind: "armor" }, amount: 4 }],
    };
    assert.equal(canEditResources(previous), true);
    assert.equal(
      canEditResources({ resources: { health: { current: 4 } } }),
      false,
    );
    assert.deepEqual(
      applyResourceValues(previous, {
        health: -10,
        stamina: 0,
        triumph: 2,
        "custom:a": 3,
      }),
      {
        ...previous,
        resources: {
          health: -10,
          energy: 2,
          stamina: 0,
          destinyPoints: 0,
          triumph: 2,
          custom: [
            { id: "a", name: "Ładunki", max: 4, current: 3 },
            { id: "b", name: "Determinacja", max: 7, current: 5 },
          ],
        },
      },
    );
    assert.equal(previous.resources.health, 4);
  });
});

it("strips owner-only resource edits from the player preview", () => {
  const view = viewForPlayer({
    id: "campaign",
    name: "Wyprawa",
    role: "gm",
    gmName: "Ala",
    version: 3,
    notesVersion: 0,
    state: EMPTY_CAMPAIGN_STATE,
    characters: [
      {
        participantId: "a",
        name: "Grom",
        ownerName: "Ala",
        savedAt: "today",
        isMine: true,
        resourceEdits: [{ field: "health", value: 3, rev: 42 }],
      },
    ],
  });
  assert.equal(view.characters[0]?.resourceEdits, undefined);
});

describe("GM XP awards", () => {
  it("accepts a positive whole award for some characters, without repeats", () => {
    assert.deepEqual(
      parseXpAward({ xp: 40, participantIds: ["a", "a", "b"] }),
      {
        xp: 40,
        participantIds: ["a", "b"],
      },
    );
    for (const body of [
      { xp: 0, participantIds: ["a"] },
      { xp: 2.5, participantIds: ["a"] },
      { xp: 10_000, participantIds: ["a"] },
      { xp: 5, participantIds: [] },
      { xp: 5, participantIds: [3] },
      { xp: 5 },
      null,
    ])
      assert.equal(parseXpAward(body), null, JSON.stringify(body));
  });

  it("keeps the waiting XP in the save's session XP", () => {
    const character = {
      resources: { health: 3 },
      experience: { level: 4, sessionRawXP: 5 },
    };
    assert.equal(pendingXpOf(character), 5);
    assert.equal(pendingXpOf({ resources: { health: 3 } }), 0);
    assert.deepEqual(applyResourceValues(character, { pendingXp: 25 }), {
      resources: { health: 3 },
      experience: { level: 4, sessionRawXP: 25 },
    });
  });
});

const limits = { health: 20, energy: 15, stamina: 100, preparationPoints: 4 };
const resting = {
  resources: { health: -2, energy: 3, stamina: 25, preparationPoints: 1 },
};
test("preparation points can be edited in a saved character", () => {
  const values = { preparationPoints: 3 };
  assert.deepEqual(parseResourceValues(values), values);
  assert.equal(parseResourceValues({ preparationPoints: -1 }), null);
  assert.equal(
    applyResourceValues(resting, values).resources.preparationPoints,
    3,
  );
});

test("reads resource limits only when those everyone has are non-negative safe integers", () => {
  assert.deepEqual(readResourceLimits({ meta: { limits, gmRev: 4 } }), limits);
  const edge = { ...limits, health: 0, energy: Number.MAX_SAFE_INTEGER };
  assert.deepEqual(readResourceLimits({ meta: { limits: edge } }), edge);
  for (const invalid of [
    { ...limits, health: -1 },
    { ...limits, health: 2.5 },
    { ...limits, stamina: Number.MAX_SAFE_INTEGER + 1 },
    { ...limits, preparationPoints: undefined },
    { ...limits, preparationPoints: "4" },
    null,
  ])
    assert.equal(readResourceLimits({ meta: { limits: invalid } }), null);
  // Energia and Gniew are each only there when the character has them.
  const { energy: _energy, ...common } = limits;
  const warrior = { ...common, rage: 12 };
  assert.deepEqual(readResourceLimits({ meta: { limits: warrior } }), warrior);
  assert.equal(readResourceLimits({ meta: {} }), null);
  assert.equal(readResourceLimits(null), null);
});

test("the GM edits the Życie of one companion", () => {
  const values = { "companion:a-1": 4 } as const;
  assert.deepEqual(parseResourceValues(values), values);
  assert.equal(parseResourceValues({ "companion:a-1": -1 }), null);
  assert.equal(parseResourceValues({ "companion:": 4 }), null);
  const character = {
    ...resting,
    companions: [
      { id: "a-1", health: null },
      { id: "b", health: 7 },
    ],
  };
  assert.deepEqual(applyResourceValues(character, values), {
    ...resting,
    companions: [
      { id: "a-1", health: 4 },
      { id: "b", health: 7 },
    ],
  });
});

test("the GM sets all the PU they gave: added, corrected and taken back", () => {
  assert.deepEqual(parseResourceValues({ gmPu: 2 }), { gmPu: 2 });
  for (const gmPu of [-1, 1.5, 100])
    assert.equal(parseResourceValues({ gmPu }), null);
  const own = { id: "a", pu: 1, reason: "Trening" };
  const given = applyResourceValues(
    { ...resting, extraPu: [own] },
    { gmPu: 2 },
  );
  assert.deepEqual(given, {
    ...resting,
    extraPu: [own, { id: "gm", pu: 2, reason: "" }],
  });
  assert.equal(applyResourceValues(given, { gmPu: 5 }).extraPu?.[1]?.pu, 5);
  assert.deepEqual(applyResourceValues(given, { gmPu: 0 }).extraPu, [own]);
  // A save from before the list.
  assert.equal(applyResourceValues(resting, { gmPu: 1 }).extraPu?.length, 1);
});
