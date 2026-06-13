import {
  CLASS_PATH_IDS_BY_CLASS,
  hasClassPath,
} from "@/data/paths/classPathCatalog";
import { CLASS_PATH_DEFINITIONS } from "@/data/paths/classPathData";
import { ABILITY_SCHOOL_ID, CLASS_ID, CLASS_PATH_ID } from "@/types/enums";
import { describe, expect, it } from "vitest";

describe("CLASS_PATH_DEFINITIONS coverage", () => {
  it("contains only definitions registered under their canonical class path ids", () => {
    const missingCanonicalKeys: string[] = [];

    for (const definition of Object.values(CLASS_PATH_DEFINITIONS)) {
      if (!definition) continue;
      if (definition.pathId in CLASS_PATH_DEFINITIONS) continue;
      missingCanonicalKeys.push(
        `${definition.classId} -> ${definition.pathId}`,
      );
    }

    expect(
      missingCanonicalKeys,
      `Class path definitions missing canonical keys:\n${missingCanonicalKeys.join("\n")}`,
    ).toEqual([]);
  });

  it("uses persisted path ids as keys", () => {
    const mismatches: string[] = [];

    for (const [classPathId, definition] of Object.entries(
      CLASS_PATH_DEFINITIONS,
    )) {
      if (!definition) continue;
      if (definition.pathId === classPathId) continue;
      mismatches.push(`${classPathId} -> ${definition.pathId}`);
    }

    expect(
      mismatches,
      `Class path definitions keyed by a different path id:\n${mismatches.join("\n")}`,
    ).toEqual([]);
  });

  it("registers implemented definitions under their catalog class", () => {
    const mismatches: string[] = [];

    for (const definition of Object.values(CLASS_PATH_DEFINITIONS)) {
      if (!definition) continue;
      const classPathIds = CLASS_PATH_IDS_BY_CLASS[definition.classId];
      if (classPathIds.includes(definition.pathId)) continue;
      mismatches.push(`${definition.classId} -> ${definition.pathId}`);
    }

    expect(
      mismatches,
      `Class path definitions assigned to the wrong class:\n${mismatches.join("\n")}`,
    ).toEqual([]);
  });

  it("resolves class path membership from canonical ids", () => {
    expect(
      hasClassPath(CLASS_ID.wojownik, CLASS_PATH_ID.wojownik_gladiator),
    ).toBe(true);
    expect(hasClassPath(CLASS_ID.druid, CLASS_PATH_ID.wojownik_gladiator)).toBe(
      false,
    );
  });

  it("preserves Druid Kła access to the first two wind circles", () => {
    const druidKla =
      CLASS_PATH_DEFINITIONS[CLASS_PATH_ID.druid_druid_kla]?.decisions[0]
        ?.options[0]?.grants;

    expect(druidKla?.abilitySchoolUnlocks).toContain(
      ABILITY_SCHOOL_ID.powietrze,
    );
    expect(druidKla?.abilitySchoolCircleUnlocks).toContainEqual({
      schoolId: ABILITY_SCHOOL_ID.powietrze,
      circle: 2,
    });
  });
});
