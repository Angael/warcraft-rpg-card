import { ABILITY_SCHOOLS_BY_ID } from "@/data/abilities/classes/schools";
import { getClassStarterAbilities } from "@/lib/classStartingData";
import { ABILITY_SCHOOL_ID, CLASS_ID } from "@/types/enums";
import { describe, expect, it } from "vitest";
import { getClassAbilityBook } from "./classAbilityBook";

describe("getClassAbilityBook", () => {
  it("dedupes default and extra schools by persisted ability ID", () => {
    const baseIds = getClassAbilityBook(CLASS_ID.mag).map((entry) => entry.id);
    const withDuplicateExtraIds = getClassAbilityBook(CLASS_ID.mag, [
      ABILITY_SCHOOL_ID.magia_uniwersalna,
    ]).map((entry) => entry.id);

    expect(withDuplicateExtraIds).toEqual(baseIds);
  });

  it("keeps canonical school IDs beside display labels", () => {
    const entry = getClassAbilityBook(CLASS_ID.wojownik).find(
      (ability) => ability.id === "school:furia:furia_gniew",
    );

    expect(entry?.schoolId).toBe(ABILITY_SCHOOL_ID.furia);
    expect(entry?.school).toBe(
      ABILITY_SCHOOLS_BY_ID[ABILITY_SCHOOL_ID.furia].name,
    );
  });
});

describe("getClassStarterAbilities", () => {
  it("resolves starter ability school labels from school IDs", () => {
    const starter = getClassStarterAbilities(CLASS_ID.wojownik);

    expect(starter.alwaysGranted[0]).toMatchObject({
      id: "school:furia:furia_gniew",
      schoolId: ABILITY_SCHOOL_ID.furia,
      school: ABILITY_SCHOOLS_BY_ID[ABILITY_SCHOOL_ID.furia].name,
    });
  });

  it("resolves every Majster starter from the class book (10.1.0, s. 56)", () => {
    const starter = getClassStarterAbilities(CLASS_ID.majster);
    const bookIds = new Set(
      getClassAbilityBook(CLASS_ID.majster).map((entry) => entry.id),
    );

    expect(starter.alwaysGranted.map((entry) => entry.id)).toEqual([
      "school:inzynieria_ogolna:zawodowy_inzynier",
      "school:inzynieria_ogolna:zlom",
      "school:ksiega_technologii:majster",
    ]);
    expect(starter.choiceGroup.map((entry) => entry.id)).toEqual([
      "school:rozbiorka:genialny_strzal",
      "school:fortyfikacja:cios_techniczny",
    ]);
    for (const entry of [...starter.alwaysGranted, ...starter.choiceGroup]) {
      expect(bookIds.has(entry.id)).toBe(true);
    }
  });
});
