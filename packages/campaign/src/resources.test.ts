import assert from "node:assert/strict";
import { describe, it, test } from "node:test";
import { EMPTY_CAMPAIGN_STATE, viewForPlayer } from "./index.ts";
import {
  MAX_TIME_MINUTES,
  applyResourceValues,
  canEditResources,
  fightEndValues,
  isRagePool,
  parseResourceValues,
  parseTimePassed,
  parseXpAward,
  pendingXpOf,
  readResourceLimits,
  timePassedValues,
  turnStartValues,
} from "./resources.ts";

describe("GM resource values", () => {
  it("accepts known integer fields within their individual bounds", () => {
    const values = {
      health: -99_999,
      energy: 99_999,
      stamina: 0,
      other: 2,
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
      { other: 100_000 },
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
        other: { name: "Charges", max: 4, current: 1 },
      },
      modifiers: [{ id: "armor", target: { kind: "armor" }, amount: 4 }],
    };
    assert.equal(canEditResources(previous), true);
    assert.equal(
      canEditResources({ resources: { health: { current: 4 } } }),
      false,
    );
    assert.deepEqual(
      applyResourceValues(previous, { health: -10, stamina: 0, other: 3 }),
      {
        ...previous,
        resources: {
          health: -10,
          energy: 2,
          stamina: 0,
          destinyPoints: 0,
          other: { name: "Charges", max: 4, current: 3 },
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
const raging = {
  resources: { ...resting.resources, energyName: "Punkty GNIEWU" },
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

test("reads resource limits only when all four are non-negative safe integers", () => {
  assert.deepEqual(readResourceLimits({ meta: { limits, gmRev: 4 } }), limits);
  const edge = { ...limits, health: 0, energy: Number.MAX_SAFE_INTEGER };
  assert.deepEqual(readResourceLimits({ meta: { limits: edge } }), edge);
  for (const invalid of [
    { ...limits, health: -1 },
    { ...limits, energy: 2.5 },
    { ...limits, stamina: Number.MAX_SAFE_INTEGER + 1 },
    { ...limits, preparationPoints: undefined },
    { ...limits, preparationPoints: "4" },
    null,
  ])
    assert.equal(readResourceLimits({ meta: { limits: invalid } }), null);
  assert.equal(readResourceLimits({ meta: {} }), null);
  assert.equal(readResourceLimits(null), null);
});

test("starting a turn gives one energy or rage without reducing an above-cap value", () => {
  assert.deepEqual(turnStartValues(resting, limits), { energy: 4 });
  assert.deepEqual(turnStartValues(resting, { ...limits, energy: 3 }), {});
  assert.deepEqual(turnStartValues(resting, { ...limits, energy: 2 }), {});
  assert.deepEqual(turnStartValues(raging, limits), { energy: 4 });
  assert.deepEqual(turnStartValues(resting, null), { energy: 4 });
});

test("ending a fight clears positive rage and leaves normal energy alone", () => {
  assert.equal(isRagePool(raging), true);
  assert.equal(isRagePool(resting), false);
  assert.deepEqual(fightEndValues(raging), { energy: 0 });
  assert.deepEqual(fightEndValues(resting), {});
  assert.deepEqual(
    fightEndValues({ resources: { ...raging.resources, energy: 0 } }),
    {},
  );
});

test("rest restores energy and stamina within caps, and health in eight-hour steps", () => {
  assert.deepEqual(
    timePassedValues(resting, limits, { minutes: 1, newDay: false }),
    {
      energy: 13,
      stamina: 26,
    },
  );
  assert.deepEqual(
    timePassedValues(resting, limits, { minutes: 60, newDay: false }),
    {
      energy: 15,
      stamina: 85,
    },
  );
  assert.deepEqual(
    timePassedValues(
      resting,
      { ...limits, stamina: 80 },
      { minutes: 60, newDay: false },
    ),
    { energy: 15, stamina: 80 },
  );
  assert.deepEqual(
    timePassedValues(resting, limits, { minutes: 480, newDay: false }),
    {
      energy: 15,
      stamina: 100,
      health: -1,
    },
  );
});

test("rest resets rage and a new day refills preparation without reducing other values", () => {
  const day = { minutes: 60, newDay: true };
  assert.deepEqual(timePassedValues(raging, limits, day), {
    energy: 0,
    stamina: 85,
    preparationPoints: 4,
  });
  assert.deepEqual(timePassedValues(raging, null, day), { energy: 0 });
  assert.deepEqual(timePassedValues(resting, null, day), {});
  assert.deepEqual(
    timePassedValues(
      {
        resources: {
          health: 20,
          energy: 16,
          stamina: 101,
          preparationPoints: 5,
        },
      },
      limits,
      { minutes: 480, newDay: true },
    ),
    {},
  );
});

test("parses elapsed minutes and defaults to the same day", () => {
  assert.deepEqual(parseTimePassed({ minutes: 1 }), {
    minutes: 1,
    newDay: false,
  });
  assert.deepEqual(
    parseTimePassed({ minutes: MAX_TIME_MINUTES, newDay: true }),
    { minutes: MAX_TIME_MINUTES, newDay: true },
  );
  for (const body of [
    {},
    null,
    { minutes: 0 },
    { minutes: 1.5 },
    { minutes: MAX_TIME_MINUTES + 1 },
    { minutes: "1" },
    { minutes: 1, newDay: null },
    { minutes: 1, newDay: "false" },
  ])
    assert.equal(parseTimePassed(body), null, JSON.stringify(body));
});
