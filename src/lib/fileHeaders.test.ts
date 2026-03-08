/// <reference types="node" />

import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { describe, expect, it } from "vitest";

const LIB_DIR = join(process.cwd(), "src/lib");

const collectLibFiles = (dir: string): string[] => {
  const entries = readdirSync(dir).sort();
  const files: string[] = [];

  for (const entry of entries) {
    const absolutePath = join(dir, entry);
    const stats = statSync(absolutePath);

    if (stats.isDirectory()) {
      files.push(...collectLibFiles(absolutePath));
      continue;
    }

    const isCodeFile =
      absolutePath.endsWith(".ts") || absolutePath.endsWith(".tsx");
    const isTestFile =
      absolutePath.endsWith(".test.ts") ||
      absolutePath.endsWith(".test.tsx") ||
      absolutePath.includes("/__tests__/");

    if (isCodeFile && !isTestFile) {
      files.push(absolutePath);
    }
  }

  return files;
};

const HEADER_PATTERN =
  /^\/\*\*\n \* Why: .+\n \* Use in: .+\n(?: \* Keep out: .+\n)? \*\/\n/;

describe("src/lib file headers", () => {
  it("requires every non-test file to start with a Why/Use in header", () => {
    const failures = collectLibFiles(LIB_DIR).filter((absolutePath) => {
      const content = readFileSync(absolutePath, "utf8");
      return !HEADER_PATTERN.test(content);
    });

    expect(
      failures.map((absolutePath) => relative(process.cwd(), absolutePath)),
    ).toEqual([]);
  });
});
