/**
 * Report combat curation progress and list outstanding entries in the handbook
 * test suite. The coverage gate remains a TODO until the merge to main (#86).
 */
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  HANDBOOK_COMBAT,
  HANDBOOK_ENTRIES,
  isCombatEntry,
} from "../src/index.ts";

const entries = HANDBOOK_ENTRIES.filter(isCombatEntry);
const total = entries.length;
let classified = 0;
let handled = 0;

for (const { id, name } of entries) {
  const combat = HANDBOOK_COMBAT[id];
  if (!combat) {
    test.todo(`unclassified: ${id} ${name}`);
    continue;
  }
  classified++;
  if (combat.pending === undefined) handled++;
  for (const { need, note } of combat.pending ?? []) {
    test.todo(`pending ${need}: ${id} — ${note}`);
  }
}

const coverage = handled / total;
console.log(
  `combat coverage: handled ${handled} / total ${total} (${(coverage * 100).toFixed(1)}%), classified ${classified}`,
);

test(
  "handled combat coverage is at least 90%",
  { todo: "gate for merging to main (#86)" },
  () => {
    assert.ok(coverage >= 0.9);
  },
);
