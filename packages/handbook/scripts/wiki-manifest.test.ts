/** Verifies generated wiki assets preserve the handbook's ownership, order and search inputs. */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import {
  entriesInFile,
  flattenContent,
  sourceEntries,
} from "../src/content.ts";
import { stripLinks } from "../src/links.ts";
import type { EntryKind } from "../src/types.ts";
import type { WikiManifest, WikiSearchShard } from "../src/wikiManifest.ts";
import {
  generatedIndexes,
  staleGeneratedIndexes,
} from "./generated-indexes.ts";
import {
  contentDir,
  readContentFiles,
  readSearchAliases,
} from "./load-content.ts";

const directory = join(contentDir, "..");
const files = readContentFiles();
const content = flattenContent(files);
const entries = sourceEntries(content.entries, content.meta);
const aliases = readSearchAliases();
const indexes = generatedIndexes(files, aliases, content);
const manifest: WikiManifest = JSON.parse(indexes["wiki-manifest.json"]!);

test("manifest has one ordered row per entry with its owning file and page span", () => {
  const count = files.reduce(
    (total, { data }) => total + entriesInFile(data).length,
    0,
  );
  assert.equal(manifest.entries.length, count);
  assert.equal(new Set(manifest.entries.map(({ id }) => id)).size, count);
  assert.deepEqual(
    manifest.files,
    files.map(({ path }) => path),
  );
  assert.deepEqual(
    manifest.entries.map(({ id }) => id),
    entries.map(({ id }) => id),
  );

  const rows = new Map(manifest.entries.map((row) => [row.id, row]));
  for (const { path, data } of files) {
    for (const entry of entriesInFile(data)) {
      const row = rows.get(entry.id);
      assert.ok(row, entry.id);
      assert.equal(manifest.files[row.file], path, entry.id);
      assert.equal(row.page, entry.page, entry.id);
      assert.equal(row.pageEnd, entry.pageEnd, entry.id);
      assert.equal(row.parentId, entry.parentId, entry.id);
      assert.equal(Object.hasOwn(row, "text"), false, entry.id);
    }
  }
  for (const [retired, current] of Object.entries(manifest.retired)) {
    assert.equal(rows.has(retired), false, retired);
    assert.ok(rows.has(current), current);
  }
});

test("manifest merges inline and external aliases in order", () => {
  for (const [i, entry] of entries.entries()) {
    const expected = [
      ...new Set([...(entry.aliases ?? []), ...(aliases[entry.id] ?? [])]),
    ];
    assert.deepEqual(manifest.entries[i]?.aliases ?? [], expected, entry.id);
  }
});

test("kind shards preserve legacy search text and duplicate groups", () => {
  const kinds = new Map<EntryKind, WikiSearchShard>();
  const offsets = new Map<EntryKind, number>();
  const groups = new Map<string, number[]>();
  for (const [i, entry] of entries.entries()) {
    let shard = kinds.get(entry.kind);
    if (!shard) {
      shard = JSON.parse(
        indexes[`wiki-search/${entry.kind}.json`]!,
      ) as WikiSearchShard;
      kinds.set(entry.kind, shard);
    }
    const offset = offsets.get(entry.kind) ?? 0;
    offsets.set(entry.kind, offset + 1);

    const stats =
      entry.kind === "ability" && entry.parentId?.startsWith("abilitySchool:")
        ? Object.entries(entry.fields ?? {}).map(
            ([label, value]) => `${label}: ${value}`,
          )
        : [];
    const expected = fold(stripLinks([entry.text, ...stats].join(" ")));
    assert.equal(shard.text[offset], expected, entry.id);
    const key =
      expected.length >= 40
        ? `t|${entry.kind}|${expected}`
        : `${fold(entry.name)}|${expected}`;
    const group = groups.get(key);
    if (group) group.push(i);
    else groups.set(key, [i]);
  }
  for (const [kind, shard] of kinds) {
    assert.equal(shard.text.length, offsets.get(kind), kind);
    if (shard.snippets)
      assert.equal(shard.snippets.length, shard.text.length, kind);
  }
  for (const group of groups.values()) {
    const expected = group.length > 1 ? entries[group[0]!]!.id : undefined;
    for (const i of group)
      assert.equal(manifest.entries[i]!.duplicateGroup, expected);
  }
});

function fold(text: string): string {
  return text
    .toLocaleLowerCase("pl")
    .replace(/ł/g, "l")
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/[„”"'’]/g, "")
    .trim();
}

test("stale detection distinguishes changed and missing output from current files", () => {
  const manifestPath = "wiki-manifest.json";
  const shardPath = "wiki-search/ability.json";
  const missingPath = "wiki-search/absent.json";
  assert.deepEqual(staleGeneratedIndexes(directory, indexes), []);
  assert.deepEqual(
    staleGeneratedIndexes(directory, {
      [manifestPath]: `${indexes[manifestPath]} `,
      [shardPath]: readFileSync(join(directory, shardPath), "utf8"),
      [missingPath]: "[]",
    }),
    [manifestPath, missingPath],
  );
  assert.deepEqual(
    staleGeneratedIndexes(directory, { ...indexes, [shardPath]: "{}" }),
    [shardPath],
  );
});
