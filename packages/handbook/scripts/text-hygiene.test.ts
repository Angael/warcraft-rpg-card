/**
 * Data hygiene checks for packages/handbook/content (see FORMAT.md).
 * Why: costs, requirements, quests and stat lines must live in typed fields
 * (puCost, requirements, quest, fields, stats) so app code can use them, and
 * `text` must stay clean prose the wiki renderer can format.
 * Source-confirmed exceptions belong in EXCEPTIONS with a reason for each rule.
 * Run with pnpm --filter @wrpg/handbook test.
 */
import assert from "node:assert/strict";
import { test } from "node:test";
import { stripLinks } from "../src/links.ts";
import type { HandbookEntry } from "../src/types.ts";

import { loadContent } from "./load-content.ts";

const content = loadContent();
/** Optional filter for reviewers working on a few PDF ranges. */
const onlyChunks = new Set(
  (process.env.HYGIENE_CHUNKS ?? "").split(",").filter(Boolean),
);
const ranges = Object.entries(content.meta?.chunks ?? {})
  .filter(([id]) => onlyChunks.has(id))
  .map(([, range]) => range);
const entries = content.entries.filter(
  (entry) =>
    !onlyChunks.size ||
    ranges.some(
      ({ pageStart, pageEnd }) =>
        entry.page >= pageStart && entry.page <= pageEnd,
    ),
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
  | "bracketed-name-letter"
  | "footnote-marker"
  | "name-whitespace"
  | "unbalanced-name"
  | "hard-wrap"
  | "punctuation-gap"
  | "page-footer"
  | "duplicated-field"
  | "merged-recipe-fields"
  | "glued-fields"
  | "inline-race-ability"
  | "empty-race"
  | "stat-block-leak"
  | "creature-stats-in-text"
  | "incomplete-core-stats"
  | "truncated-range"
  | "detached-list-markers";

const EXCEPTIONS: Partial<Record<string, Partial<Record<Rule, string>>>> = {
  "recipe:suplement_magicznych_wynalazkow:arkano_amplifikator_m4n4": {
    "merged-recipe-fields":
      "PDF p. 547 lists stats for a separate opposing check inside the active effect.",
  },
  "recipe:suplement_szalonego_naukowca_ciag_dalszy:mutagen_zombestia": {
    "glued-fields":
      "The effect states its own chance and cast time in parentheses.",
  },
};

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
const CORE_STATS = [
  "WS",
  "BS",
  "STR",
  "AGY",
  "STA",
  "PER",
  "INT",
  "SPT",
  "CHA",
];
/** A stat-table cell on its own line: a characteristic name or a bare value ("34", "X+5", "-"). */
const STAT_CELL_LINE = new RegExp(`^(?:${CORE_STATS.join("|")}|[\\dX+\\-–]+)$`);
/** Stat-block lines that belong in a creature's `stats`/`actions`, not its `text`. */
const CREATURE_STAT_LINE =
  /(?:^|\n)(?:Życie|Pancerz|Zasięg ruchu|Akcj[ae] reakcji|Atak podstawowy|Szansa na trafienie[^:\n]*|Standardowa cena):/iu;

/**
 * PDF stat tables (WS…CHA grids) extracted cell by cell leave runs of lines like
 * "PER\n25\nINT\n20". One lone characteristic name, or three bare values, is a leak.
 */
function hasStatBlockLeak(text: string): boolean {
  const cells = text
    .split("\n")
    .filter((line) => STAT_CELL_LINE.test(line.trim()));
  return (
    cells.some((line) => CORE_STATS.includes(line.trim())) || cells.length >= 3
  );
}

const ABBR = /^(?:STR|AGY|INT|SPT|STA|PER|CHA|WS|UM|PU|[IVXL]+)$/;
const RECIPE_FIELD_LABEL =
  /\b(?:Aktywacja|Czas budowy|Czas przygotowania|Czas rzucania|Efekty?(?: \((?:pasywny|aktywny)\))?|Klasa|Koszt|Obrażenia(?: przy strzale)?|Rzut|Składniki|Szansa|Typ|Użycie i (?:rzut|wystrzał)|Waga|Zasięg(?: ruchu| ruchów)?)\s*:/u;
const PROSE_KINDS = new Set(["ability", "talent", "pathOption", "recipe"]);
const FLATTENED_SCHOOL_STATS =
  /(?:^|\s)Typ: [^\n]+? (?:Koszt|Czas rzucania|Obrażenia|Zasięg|Szansa): /u;
const SCHOOL_STAT_BULLET = new RegExp(`(?:^|\n)- (?:${STAT_LABELS}): `, "u");
const escapePattern = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function hasHardWrap(text: string): boolean {
  return text
    .split(/\n{2,}/)
    .some((paragraph) =>
      paragraph
        .split("\n")
        .some(
          (line, i, lines) =>
            i > 0 &&
            !lines[i - 1]?.startsWith("### ") &&
            !/^(?:- |\d+\. )/.test(line),
        ),
    );
}

function hasDuplicatedField(
  text: string,
  fields: Record<string, string>,
): boolean {
  const normalized = text.replace(/\s+/g, " ");
  return Object.entries(fields).some(([label, value]) => {
    if (!value.trim()) return false;
    const copy = `${label}: ${value.trim()}`.replace(/\s+/g, " ");
    return (
      normalized.includes(copy) &&
      new RegExp(
        `(?<![\\p{L}\\p{N}„])${escapePattern(copy)}(?![\\p{L}\\p{N}])`,
        "u",
      ).test(normalized)
    );
  });
}

/** "pewne Życie: forma bazowa" next to a Życie field: the following stat rows stuck to this value. */
function hasGluedField(fields: Record<string, string>): boolean {
  return Object.entries(fields).some(([key, value]) =>
    Object.entries(fields).some(
      ([other, otherValue]) =>
        other !== key &&
        stripLinks(value)
          .toLowerCase()
          .includes(
            ` ${other}: ${stripLinks(otherValue).replace(/\.$/, "")}`.toLowerCase(),
          ),
    ),
  );
}

function violations(e: HandbookEntry): Rule[] {
  const out: Rule[] = [];
  const text = e.text ?? "";
  const actions = e.kind === "creature" ? (e.actions ?? []) : [];
  const fields = "fields" in e ? e.fields : undefined;
  const texts = [text, ...actions.map((a) => a.text)];
  for (const [rule, re] of TEXT_RULES)
    if (texts.some((t) => re.test(t))) out.push(rule);
  if (
    e.kind === "ability" &&
    e.parentId?.startsWith("abilitySchool:") &&
    !out.includes("inline-stats") &&
    (FLATTENED_SCHOOL_STATS.test(text) || SCHOOL_STAT_BULLET.test(text))
  )
    out.push("inline-stats");
  const fieldMaps = [
    fields,
    e.kind === "creature" ? e.stats : undefined,
    ...actions.map((a) => a.fields),
  ];
  const fieldValues = fieldMaps.flatMap((map) => Object.values(map ?? {}));
  if (/\p{L}\[\p{Ll}\]/u.test(e.name)) out.push("bracketed-name-letter");
  // PDF footnotes come in pairs: a "(3)" marker on a table title or row name and a
  // "3) …" note under the table. Either half left in the data is an artifact: the
  // note is plain table prose, and a row-scoped note belongs on that row's item.
  if (
    /\s\(\d+\)$/.test(e.name) ||
    (e.kind === "item" && /\s\(\d+\)$/.test(fields?.Nazwa ?? "")) ||
    (e.kind === "table" && /(?:^|\n)\d+\)\s*\p{Lu}/u.test(text))
  )
    out.push("footnote-marker");
  // Leading/trailing/double spaces usually mean extraction dropped a word.
  if (/^\s|\s$|\s{2}/.test(e.name)) out.push("name-whitespace");
  {
    const n = (re: RegExp) => (e.name.match(re) ?? []).length;
    if (
      n(/[„“]/g) !== n(/”/g) ||
      n(/\[/g) !== n(/\]/g) ||
      n(/\(/g) !== n(/\)/g)
    )
      out.push("unbalanced-name");
  }
  if (PROSE_KINDS.has(e.kind) && hasHardWrap(text)) out.push("hard-wrap");
  if ([...texts, ...fieldValues].some((t) => /\s+[)\]]/.test(t)))
    out.push("punctuation-gap");
  if ([...texts, ...fieldValues].some((t) => /\bStrona\s*\|\s*\d+/i.test(t)))
    out.push("page-footer");
  if (
    (fields && hasDuplicatedField(text, fields)) ||
    actions.some((a) => a.fields && hasDuplicatedField(a.text, a.fields))
  )
    out.push("duplicated-field");
  if (
    e.kind === "recipe" &&
    Object.values(fields ?? {}).some((value) => RECIPE_FIELD_LABEL.test(value))
  )
    out.push("merged-recipe-fields");
  if (fields && hasGluedField(fields)) out.push("glued-fields");
  for (const f of fieldMaps) {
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
  // Any shouted word, not only fully shouted names: "Cechy — OFENSYWNY", "ROZDZIAŁ II: Żywiołaki".
  if (words.some((w) => w.length >= 4 && w === w.toUpperCase()))
    out.push("all-caps-name");
  if (e.kind === "race" || e.kind === "origin") {
    if (/Zdolności rasowe|(?:^|\n)- „[^”]+”(?: \([a-z]+\))? –/.test(text))
      out.push("inline-race-ability");
  }
  if (e.kind === "race" && !text.trim()) out.push("empty-race");
  if (texts.some(hasStatBlockLeak)) out.push("stat-block-leak");
  // "…efektów: 1.\n\n2. 3. 4. 5.\n\nOpis…": list numbers extracted apart from their items.
  if (texts.some((t) => /(?:^|\n)(?:\d+\.[ \t]*){2,}(?:\n|$)/.test(t)))
    out.push("detached-list-markers");
  if (e.kind === "creature") {
    if (CREATURE_STAT_LINE.test(text)) out.push("creature-stats-in-text");
    const core = CORE_STATS.filter((k) => e.stats?.[k] !== undefined);
    if (core.length && core.length < CORE_STATS.length)
      out.push("incomplete-core-stats");
  }
  // "Zasięg ruchu: 4/-/" lost its final "-" in extraction.
  if (fieldValues.some((v) => /\/\s*$/.test(v))) out.push("truncated-range");
  return out;
}

test("entry text and fields follow FORMAT.md", () => {
  const problems: string[] = [];
  const usedExceptions = new Set<string>();
  for (const e of entries) {
    const allowed = EXCEPTIONS[e.id];
    for (const rule of violations(e)) {
      if (allowed?.[rule]?.trim()) {
        usedExceptions.add(`${e.id} ${rule}`);
        continue;
      }
      problems.push(`${rule.padEnd(22)} ${e.id} (p. ${e.page})`);
    }
  }
  const ids = new Set(entries.map((e) => e.id));
  const stale = Object.entries(EXCEPTIONS)
    .filter(([id]) => !onlyChunks.size || ids.has(id))
    .flatMap(([id, rules]) =>
      Object.keys(rules ?? {}).map((rule) => `${id} ${rule}`),
    )
    .filter((key) => !usedExceptions.has(key));
  assert.deepEqual(stale, [], "EXCEPTIONS entries that no longer match");
  assert.equal(
    problems.length,
    0,
    `${problems.length} problems:\n${problems.slice(0, 200).join("\n")}`,
  );
});

test("shouted words in names are reported, abbreviations are not", () => {
  const named = (name: string) =>
    violations({
      id: "table:x",
      kind: "table",
      name,
      page: 1,
      text: "",
      columns: ["a", "b"],
      rows: [],
    } as HandbookEntry);
  assert.ok(named("Cechy — OFENSYWNY").includes("all-caps-name"));
  assert.ok(named("ROZDZIAŁ II: Żywiołaki").includes("all-caps-name"));
  assert.ok(!named("Bonus do STR i AGY").includes("all-caps-name"));
  assert.ok(named("Tarcze (3)").includes("footnote-marker"));
  assert.ok(
    violations({
      id: "table:x",
      kind: "table",
      name: "Tarcze",
      page: 1,
      text: "3) Korzystanie z Tarczy możliwe jest tylko…",
      columns: ["a"],
      rows: [],
    } as HandbookEntry).includes("footnote-marker"),
  );
  assert.ok(!named("Kręgi (I–III)").includes("footnote-marker"));
  assert.ok(named(" w cieniach").includes("name-whitespace"));
  assert.ok(named("Długim marszem  jest").includes("name-whitespace"));
  assert.ok(
    named("Upór [Specjalizacja: Protekcja”]").includes("unbalanced-name"),
  );
  assert.ok(
    !named("Upór [„Specjalizacja: Protekcja”]").includes("unbalanced-name"),
  );
});

test("stat table leftovers and creature stat blocks in text are reported", () => {
  const creature = (text: string, stats: Record<string, string> = {}) =>
    violations({
      id: "creature:x",
      kind: "creature",
      name: "X",
      page: 1,
      text,
      stats,
    } as HandbookEntry);
  assert.ok(creature("34\nPER\n25\nINT\n20").includes("stat-block-leak"));
  assert.ok(creature("WS\nBS\nSTR\nAGY").includes("stat-block-leak"));
  assert.ok(creature("Opis.\nX+5\nX+5\nX+5").includes("stat-block-leak"));
  assert.ok(
    !creature("- Cecha za 1d4 obrażeń.\n- Ma +10 do INT.").includes(
      "stat-block-leak",
    ),
  );
  assert.ok(
    creature("Wybierz: 1.\n\n2. 3. 4.\n\nOpis.").includes(
      "detached-list-markers",
    ),
  );
  assert.ok(
    !creature("Wybierz:\n1. Pierwsza.\n2. Druga.").includes(
      "detached-list-markers",
    ),
  );
  assert.ok(
    creature("Życie: 8\nAtak podstawowy: 1d4").includes(
      "creature-stats-in-text",
    ),
  );
  assert.ok(
    creature("", { WS: "22", STR: "20" }).includes("incomplete-core-stats"),
  );
  assert.ok(
    creature("", { "Zasięg ruchu": "4/-/" }).includes("truncated-range"),
  );
  assert.ok(
    !creature("", { "Zasięg ruchu": "4/-/-" }).includes("truncated-range"),
  );
});

test("requirements have no duplicate lines", () => {
  const dupes = entries
    .filter(
      (e) =>
        e.requirements &&
        new Set(e.requirements).size !== e.requirements.length,
    )
    .map((e) => e.id);
  assert.deepEqual(dupes, [], `duplicate requirements in: ${dupes.join(", ")}`);
});

test("hard wraps are distinguished from headings, paragraphs and lists", () => {
  assert.equal(hasHardWrap("Uszkodzonej\nmaszynerii."), true);
  assert.equal(
    hasHardWrap("Efekt:\n- Pierwsza opcja.\nKontynuacja opcji."),
    true,
  );
  assert.equal(
    hasHardWrap("### Efekt\nOpis.\n\n- Opcja A.\n- Opcja B."),
    false,
  );
  assert.equal(hasHardWrap("Wybierz:\n1. Pierwsza.\n2. Druga."), false);
});

test("duplicated fields are distinguished from prose and quoted labels", () => {
  const fields = { Waga: "0,25 j.", Zasięg: "10" };
  assert.equal(
    hasDuplicatedField("Waga: 0,25 j. Użycie: 0,5 tury", fields),
    true,
  );
  assert.equal(hasDuplicatedField("Waga:\n0,25 j.", fields), true);
  assert.equal(
    hasDuplicatedField("„Waga: 0,25 j.” to przykład zapisu.", fields),
    false,
  );
  assert.equal(
    hasDuplicatedField("Koszt zależy od wagi. Zasięg: 100", fields),
    false,
  );
});

test("a stat row glued to another field is reported", () => {
  assert.equal(
    hasGluedField({
      Szansa: "pewne Życie: forma bazowa",
      Życie: "forma bazowa",
    }),
    true,
  );
  assert.equal(
    hasGluedField({ Szansa: "pewne", Życie: "forma bazowa" }),
    false,
  );
});

test("reports extraction artifacts in entry names, bodies and fields", () => {
  const entry: HandbookEntry = {
    id: "recipe:example",
    kind: "recipe",
    category: "technologia",
    name: "Urządzeni[e]",
    page: 461,
    text: "Waga: 0,25 j. Użycie i wystrzał: 0,5 tury\nOpis (przykład ).",
    fields: { Waga: "0,25 j. Użycie i wystrzał: 0,5 tury" },
  };
  assert.deepEqual(
    new Set(violations(entry)),
    new Set([
      "bracketed-name-letter",
      "hard-wrap",
      "punctuation-gap",
      "duplicated-field",
      "merged-recipe-fields",
    ]),
  );
});
