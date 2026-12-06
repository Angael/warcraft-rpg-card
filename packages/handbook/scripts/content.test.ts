/**
 * Prove the grouped handbook preserves the source entries and overlays
 * before the wiki and engine switch to loading it.
 */
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { join, sep } from "node:path";
import test from "node:test";
import type { EngineAbilityIndex, HandbookGrants } from "../src/grants.ts";
import { type ContentData, flattenContent } from "../src/index.ts";
import type { HandbookChunk, HandbookEntry } from "../src/types.ts";

// The PDF ties these trees to the named paths (Death Knight pp. 401, 405;
// Demon Hunter pp. 151, 410, 414). The chapter entries had no parentId.
const correctedParents: Partial<Record<string, string>> = {
  "talentTier:rycerz_smierci:5": "classPath:paladyn:rycerz_smierci",
  "talentTier:rycerz_smierci:10": "classPath:paladyn:rycerz_smierci",
  "talentTier:rycerz_smierci:15": "classPath:paladyn:rycerz_smierci",
  "talentTier:rycerz_smierci:20": "classPath:paladyn:rycerz_smierci",
  "talentTier:rycerz_smierci:25": "classPath:paladyn:rycerz_smierci",
  "talentTier:lowca_demonow:5": "classPath:czarnoksieznik:lowca_demonow",
  "talentTier:lowca_demonow:10": "classPath:czarnoksieznik:lowca_demonow",
  "talentTier:lowca_demonow:15": "classPath:czarnoksieznik:lowca_demonow",
  "talentTier:lowca_demonow:20": "classPath:czarnoksieznik:lowca_demonow",
  "talentTier:lowca_demonow:25": "classPath:czarnoksieznik:lowca_demonow",
};

const root = join(import.meta.dirname, "..");
const readJson = <T>(file: string): T =>
  JSON.parse(readFileSync(join(root, file), "utf8"));

function readDirectory<T>(dir: string) {
  return readdirSync(join(root, dir), { recursive: true, encoding: "utf8" })
    .filter((file) => file.endsWith(".json"))
    .sort()
    .map((file) => ({
      path: file.split(sep).join("/"),
      data: readJson<T>(join(dir, file)),
    }));
}

// Nesting makes each subtree contiguous. Each array's sibling entries
// still follow chapter order, even when children came from other pages.
function fileOrder(
  value: unknown,
  originalOrder: ReadonlyMap<string, number>,
  path: string,
): { id: string; page: number }[] {
  if (value === null || typeof value !== "object") return [];
  if (
    "id" in value &&
    typeof value.id === "string" &&
    "page" in value &&
    typeof value.page === "number"
  )
    return [{ id: value.id, page: value.page }];
  if (Array.isArray(value)) {
    const groups = value.map((child) => fileOrder(child, originalOrder, path));
    const siblings = groups.flatMap((group) => group.slice(0, 1));
    const ranks = siblings.map(({ id }) => originalOrder.get(id)!);
    assert.deepEqual(
      ranks,
      ranks.toSorted((a, b) => a - b),
      path,
    );
    return groups.flat();
  }
  return Object.values(value).flatMap((child) =>
    fileOrder(child, originalOrder, path),
  );
}

test("domain content round-trips the chapter entries and overlays", () => {
  const chapters = readDirectory<HandbookChunk>("data").map(({ data }) => data);
  const original = chapters.flatMap((chapter) => chapter.entries);
  const originalOrder = new Map(original.map(({ id }, index) => [id, index]));
  const content = readDirectory<ContentData>("content");
  const { entries, grants, mechanics } = flattenContent(content.toReversed());

  assert.equal(new Set(entries.map(({ id }) => id)).size, entries.length);
  const expected = original.map((entry) => {
    const parentId = correctedParents[entry.id];
    if (parentId === undefined) return entry;
    assert.equal(entry.parentId, undefined, entry.id);
    return { ...entry, parentId };
  });
  const inPageOrder = (list: HandbookEntry[]) =>
    list.toSorted(
      (a, b) =>
        a.page - b.page || originalOrder.get(a.id)! - originalOrder.get(b.id)!,
    );
  assert.deepEqual(inPageOrder(entries), inPageOrder(expected));

  const orderedFiles = content.map(({ data, path }) => {
    const entries = fileOrder(data, originalOrder, path);
    return { entries, firstPage: Math.min(...entries.map(({ page }) => page)) };
  });
  // readDirectory sorts paths first, so the stable page sort retains that tiebreaker.
  const expectedOrder = orderedFiles
    .sort((a, b) => a.firstPage - b.firstPage)
    .flatMap(({ entries }) => entries.map(({ id }) => id));
  assert.deepEqual(
    entries.map(({ id }) => id),
    expectedOrder,
  );

  assert.deepEqual(grants, readJson<HandbookGrants>("grants.json").grants);
  assert.deepEqual(
    mechanics,
    readJson<EngineAbilityIndex>("abilities.json").mechanics,
  );

  const meta = content.map(({ data }) => data).find((data) => "chunks" in data);
  assert.deepEqual(
    meta?.chunks,
    Object.fromEntries(
      chapters.map(({ chunkId, entries, ...metadata }) => [chunkId, metadata]),
    ),
  );
});
