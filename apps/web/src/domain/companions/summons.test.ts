import { type AbilitySummon, HANDBOOK_ENTRIES } from "@wrpg/handbook";
import { describe, expect, it } from "vitest";
import { UNDEAD_MOUNT_ID, getCatalogCreature } from "./creatureCatalog";
import {
  callCreatures,
  rollDice,
  splitSummons,
  summonCount,
  summonedCreatures,
} from "./summons";

const saplings: AbilitySummon = {
  text: "2d4 uśpionych Sadzonek",
  creatures: ["creature:sadzonka"],
  count: "2d4",
};
const treants: AbilitySummon = {
  text: "1d4 Drzewców",
  creatures: ["creature:drzewiec"],
  count: "1d4",
};

describe("summons", () => {
  it("cuts the text at every phrase, each only once", () => {
    const waiting = [treants, saplings];
    expect(
      splitSummons(
        "Przywołujesz 2d4 uśpionych Sadzonek oraz 1d4 Drzewców. 1d4 Drzewców znika.",
        waiting,
      ),
    ).toEqual([
      "Przywołujesz ",
      saplings,
      " oraz ",
      treants,
      ". 1d4 Drzewców znika.",
    ]);
    expect(waiting).toEqual([]);
    expect(splitSummons("Bez istot.", [treants])).toEqual(["Bez istot."]);
  });

  it("counts by the character's level, or leaves it to the dice", () => {
    const frogs = { ...saplings, count: 2, moreAtLevels: [14, 22] };
    expect(summonCount(frogs, 13)).toEqual({ count: 2 });
    expect(summonCount(frogs, 14)).toEqual({ count: 3 });
    expect(summonCount(frogs, 25)).toEqual({ count: 4 });
    expect(summonCount(saplings, 1)).toEqual({ count: 2, dice: "2d4" });
    expect(rollDice("2d4", () => 0)).toBe(2);
    expect(rollDice("2d4", () => 0.99)).toBe(8);
  });

  it("calls separate companions; mounts come as mounts", () => {
    const three = callCreatures(getCatalogCreature("creature:sadzonka")!, 3);
    expect(new Set(three.map(({ id }) => id)).size).toBe(3);
    expect(three[0]).toMatchObject({ kind: "summon", active: true });
    expect(
      callCreatures(
        getCatalogCreature(UNDEAD_MOUNT_ID)!,
        1,
        "creature:wierzchowiec_bojowy_duzy",
      ),
    ).toMatchObject([
      { kind: "mount", baseCreatureId: "creature:wierzchowiec_bojowy_duzy" },
    ]);
  });

  it("knows every creature the handbook's abilities call", () => {
    const all = HANDBOOK_ENTRIES.flatMap(({ summons = [] }) => summons);
    expect(all.length).toBeGreaterThan(90);
    for (const summon of all)
      expect(summonedCreatures(summon)).toHaveLength(summon.creatures.length);
  });
});
