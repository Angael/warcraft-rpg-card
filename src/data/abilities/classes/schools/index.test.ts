import { describe, expect, it } from "vitest";
import { ABILITY_SCHOOLS_BY_ID } from "./index";

const schoolModules = import.meta.glob("./*.ts", { eager: true });

describe("ABILITY_SCHOOLS_BY_ID", () => {
  it("uses keys consistent with school id", () => {
    for (const [schoolId, school] of Object.entries(ABILITY_SCHOOLS_BY_ID)) {
      expect(school.id, `School key "${schoolId}" should match school.id`).toBe(
        schoolId,
      );
    }
  });

  it("includes every school file from the filesystem", () => {
    const excludedFiles = new Set([
      "./index.ts",
      "./index.test.ts",
      "./abilitiesIntegrity.test.ts",
    ]);
    const filesOnDisk = Object.keys(schoolModules).filter(
      (f) => !excludedFiles.has(f),
    );

    const registeredSchoolIds = new Set(Object.keys(ABILITY_SCHOOLS_BY_ID));

    const unregistered: string[] = [];
    for (const filePath of filesOnDisk) {
      const mod = schoolModules[filePath] as Record<string, unknown>;
      const schools = Object.values(mod).filter(
        (v): v is { id: string } =>
          typeof v === "object" &&
          v !== null &&
          "id" in v &&
          typeof (v as { id: unknown }).id === "string",
      );
      for (const school of schools) {
        if (!registeredSchoolIds.has(school.id)) {
          unregistered.push(`${filePath}: school id "${school.id}"`);
        }
      }
    }

    expect(
      unregistered,
      `School files on disk not included in ABILITY_SCHOOLS_BY_ID:\n${unregistered.join("\n")}`,
    ).toEqual([]);
  });
});
