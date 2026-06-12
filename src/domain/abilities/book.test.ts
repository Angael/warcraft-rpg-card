import { ABILITY_SCHOOL_ID, type AbilitySchoolId } from "@/types/enums";
import { describe, expect, it } from "vitest";
import {
  type AbilityBookCandidate,
  getAbilityBookCircleGroups,
  getAbilityBookCircleGroupsBySchool,
  getAbilityBookSchoolTabs,
  sortAbilityBookSearchCandidates,
} from "./book";

const candidate = (
  schoolId: AbilitySchoolId | null,
  school: string | null,
  name = school ?? "Rasowa",
): AbilityBookCandidate => ({
  id: schoolId ? `school:${schoolId}:${name}` : undefined,
  sourceType: schoolId ? "class" : "race",
  sourceLabel: schoolId ? "Klasa" : "Rasa",
  name,
  description: "",
  isPassive: false,
  puCost: 0,
  krag: null,
  schoolId,
  school,
});

const withCircle = (
  schoolId: AbilitySchoolId | null,
  school: string | null,
  krag: number | null,
  name = krag === null ? "Bez kręgu" : `Krąg ${krag}`,
): AbilityBookCandidate => ({
  ...candidate(schoolId, school, name),
  krag,
});

describe("ability book helpers", () => {
  it("builds school tabs from canonical school ids", () => {
    expect(
      getAbilityBookSchoolTabs([
        candidate(ABILITY_SCHOOL_ID.orez, "Oręż"),
        candidate(ABILITY_SCHOOL_ID.orez, "Renamed display label"),
        candidate(ABILITY_SCHOOL_ID.ogien, "Ogień"),
        candidate(null, null),
      ]),
    ).toEqual([
      { schoolId: ABILITY_SCHOOL_ID.ogien, label: "Ogień" },
      { schoolId: ABILITY_SCHOOL_ID.orez, label: "Oręż" },
    ]);
  });

  it("groups candidates by numeric circle before label fallback", () => {
    expect(
      getAbilityBookCircleGroups([
        withCircle(ABILITY_SCHOOL_ID.orez, "Oręż", 10),
        withCircle(ABILITY_SCHOOL_ID.orez, "Oręż", null),
        withCircle(ABILITY_SCHOOL_ID.orez, "Oręż", 2),
      ]).map((group) => ({
        key: group.circleKey,
        label: group.circleLabel,
        names: group.candidates.map((entry) => entry.name),
      })),
    ).toEqual([
      { key: "circle:2", label: "Krąg 2", names: ["Krąg 2"] },
      { key: "circle:10", label: "Krąg 10", names: ["Krąg 10"] },
      { key: "no-circle", label: "Bez kręgu", names: ["Bez kręgu"] },
    ]);
  });

  it("groups class circles by canonical school ids", () => {
    const groupsBySchool = getAbilityBookCircleGroupsBySchool(
      [
        withCircle(ABILITY_SCHOOL_ID.orez, "Oręż", 1, "Cięcie"),
        withCircle(ABILITY_SCHOOL_ID.ogien, "Ogień", 2, "Płomień"),
      ],
      [ABILITY_SCHOOL_ID.ogien, ABILITY_SCHOOL_ID.orez],
    );

    expect(
      [...groupsBySchool.entries()].map(([schoolId, groups]) => [
        schoolId,
        groups.map((group) => group.candidates.map((entry) => entry.name)),
      ]),
    ).toEqual([
      [ABILITY_SCHOOL_ID.ogien, [["Płomień"]]],
      [ABILITY_SCHOOL_ID.orez, [["Cięcie"]]],
    ]);
  });

  it("sorts search candidates by source and canonical school id before labels", () => {
    expect(
      sortAbilityBookSearchCandidates([
        candidate(ABILITY_SCHOOL_ID.orez, "Z renamed Oręż", "Cięcie"),
        candidate(null, null, "Zdolność rasowa"),
        candidate(ABILITY_SCHOOL_ID.ogien, "Z renamed Ogień", "Płomień"),
        candidate(ABILITY_SCHOOL_ID.orez, "A renamed Oręż", "Blok"),
      ]).map((entry) => entry.name),
    ).toEqual(["Zdolność rasowa", "Płomień", "Blok", "Cięcie"]);
  });
});
