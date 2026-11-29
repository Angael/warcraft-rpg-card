/**
 * Fixture tests for ./entry-checks.ts plus a real-data regression run of validate.ts.
 * Why: the validator once passed while shipping dangling ids and misplaced text; these pin each rule
 * so a loosened check fails here. Run with pnpm --filter @wrpg/handbook test.
 */
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import path from "node:path";
import { test } from "node:test";
import type { HandbookEntry } from "../src/types.ts";
import { alignment, entryIssues } from "./entry-checks.ts";

const E = (x: Record<string, unknown>) =>
  ({ name: "X", page: 1, text: "", ...x }) as unknown as HandbookEntry;
const base = [
  E({ id: "class:mag", kind: "class" }),
  E({
    id: "classPath:mag:ogien",
    kind: "classPath",
    classId: "class:mag",
    parentId: "class:mag",
  }),
  E({
    id: "classPath:paladyn:rycerz_smierci",
    kind: "classPath",
    classId: "class:mag",
    parentId: "class:mag",
  }),
  E({
    id: "pathLevel:mag:ogien:1",
    kind: "pathLevel",
    classPathId: "classPath:mag:ogien",
    parentId: "classPath:mag:ogien",
    level: 1,
  }),
  E({
    id: "talentTier:mag:5",
    kind: "talentTier",
    classId: "class:mag",
    parentId: "class:mag",
    level: 5,
  }),
  E({ id: "rule:a", kind: "rule" }),
];
const idx = (extra: HandbookEntry[] = []) =>
  new Map([...base, ...extra].map((e) => [e.id, e]));
const rules = (e: HandbookEntry) =>
  entryIssues(e, idx([e])).map((m) => m.slice(0, m.indexOf(":")));

test("valid fixtures have no issues", () => {
  for (const e of base) assert.deepEqual(entryIssues(e, idx()), [], e.id);
});

test("references: parent, parent kind, refs, classId, classPathId", () => {
  assert.deepEqual(
    rules(E({ id: "rule:b", kind: "rule", parentId: "rule:nope" })),
    ["ref-parent"],
  );
  assert.deepEqual(
    rules(E({ id: "origin:x", kind: "origin", parentId: "rule:a" })),
    ["ref-parent-kind"],
  );
  assert.deepEqual(
    rules(E({ id: "rule:b", kind: "rule", refs: ["keyword:nope"] })),
    ["ref-refs"],
  );
  assert.deepEqual(
    rules(
      E({
        id: "talentTier:x:5",
        kind: "talentTier",
        classId: "class:typo",
        level: 5,
      }),
    ),
    ["ref-classId"],
  );
  assert.deepEqual(
    rules(
      E({ id: "abilitySchool:x", kind: "abilitySchool", classId: "rule:a" }),
    ),
    ["ref-classId"],
  );
  assert.deepEqual(
    rules(
      E({
        id: "pathOption:x",
        kind: "pathOption",
        parentId: "pathLevel:mag:ogien:1",
        level: 1,
      }),
    ),
    ["ref-classPathId", "ref-align"],
  );
});

test("advanced-book classId fallback stays allowed only for talent trees", () => {
  const tier = E({
    id: "talentTier:rycerz_smierci:5",
    kind: "talentTier",
    classId: "class:rycerz_smierci",
    level: 5,
  });
  assert.deepEqual(rules(tier), []);
  assert.deepEqual(
    rules(
      E({
        id: "talent:rycerz_smierci:5:a",
        kind: "talent",
        classId: "class:rycerz_smierci",
        level: 5,
        parentId: tier.id,
      }),
    ).filter((r) => r !== "ref-parent"),
    [],
  );
  assert.deepEqual(
    rules(
      E({
        id: "abilitySchool:x",
        kind: "abilitySchool",
        classId: "class:rycerz_smierci",
      }),
    ),
    ["ref-classId"],
  );
});

test("child/parent alignment of level and class", () => {
  assert.deepEqual(
    rules(
      E({
        id: "talent:mag:5:a",
        kind: "talent",
        classId: "class:mag",
        level: 10,
        parentId: "talentTier:mag:5",
      }),
    ),
    ["ref-align"],
  );
  assert.deepEqual(
    rules(
      E({
        id: "pathOption:mag:ogien:1:a",
        kind: "pathOption",
        classPathId: "classPath:mag:ogien",
        level: 2,
        parentId: "pathLevel:mag:ogien:1",
      }),
    ),
    ["ref-align"],
  );
});

test("shapes per kind", () => {
  assert.deepEqual(
    rules(E({ id: "ability:a", kind: "ability", circle: null })),
    ["shape-circle"],
  );
  assert.deepEqual(
    rules(E({ id: "ability:a", kind: "ability", activation: "(aktywna)" })),
    ["shape-activation"],
  );
  assert.deepEqual(
    rules(
      E({
        id: "ability:a",
        kind: "ability",
        activation: "aktywna/pasywna",
        puCost: 0.5,
      }),
    ),
    [],
  );
  assert.deepEqual(
    rules(E({ id: "ability:a", kind: "ability", puCost: "2" })),
    ["shape-puCost"],
  );
  assert.deepEqual(
    rules(E({ id: "ability:a", kind: "ability", fields: { Typ: 3 } })),
    ["shape-fields"],
  );
  assert.deepEqual(
    rules(
      E({
        id: "skill:a",
        kind: "skill",
        category: "basic",
        characteristics: [],
      }),
    ),
    ["shape-characteristics"],
  );
  assert.deepEqual(
    rules(
      E({
        id: "creature:a",
        kind: "creature",
        actions: [{ name: "A", text: "t", activation: null }],
      }),
    ),
    ["shape-actions"],
  );
  assert.deepEqual(
    rules(E({ id: "rule:b", kind: "rule", quest: { task: "t" } })),
    ["shape-quest"],
  );
});

test("alignment flags text that is not on the claimed page", () => {
  const pages = [
    "alpha beta gamma delta epsilon zeta theta iota kappa",
    "inne słowa tutaj",
  ];
  const text = "alpha beta gamma delta epsilon zeta theta iota";
  assert.equal(
    alignment(E({ id: "rule:x", kind: "rule", text, page: 1 }), pages)?.ratio,
    1,
  );
  assert.equal(
    alignment(E({ id: "rule:x", kind: "rule", text, page: 2 }), pages)?.ratio,
    0,
  );
  assert.equal(
    alignment(
      E({ id: "rule:x", kind: "rule", text: "za krótki", page: 2 }),
      pages,
    ),
    null,
  );
});

test("real handbook data has no validation errors", () => {
  const r = spawnSync(
    process.execPath,
    [path.join(import.meta.dirname, "validate.ts")],
    { encoding: "utf8" },
  );
  assert.equal(
    r.status,
    0,
    r.stderr
      .split("\n")
      .filter((l) => l.startsWith("error"))
      .slice(0, 20)
      .join("\n"),
  );
});
