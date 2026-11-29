import {
  CLASS_BUM_FORMULA_BY_CLASS_ID,
  calculateClassBUM,
  calculateSkillChance,
  calculateSpeed,
  calculateTotalArmor,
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

describe("battle skill effects (PDF pp. 189–190)", () => {
  it("adds +3 to Speed at Spostrzegawczość rank 3", () => {
    expect(calculateSpeed(21, 2)).toBe(4.2);
    expect(calculateSpeed(21, 3)).toBe(7.2);
  });

  it("adds +1 to Armor at Wytrzymałość rank 3", () => {
    expect(calculateTotalArmor(2.5, 1, 1, 2)).toBe(4);
    expect(calculateTotalArmor(2.5, 1, 1, 3)).toBe(5);
  });
});

describe("skill chance (PDF p.15)", () => {
  it("battle skills use 10 + 1/2 characteristic + modifier", () => {
    expect(calculateSkillChance(40, true, 0)).toBe(30);
    expect(calculateSkillChance(45, true, 3)).toBe(35.5);
  });

  it("basic skills use 15 + 1/2 characteristic + modifier", () => {
    expect(calculateSkillChance(40, false, 0)).toBe(35);
    expect(calculateSkillChance(45, false, 2)).toBe(39.5);
  });
});
