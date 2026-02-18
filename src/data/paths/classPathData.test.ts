import { CLASS_PATH_DEFINITIONS } from "@/data/paths/classPathData";
import { WOW_SPECIALIZATIONS_BY_CLASS } from "@/lib/wowReferenceData";
import { describe, expect, it } from "vitest";

const normalize = (value: string): string =>
  value.trim().toLocaleLowerCase("pl-PL");

describe("CLASS_PATH_DEFINITIONS coverage", () => {
  it("contains an entry for every class path from WOW_SPECIALIZATIONS_BY_CLASS", () => {
    const definedPairs = new Set(
      Object.values(CLASS_PATH_DEFINITIONS).map((entry) => {
        return `${normalize(entry.className)}::${normalize(entry.pathName)}`;
      }),
    );

    const missing: string[] = [];
    for (const [className, paths] of Object.entries(
      WOW_SPECIALIZATIONS_BY_CLASS,
    )) {
      for (const pathName of paths) {
        const key = `${normalize(className)}::${normalize(pathName)}`;
        if (!definedPairs.has(key)) {
          missing.push(`${className} -> ${pathName}`);
        }
      }
    }

    expect(
      missing,
      `Missing class path definitions:\n${missing.join("\n")}`,
    ).toEqual([]);
  });
});
