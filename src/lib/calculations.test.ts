import {
  CLASS_BUM_FORMULA_BY_CLASS_ID,
  calculateClassBUM,
} from "@/lib/calculations";
import { CLASS_ID } from "@/types/enums";
import { describe, expect, it } from "vitest";

describe("class BUM calculations", () => {
  it("keys formulas by persisted class IDs", () => {
    expect(CLASS_BUM_FORMULA_BY_CLASS_ID[CLASS_ID.wojownik]).toBe(
      "1/2 x (SPT + CHA)",
    );
    expect(CLASS_BUM_FORMULA_BY_CLASS_ID[CLASS_ID.lowca]).toBe(
      "1/2 x (SPT + STA)",
    );
    expect(CLASS_BUM_FORMULA_BY_CLASS_ID[CLASS_ID.mag]).toBe(
      "1/2 x (SPT + INT)",
    );
  });

  it("calculates BUM from class IDs without display-name lookups", () => {
    expect(calculateClassBUM(CLASS_ID.wojownik, 10, 18, 40, 80)).toBe(14);
    expect(calculateClassBUM(CLASS_ID.lowca, 10, 18, 40, 80)).toBe(25);
    expect(calculateClassBUM(CLASS_ID.mag, 10, 18, 40, 80)).toBe(45);
  });
});
