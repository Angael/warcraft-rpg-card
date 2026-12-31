import type { ClassId, ClassPathId } from "@/types/enums";
import { describe, expect, it } from "vitest";
import { characteristicUse } from "./characteristicUse";
import {
  createCharacterFromWizardInput,
  recommendedCharacteristics,
} from "./creation";

const useOf = (classId: ClassId, pathId: ClassPathId | "" = "") =>
  characteristicUse(
    createCharacterFromWizardInput({
      characterName: "",
      raceId: "race:ludzie",
      originId: "",
      classId,
      pathId,
      baseCharacteristics: recommendedCharacteristics(classId),
      grantChoices: {},
      size: "Średni",
    }),
  );

describe("characteristicUse", () => {
  it("counts a priest's spells through UM", () => {
    const { um, uses, abilities } = useOf("class:kaplan");
    expect(um.from).toEqual(["SPT", "CHA"]);
    expect(um.names.length).toBeGreaterThan(abilities / 2);
    // In a formula of its own or through UM: one count, each ability once.
    const names = uses.SPT.flatMap((source) => source.names);
    expect(names.length).toBeGreaterThan(um.names.length);
    expect(names).toEqual(expect.arrayContaining(um.names));
    expect(new Set(names).size).toBe(names.length);
    expect(uses.SPT.map(({ source }) => source)).toContain("Światło");
    expect(uses.STR).toEqual([]);
  });
  it("a warrior uses no UM, so nothing counts through it", () => {
    const { um, uses } = useOf("class:wojownik");
    expect(um.names).toEqual([]);
    expect(uses.WS.flatMap(({ names }) => names)).toContain("Heroiczny cios");
  });
  it("says what opened a book outside the class", () => {
    const sources = Object.values(
      useOf("class:kaplan", "classPath:kaplan:krwawy_apostol").uses,
    ).flatMap((list) => list.map(({ source }) => source));
    expect(sources).toContain("Księga Krwi (Ścieżka: Krwawy Apostoł)");
  });
});
