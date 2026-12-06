/// <reference types="node" />
/**
 * Keeps legacy save data and ID translation behind the save boundary.
 * Run in Vitest to guard both relative and aliased imports from app code.
 */
import { readFileSync, readdirSync } from "node:fs";
import { posix } from "node:path";
import { describe, expect, it } from "vitest";

const SRC_DIR = "src";
const MIGRATION_DIRS = ["src/domain/save/", "src/domain/engine/idMap/"];

// These tests deliberately construct old records or compare with pre-migration values.
const LEGACY_FIXTURE_TESTS = new Set([
  "src/domain/character/persistence.test.ts",
  "src/domain/character/v1Saves.golden.test.ts",
  "src/domain/engine/characterDerived.test.ts",
  "src/domain/engine/derive.stats.test.ts",
  "src/domain/engine/derive.test.ts",
  "src/domain/engine/handbookUnlocks.test.ts",
  "src/domain/engine/skills.test.ts",
  "src/lib/persistedIds.test.ts",
]);

const walk = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true })
    .sort((a, b) => a.name.localeCompare(b.name))
    .flatMap((entry) => {
      const path = posix.join(dir, entry.name);
      return entry.isDirectory() ? walk(path) : [path];
    });

const MODULE_SPECIFIER =
  /\b(?:from\s*|import\s*(?:\(\s*)?|require\s*\(\s*)(["'])([^"'\r\n]+)\1/g;
const LEGACY_MODULE =
  /^src\/domain\/(?:engine\/idMap(?:\/|$)|save\/(?:migrateV1(?:\.[cm]?[jt]sx?)?$|v1(?:\/|$)|migrations(?:\/|$)))/;

const resolveImport = (file: string, specifier: string) => {
  if (specifier.startsWith("@/"))
    return posix.join(SRC_DIR, specifier.slice(2));
  if (specifier.startsWith("."))
    return posix.join(posix.dirname(file), specifier);
  return specifier;
};

describe("legacy save boundary", () => {
  it("limits legacy imports to save migration and explicit fixture tests", () => {
    const violations = walk(SRC_DIR)
      .filter(
        (file) =>
          /\.[cm]?[jt]sx?$/.test(file) &&
          !MIGRATION_DIRS.some((dir) => file.startsWith(dir)) &&
          !LEGACY_FIXTURE_TESTS.has(file),
      )
      .flatMap((file) =>
        Array.from(readFileSync(file, "utf8").matchAll(MODULE_SPECIFIER))
          .map((match) => match[2])
          .filter((specifier) =>
            LEGACY_MODULE.test(resolveImport(file, specifier)),
          )
          .map((specifier) => `${file} imports ${specifier}`),
      );
    expect(violations).toEqual([]);
  });
});
