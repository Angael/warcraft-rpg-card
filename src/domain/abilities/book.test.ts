import { ABILITY_SCHOOL_ID, type AbilitySchoolId } from "@/types/enums";
import { describe, expect, it } from "vitest";
import { type AbilityBookCandidate, getAbilityBookSchoolTabs } from "./book";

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
});
