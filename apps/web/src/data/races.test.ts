import {
  ORIGIN_SIZE,
  RACE_NAME,
  RACE_SIZE,
  getStartingSize,
} from "@/data/races";
import { ORIGIN_ID, RACE_ID } from "@/domain/character/v1IdentityIds";

import { describe, expect, it } from "vitest";

describe("RACE_NAME map", () => {
  it("contains exactly every race id from RACE_ID", () => {
    expect(Object.keys(RACE_NAME).sort()).toEqual(
      Object.values(RACE_ID).sort(),
    );
  });
});

describe("race starting size", () => {
  it("covers every race id", () => {
    expect(Object.keys(RACE_SIZE).sort()).toEqual(
      Object.values(RACE_ID).sort(),
    );
  });

  it("only lists origin overrides that differ from the race size", () => {
    for (const [originId, size] of Object.entries(ORIGIN_SIZE)) {
      const raceId = Object.values(RACE_ID).find((id) =>
        originId.startsWith(`${id}__`),
      );
      expect(raceId).toBeDefined();
      if (raceId) expect(RACE_SIZE[raceId]).not.toBe(size);
    }
  });

  it("matches handbook sizes incl. origin exceptions", () => {
    expect(getStartingSize(RACE_ID.gnomy, null)).toBe("Mały");
    expect(getStartingSize(RACE_ID.taureni, null)).toBe("Duży");
    expect(getStartingSize(RACE_ID.aqir, ORIGIN_ID.aqir__mantydzi)).toBe(
      "Średni",
    );
    expect(getStartingSize(RACE_ID.aqir, ORIGIN_ID.aqir__nerubianie)).toBe(
      "Duży",
    );
    expect(
      getStartingSize(
        RACE_ID.smoczy_sluzebnicy,
        ORIGIN_ID.smoczy_sluzebnicy__dracthyr,
      ),
    ).toBe("Średni");
    expect(
      getStartingSize(
        RACE_ID.smoczy_sluzebnicy,
        ORIGIN_ID.smoczy_sluzebnicy__drakonidzi,
      ),
    ).toBe("Duży");
  });
});
