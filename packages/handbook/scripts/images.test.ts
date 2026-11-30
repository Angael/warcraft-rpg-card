/**
 * Every extracted handbook illustration in apps/web/public/wiki/images must be referenced by
 * at least one entry's `images` (or a class `emblem`), and every reference must point at an existing file — no orphans.
 */
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import type { HandbookChunk } from "../src/types.ts";

const pkg = path.resolve(import.meta.dirname, "..");
const publicDir = path.resolve(pkg, "../../apps/web/public");
const dataDir = path.join(pkg, "data");

const files = readdirSync(path.join(publicDir, "wiki/images"), {
  recursive: true,
  withFileTypes: true,
})
  .filter((d) => d.isFile())
  .map((d) => `/${path.relative(publicDir, path.join(d.parentPath, d.name))}`);

const refs: string[] = readdirSync(dataDir)
  .filter((f) => f.endsWith(".json"))
  .flatMap((f) => {
    const chunk = JSON.parse(
      readFileSync(path.join(dataDir, f), "utf8"),
    ) as HandbookChunk;
    return chunk.entries.flatMap((e) => [
      ...(e.images ?? []).map((i) => i.src),
      ...(e.kind === "class" && e.emblem ? [e.emblem.src] : []),
    ]);
  });

test("every extracted illustration is used by a handbook entry", () => {
  assert.ok(files.length > 0);
  const used = new Set(refs);
  assert.deepEqual(
    files.filter((f) => !used.has(f)),
    [],
  );
});

test("every illustration reference resolves to a file", () => {
  const onDisk = new Set(files);
  assert.deepEqual(
    refs.filter((r) => !onDisk.has(r)),
    [],
  );
});
