/**
 * Data hygiene checks for packages/handbook/data (see FORMAT.md).
 * Why: costs, requirements, quests and stat lines must live in typed fields
 * (puCost, requirements, quest, fields, stats) so app code can use them, and
 * `text` must stay clean prose the wiki renderer can format.
 * Legit occurrences (e.g. a rule that quotes "Wymagania:" as an example)
 * go to EXCEPTIONS with a reason. Run: node --test packages/handbook/scripts/
 */
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import type { HandbookEntry } from "../src/types.ts";

const dataDir = path.resolve(import.meta.dirname, "../data");
/** Optional filter for agents working on a few chunks: HYGIENE_CHUNKS=c03-races-a,c04-races-b */
const onlyChunks = new Set(
  (process.env.HYGIENE_CHUNKS ?? "").split(",").filter(Boolean),
);
const entries: HandbookEntry[] = readdirSync(dataDir)
  .filter((f) => f.endsWith(".json"))
  .filter((f) => !onlyChunks.size || onlyChunks.has(f.replace(/\.json$/, "")))
  .sort()
  .flatMap(
    (f) => JSON.parse(readFileSync(path.join(dataDir, f), "utf8")).entries,
  );

type Rule =
  | "inline-pu"
  | "inline-requirements"
  | "inline-quest"
  | "inline-stats"
  | "empty-heading"
  | "private-use-char"
  | "unbalanced-field"
  | "all-caps-name"
  | "inline-race-ability"
  | "empty-race";

/** id -> rules that are allowed for that entry, with the reason. */
const EXCEPTIONS: Record<string, { rules: Rule[]; reason: string }> = {};

const STAT_LABELS =
  "Typ|Koszt|Czas rzucania|Zasięg|Szansa|Czas trwania|Odnowienie|Obrażenia|Wartość leczenia|Czas wykonania";
const TEXT_RULES: [Rule, RegExp][] = [
  ["inline-pu", /[[(]\s*\d+(?:[.,]\d+)?\s*PU\b|Brak kosztu PU/i],
  ["inline-requirements", /Wymagani[ae]\s*:/],
  ["inline-quest", /Zadanie\s*\(!\)|Nagroda\s*\(\?\)/],
  [
    "inline-stats",
    new RegExp(`(?:^|\\n|\\[|;\\s*)(?:${STAT_LABELS})\\s*:`, "i"),
  ],
  ["empty-heading", /(?:^|\n)###[^\n]*\s*$/],
  ["private-use-char", /[\uE000-\uF8FF]/],
];
const ABBR = /^(?:STR|AGY|INT|SPT|STA|PER|CHA|WS|UM|PU|[IVXL]+)$/;

function violations(e: HandbookEntry): Rule[] {
  const out: Rule[] = [];
  const text = e.text ?? "";
  const any = e as unknown as Record<string, unknown>;
  const texts = [
    text,
    ...((any.actions as { text: string }[]) ?? []).map((a) => a.text),
  ];
  for (const [rule, re] of TEXT_RULES)
    if (texts.some((t) => re.test(t))) out.push(rule);
  const fieldMaps = [
    any.fields,
    any.stats,
    ...((any.actions as { fields?: unknown }[]) ?? []).map((a) => a.fields),
  ];
  for (const f of fieldMaps as (Record<string, string> | undefined)[]) {
    if (!f) continue;
    for (const [k, v] of Object.entries(f)) {
      const s = `${k} ${v}`;
      const count = (c: string) => s.split(c).length - 1;
      if (count("[") !== count("]") || count("(") !== count(")")) {
        out.push("unbalanced-field");
        break;
      }
    }
  }
  const words = (e.name.match(/[\p{L}]+/gu) ?? []).filter((w) => !ABBR.test(w));
  if (
    words.some((w) => w.length >= 4) &&
    words.every((w) => w === w.toUpperCase())
  )
    out.push("all-caps-name");
  if (e.kind === "race" || e.kind === "origin") {
    if (/Zdolności rasowe|(?:^|\n)- „[^”]+”(?: \([a-z]+\))? –/.test(text))
      out.push("inline-race-ability");
  }
  if (e.kind === "race" && !text.trim()) out.push("empty-race");
  return out;
}

test("entry text and fields follow FORMAT.md", () => {
  const problems: string[] = [];
  const usedExceptions = new Set<string>();
  for (const e of entries) {
    const allowed = EXCEPTIONS[e.id];
    for (const rule of violations(e)) {
      if (allowed?.rules.includes(rule)) {
        usedExceptions.add(e.id);
        continue;
      }
      problems.push(`${rule.padEnd(20)} ${e.id}`);
    }
  }
  const ids = new Set(entries.map((e) => e.id));
  const stale = Object.keys(EXCEPTIONS).filter(
    (id) => ids.has(id) && !usedExceptions.has(id),
  );
  assert.deepEqual(stale, [], "EXCEPTIONS entries that no longer match");
  assert.equal(
    problems.length,
    0,
    `${problems.length} problems:\n${problems.slice(0, 200).join("\n")}`,
  );
});
