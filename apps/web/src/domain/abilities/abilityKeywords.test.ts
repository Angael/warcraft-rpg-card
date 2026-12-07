import { describe, expect, it } from "vitest";
import {
  splitTypeTags,
  splitValuedKeywords,
  typeKeyword,
} from "./abilityKeywords";

describe("ability keywords", () => {
  it("splits a type line on commas outside brackets", () => {
    expect(splitTypeTags("pocisk, spowolnienie (2, 4), spętanie")).toEqual([
      "pocisk",
      "spowolnienie (2, 4)",
      "spętanie",
    ]);
  });

  it("finds the keyword behind a printed tag", () => {
    expect(typeKeyword("grad (3)")?.name).toBe("Grad (X)");
    expect(typeKeyword("wzmocnienie ataku")?.name).toBe(
      "Wzmocnienie ataku / strzału",
    );
    expect(typeKeyword("Inne")?.name).toBe("Akcje typu „inne”");
    expect(typeKeyword("coś innego")).toBeUndefined();
  });

  it("finds valued keywords in rule text", () => {
    expect(splitValuedKeywords("wywołujesz Uśpienie (10) u istoty")).toEqual([
      "wywołujesz ",
      "Uśpienie (10)",
      " u istoty",
    ]);
    expect(splitValuedKeywords("obszar (4)")).toEqual(["obszar (4)"]);
  });
});
