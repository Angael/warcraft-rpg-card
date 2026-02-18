import { ABILITY_SCHOOLS_BY_ID } from "./index";
import { describe, expect, it } from "vitest";

describe("ABILITY_SCHOOLS_BY_ID", () => {
  it("uses keys consistent with school id", () => {
    for (const [schoolId, school] of Object.entries(ABILITY_SCHOOLS_BY_ID)) {
      expect(
        school.id,
        `School key "${schoolId}" should match school.id`,
      ).toBe(schoolId);
    }
  });
});
