/// <reference types="node" />

import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { describe, expect, it } from "vitest";

const SRC_DIR = join(process.cwd(), "src");
const FORBIDDEN_TOOLTIP_TAG = `<${"Tooltip"}`;

const collectSourceFiles = (dir: string): string[] => {
  const entries = readdirSync(dir).sort();
  const files: string[] = [];

  for (const entry of entries) {
    const absolutePath = join(dir, entry);
    const stats = statSync(absolutePath);

    if (stats.isDirectory()) {
      files.push(...collectSourceFiles(absolutePath));
      continue;
    }

    if (absolutePath.endsWith(".ts") || absolutePath.endsWith(".tsx")) {
      files.push(absolutePath);
    }
  }

  return files;
};

describe("BetterTooltip usage guard", () => {
  it("rejects direct Tooltip JSX usage in source files", () => {
    const failures = collectSourceFiles(SRC_DIR)
      .filter((absolutePath) =>
        readFileSync(absolutePath, "utf8").includes(FORBIDDEN_TOOLTIP_TAG),
      )
      .map(
        (absolutePath) =>
          `${relative(process.cwd(), absolutePath)}: use BetterTooltip instead of Tooltip`,
      );

    expect(failures).toEqual([]);
  });
});
