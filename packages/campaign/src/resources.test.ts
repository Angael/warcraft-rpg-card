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
