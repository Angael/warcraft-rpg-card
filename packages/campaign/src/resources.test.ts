import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { EMPTY_CAMPAIGN_STATE, viewForPlayer } from "./index.ts";
import {
  applyResourceValues,
  canEditResources,
  parseResourceValues,
} from "./resources.ts";

describe("GM resource values", () => {
  it("accepts known integer fields within their individual bounds", () => {
    const values = {
      health: -99_999,
      energy: 99_999,
      stamina: 0,
      other: 2,
      destinyPoints: 1,
      healthMaxBonus: -1,
      energyMaxBonus: 0,
      staminaMaxBonus: 99_999,
      destinyPointsMaxBonus: 2,
      otherMax: 1,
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
      { otherMax: 0 },
      { stamina: "2" },
      null,
      [],
    ])
      assert.equal(parseResourceValues(body), null, JSON.stringify(body));
  });

  it("applies every field while preserving unrelated saved inputs", () => {
    const armor = { id: "armor", target: { kind: "armor" }, amount: 4 };
    const previous = {
      name: "Sali",
      resources: {
        health: 4,
        energy: 2,
        stamina: 1,
        destinyPoints: 0,
        other: { name: "Charges", max: 4, current: 1 },
      },
      modifiers: [
        armor,
        {
          id: "old-health-1",
          target: { kind: "resourceMax", resource: "health" },
          amount: 2,
        },
        {
          id: "old-health-2",
          target: { kind: "resourceMax", resource: "health" },
          amount: 3,
        },
        {
          id: "old-stamina",
          target: { kind: "resourceMax", resource: "stamina" },
          amount: 3,
        },
      ],
    };
    assert.equal(canEditResources(previous), true);
    assert.equal(
      canEditResources({ resources: { health: { current: 4 } } }),
      false,
    );
    const changed = applyResourceValues(previous, {
      health: -10,
      energy: 5,
      stamina: 0,
      destinyPoints: 2,
      other: 3,
      otherMax: 7,
      healthMaxBonus: 4,
      energyMaxBonus: -3,
      staminaMaxBonus: 0,
      destinyPointsMaxBonus: 5,
    });
    assert.deepEqual(changed, {
      name: previous.name,
      resources: {
        health: -10,
        energy: 5,
        stamina: 0,
        destinyPoints: 2,
        other: { name: "Charges", max: 7, current: 3 },
      },
      modifiers: [
        armor,
        ...(
          [
            ["health", 4],
            ["energy", -3],
            ["destinyPoints", 5],
          ] as const
        ).map(([resource, amount]) => ({
          id: `gm:resourceMax:${resource}`,
          target: { kind: "resourceMax", resource },
          source: "gm",
          label: "Bonus od MG",
          temporary: false,
          freeFromGm: true,
          amount,
        })),
      ],
    });
    assert.equal(previous.resources.health, 4);
    assert.equal(
      applyResourceValues(previous, { healthMaxBonus: 5 }).modifiers,
      previous.modifiers,
    );
  });

  it("leaves a class resource's maximum to the engine", () => {
    const character = {
      resources: { health: 4, other: { name: "Triumf", current: 1 } },
    };
    assert.deepEqual(
      applyResourceValues(character, { otherMax: 9, other: 2 }).resources.other,
      { name: "Triumf", current: 2 },
    );
  });
});

it("strips owner-only resource edits from the player preview", () => {
  const view = viewForPlayer({
    id: "campaign",
    name: "Wyprawa",
    role: "gm",
    gmName: "Ala",
    version: 3,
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
