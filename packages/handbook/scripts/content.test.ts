/**
 * Checks the domain traversal and implied parents used by both the wiki and
 * the handbook tools.
 */
import assert from "node:assert/strict";
import test from "node:test";
import {
  type ContentFile,
  flattenContent,
  sourceEntries,
} from "../src/content.ts";
import { contentIssues } from "./content-checks.ts";
import { loadContent, readContentFiles } from "./load-content.ts";

test("domain traversal uses the first page, path and nested array order", () => {
  const { entries } = flattenContent([
    {
      path: "tables.json",
      data: {
        entries: [
          {
            kind: "table",
            id: "table:sample",
            name: "Table",
            text: "",
            page: 10,
            columns: [],
            rows: [],
          },
        ],
      },
    },
    {
      path: "races/sample.json",
      data: {
        race: {
          kind: "race",
          id: "race:sample",
          name: "Race",
          text: "",
          page: 10,
        },
        abilities: [
          {
            kind: "ability",
            id: "ability:sample:trait",
            name: "Trait",
            text: "",
            page: 11,
          },
        ],
        origins: [
          {
            origin: {
              kind: "origin",
              id: "origin:sample:town",
              name: "Town",
              text: "",
              page: 10,
            },
            abilities: [
              {
                kind: "ability",
                id: "ability:town:trait",
                name: "Trait",
                text: "",
                page: 10,
              },
            ],
          },
        ],
      },
    },
  ]);
  assert.deepEqual(
    entries.map(({ id, parentId }) => [id, parentId]),
    [
      ["race:sample", undefined],
      ["ability:sample:trait", "race:sample"],
      ["origin:sample:town", "race:sample"],
      ["ability:town:trait", "origin:sample:town"],
      ["table:sample", undefined],
    ],
  );
});

test("domain trees preserve hierarchy and every entry has a place in source reading order", () => {
  const content = readContentFiles();
  const { entries, meta } = loadContent();
  assert.deepEqual(contentIssues(content), []);
  assert.deepEqual(flattenContent(content.toReversed()).entries, entries);

  const tiers = entries.filter((entry) => entry.kind === "talentTier");
  for (const [slug, parent] of [
    ["rycerz_smierci", "classPath:paladyn:rycerz_smierci"],
    ["lowca_demonow", "classPath:czarnoksieznik:lowca_demonow"],
  ]) {
    const advancedTiers = tiers.filter(
      (tier) => tier.classId === `class:${slug}`,
    );
    assert.equal(advancedTiers.length, 5);
    for (const tier of advancedTiers) assert.equal(tier.parentId, parent);
  }

  assert.deepEqual(
    sourceEntries(entries, meta)
      .map(({ id }) => id)
      .sort(),
    entries.map(({ id }) => id).sort(),
  );
});

test("content layout rejects wrong slot kinds, file slugs and duplicate ids", () => {
  const issues = contentIssues([
    {
      path: "races/town.json",
      data: {
        race: { id: "race:other", kind: "class" },
        abilities: [{ id: "race:other", kind: "talent" }],
        origins: [],
      },
    },
  ] as unknown as ContentFile[]);
  assert.match(issues.join("\n"), /race: expected kind "race"/);
  assert.match(issues.join("\n"), /file name requires id "race:town"/);
  assert.match(issues.join("\n"), /abilities\[0\]: expected kind "ability"/);
  assert.match(issues.join("\n"), /duplicate id race:other/);
});
