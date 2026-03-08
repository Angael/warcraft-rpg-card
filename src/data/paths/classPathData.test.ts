import {
  CLASS_PATH_IDS_BY_CLASS,
  CLASS_PATH_NAME,
} from "@/data/paths/classPathCatalog";
import { CLASS_PATH_DEFINITIONS } from "@/data/paths/classPathData";
import { describe, expect, it } from "vitest";

const normalize = (value: string): string =>
  value.trim().toLocaleLowerCase("pl-PL");

describe("CLASS_PATH_DEFINITIONS coverage", () => {
  it("contains an entry for every class path from CLASS_PATH_IDS_BY_CLASS", () => {
    const definedPairs = new Set(
      Object.values(CLASS_PATH_DEFINITIONS).map((entry) => {
        if (!entry) return "";
        return `${entry.classId}::${normalize(CLASS_PATH_NAME[entry.pathId])}`;
      }),
    );

    const missing: string[] = [];
    for (const [classId, classPathIds] of Object.entries(
      CLASS_PATH_IDS_BY_CLASS,
    )) {
      for (const classPathId of classPathIds) {
        const pathName = CLASS_PATH_NAME[classPathId];
        const key = `${classId}::${normalize(pathName)}`;
        if (!definedPairs.has(key)) {
          missing.push(`${classId} -> ${pathName}`);
        }
      }
    }

    expect(
      missing,
      `Missing class path definitions:\n${missing.join("\n")}`,
    ).toEqual([]);
  });
});
