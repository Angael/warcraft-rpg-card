import { describe, expect, it } from "vitest";
import {
  isVocabularyToken,
  toKnownId,
  toSafeCount,
  toSafeValue,
} from "./analyticsSafe";

describe("analytics vocabulary gate", () => {
  it("keeps ids the app defines", () => {
    for (const id of [
      "wojownik::talent::15",
      "class:lowca/advanced_skill",
      "ability:plemiona_trolli_trolle_zandalari:kraina_bogow/loa",
      "race:vulpera,talent:druid:10:druid_pazura",
      "sztuka-przetrwania:AGY",
      "missing rule data",
    ]) {
      expect(toKnownId(id)).toBe(id);
    }
  });

  it("drops anything the app does not define, whatever its shape", () => {
    expect(isVocabularyToken("Kowalski")).toBe(false);
    for (const value of [
      "Kowalski",
      "notes",
      "chosenAbility:Kula Ognia",
      "wojownik::talent::15:haslo123",
      "race:vulpera,Ola",
      "600123456",
      "",
      { name: "Jan" },
      undefined,
    ]) {
      expect(toSafeValue(value)).toBeUndefined();
    }
  });

  it("sends plain numbers as numbers", () => {
    expect(toSafeValue(42)).toBe(42);
    expect(toSafeValue("-12.5")).toBe(-12.5);
    expect(toSafeValue(Number.NaN)).toBeUndefined();
  });

  it("sends save numbers only when they are small whole numbers", () => {
    expect(toSafeCount(1)).toBe(1);
    expect(toSafeCount(25)).toBe(25);
    expect(toSafeCount("1")).toBeUndefined();
    expect(toSafeCount(600123456)).toBeUndefined();
    expect(toSafeCount(1.5)).toBeUndefined();
    expect(toSafeCount(-1)).toBeUndefined();
  });
});
