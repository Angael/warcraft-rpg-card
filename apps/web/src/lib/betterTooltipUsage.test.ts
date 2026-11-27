/// <reference types="node" />

import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { describe, expect, it } from "vitest";

const SRC_DIR = join(process.cwd(), "src");
// Mantine Tooltip/HoverCard are being phased out; hints use `Tooltip` from @/components/ui/primitives.
const FORBIDDEN_IMPORT =
  /import\s*(?:type\s*)?\{[^}]*\b(?:Tooltip|HoverCard)\b[^}]*\}\s*from\s*"@mantine\/core"/;
const ALLOWED = new Set([
  "src/components/ui/BetterTooltip.tsx",
  "src/components/tabs/classTab/OptionEffects.tsx",
]);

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
  it("rejects new Mantine Tooltip/HoverCard imports", () => {
    const failures = collectSourceFiles(SRC_DIR)
      .filter(
        (absolutePath) =>
          !ALLOWED.has(relative(process.cwd(), absolutePath)) &&
          FORBIDDEN_IMPORT.test(readFileSync(absolutePath, "utf8")),
      )
      .map(
        (absolutePath) =>
          `${relative(process.cwd(), absolutePath)}: use Tooltip from @/components/ui/primitives (no Mantine Tooltip/HoverCard)`,
      );

    expect(failures).toEqual([]);
  });
});
