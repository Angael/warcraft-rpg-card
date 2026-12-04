import { describe, expect, it } from "vitest";
import {
  UNRECOGNISED,
  isVocabularyToken,
  toSafeCount,
  toSafeText,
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
      "-12.5",
      "",
    ]) {
      expect(toSafeText(id)).toBe(id);
    }
  });

  it("cuts what the app does not define, whatever its shape", () => {
    expect(isVocabularyToken("Kowalski")).toBe(false);
    expect(toSafeText("Kowalski")).toBe(UNRECOGNISED);
    expect(toSafeText("notes")).toBe(UNRECOGNISED);
    expect(toSafeText("chosenAbility:Kula Ognia")).toBe(
      `chosenAbility:${UNRECOGNISED}`,
    );
    expect(toSafeText("wojownik::talent::15:haslo123")).toBe(
      `wojownik::talent::15:${UNRECOGNISED}`,
    );
    expect(toSafeText("race:vulpera,Ola")).toBe(`race:vulpera,${UNRECOGNISED}`);
    expect(toSafeText("600123456")).toBe(UNRECOGNISED);
    expect(toSafeText(42)).toBe("42");
    expect(toSafeText({ name: "Jan" })).toBe(UNRECOGNISED);
    expect(toSafeText(undefined)).toBe(UNRECOGNISED);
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
