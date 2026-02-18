import { describe, expect, it } from "vitest";
import { RACE_NAME } from "@/data/races";
import { RACE_ID } from "@/types/enums";

describe("RACE_NAME map", () => {
  it("contains exactly every race id from RACE_ID", () => {
    expect(Object.keys(RACE_NAME).sort()).toEqual(
      Object.values(RACE_ID).sort(),
    );
  });
});
