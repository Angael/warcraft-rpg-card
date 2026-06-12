import {
  CLASS_PATH_IDS_BY_CLASS,
  hasClassPath,
} from "@/data/paths/classPathCatalog";
import { CLASS_PATH_DEFINITIONS } from "@/data/paths/classPathData";
import { CLASS_ID, CLASS_PATH_ID } from "@/types/enums";
import { describe, expect, it } from "vitest";

describe("CLASS_PATH_DEFINITIONS coverage", () => {
  it("contains a matching definition for every implemented class path id", () => {
    const definedPairs = new Set(
      Object.values(CLASS_PATH_DEFINITIONS).map((entry) => {
        if (!entry) return "";
        return `${entry.classId}::${entry.pathId}`;
      }),
    );

    const missing: string[] = [];
    for (const [classId, classPathIds] of Object.entries(
      CLASS_PATH_IDS_BY_CLASS,
    )) {
      for (const classPathId of classPathIds) {
        if (!(classPathId in CLASS_PATH_DEFINITIONS)) continue;
        const key = `${classId}::${classPathId}`;
        if (!definedPairs.has(key)) {
          missing.push(`${classId} -> ${classPathId}`);
        }
      }
    }

    expect(
      missing,
      `Missing class path definitions:\n${missing.join("\n")}`,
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
});
