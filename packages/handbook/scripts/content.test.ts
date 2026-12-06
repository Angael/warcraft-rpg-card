/**
 * Prove the grouped handbook round-trips the source entries and overlays
 * before the wiki and engine switch to loading it.
 */
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import type { EngineAbilityIndex, HandbookGrants } from "../src/grants.ts";
import { type ContentFile, flattenContent } from "../src/index.ts";
import type { HandbookChunk } from "../src/types.ts";

const root = join(import.meta.dirname, "..");
const readJson = <T>(file: string): T =>
  JSON.parse(readFileSync(join(root, file), "utf8"));

function readDirectory<T>(dir: string): T[] {
  return readdirSync(join(root, dir), { recursive: true, encoding: "utf8" })
    .filter((file) => file.endsWith(".json"))
    .sort()
    .map((file) => readJson<T>(join(dir, file)));
}

test("domain content round-trips the chapter entries and overlays", () => {
  const chapters = readDirectory<HandbookChunk>("data");
  const content = readDirectory<ContentFile>("content");
  const { entries, grants, mechanics } = flattenContent(content);

  assert.equal(new Set(entries.map(({ id }) => id)).size, entries.length);
  assert.deepEqual(
    entries,
    chapters.flatMap((chapter) => chapter.entries),
  );
  assert.deepEqual(grants, readJson<HandbookGrants>("grants.json").grants);
  assert.deepEqual(
    mechanics,
    readJson<EngineAbilityIndex>("abilities.json").mechanics,
  );

  const meta = content.find((file) => "chunks" in file);
  assert.deepEqual(
    meta?.chunks,
    Object.fromEntries(
      chapters.map(({ chunkId, pageStart, pageEnd, leftovers, entries }) => [
        chunkId,
        {
          pageStart,
          pageEnd,
          ...(leftovers === undefined ? {} : { leftovers }),
          entryIds: entries.map(({ id }) => id),
        },
      ]),
    ),
  );
});
