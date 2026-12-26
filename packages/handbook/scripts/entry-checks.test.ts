/**
 * Fixture tests for ./entry-checks.ts plus a real-data regression run of validate.ts.
 * Why: the validator once passed while shipping dangling ids and misplaced text; these pin each rule
 * so a loosened check fails here. Run with pnpm --filter @wrpg/handbook test.
 */
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { test } from "node:test";
import type { HandbookEntry } from "../src/types.ts";
import {
  alignment,
  endsInsideBracket,
  entryIssues,
  misleadingLinks,
  numberTokens,
  siblingDuplicates,
  splitSentenceNames,
} from "./entry-checks.ts";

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

test("structure: stat-block fragments and continuation halves", () => {
  const creature = E({ id: "creature:a", kind: "creature" });
  const statRow = E({
    id: "table:cechy_a",
    kind: "table",
    parentId: "creature:a",
    columns: ["WS", "BS", "STR", "AGY", "STA", "PER", "INT", "SPT", "CHA"],
    rows: [["20 + 1/3 CHA", "1", "2", "3", "4", "5", "6", "7", "8"]],
  });
  assert.deepEqual(
    entryIssues(statRow, idx([creature, statRow])).map((m) =>
      m.slice(0, m.indexOf(":")),
    ),
    ["struct-statblock-table"],
  );
  assert.deepEqual(
    rules(
      E({
        id: "table:x",
        kind: "table",
        name: "Tabela ulepszeń – ciąg dalszy",
        columns: ["L.p.", "Ulepszenie"],
        rows: [["10", "a"]],
      }),
    ),
    ["struct-continuation"],
  );
  assert.deepEqual(
    rules(
      E({
        id: "table:y",
        kind: "table",
        name: "Bronie",
        columns: ["Nazwa", "Obrażenia"],
        rows: [["Miecz", "1d8"]],
      }),
    ),
    [],
  );
});

test("structure: names that are activation markers, sentence starts or descriptions", () => {
  const creature = (name: string, text: string, activation?: string) =>
    rules(
      E({
        id: "creature:b",
        kind: "creature",
        actions: [{ name, text, ...(activation ? { activation } : {}) }],
      }),
    );
  assert.deepEqual(creature("Masywny (pasywna)", "opis."), [
    "struct-activation-in-name",
  ]);
  assert.deepEqual(creature("Masywny", "opis.", "pasywna"), []);
  assert.deepEqual(
    creature("Grell utrzymuje się", "Grell utrzymuje się 2 tury."),
    ["struct-truncated-name"],
  );
  assert.deepEqual(creature("Cecha", "Grell utrzymuje się 2 tury."), []);
  // A one-word name the text opens with is a real name ("Pirowybuch to najpotężniejszy…").
  assert.deepEqual(
    rules(
      E({
        id: "ability:p",
        kind: "ability",
        name: "Pirowybuch",
        text: "Pirowybuch to najpotężniejszy pocisk.",
      }),
    ),
    [],
  );
  assert.deepEqual(
    rules(
      E({
        id: "pathOption:z",
        kind: "pathOption",
        name: "Nova Pustki i Zepsucia –wywołujesz wybuch",
        text: "x",
      }),
    ).filter((r) => r.startsWith("struct")),
    ["struct-name-description"],
  );
});

test("structure: sentence split between name and text at a line break", () => {
  const pages = [
    "Otrzymujesz zdolność „Trucizny na Bronie” z\nksięgi Zabójstwa Łotra. Cwany Osobnik – jeśli twoja reputacja",
  ];
  const opt = (name: string, text: string) =>
    splitSentenceNames(
      E({ id: "pathOption:t", kind: "pathOption", name, text }),
      pages,
    );
  assert.equal(
    opt(
      "Otrzymujesz zdolność „Trucizny na Bronie” z",
      "księgi Zabójstwa Łotra.",
    ).length,
    1,
  );
  assert.deepEqual(opt("Cwany Osobnik", "jeśli twoja reputacja"), []);
});

test("structure: same-named siblings under one parent", () => {
  const tier = (id: string, parentId: string) =>
    E({ id, kind: "talentTier", name: "Poziom 5", parentId });
  assert.equal(
    siblingDuplicates([
      tier("talentTier:paladyn:5", "class:paladyn"),
      tier("talentTier:paladyn:5_2", "class:paladyn"),
    ]).length,
    1,
  );
  assert.deepEqual(
    siblingDuplicates([
      tier("talentTier:paladyn:5", "class:paladyn"),
      tier("talentTier:paladyn:5_2", "classPath:paladyn:tarczownik"),
    ]),
    [],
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

test("endsInsideBracket flags notes cut mid-bracket, ignoring [[links]]", () => {
  assert.ok(
    endsInsideBracket(
      "KRĄG III [dostęp do zdolności z tej księgi nie wymaga wyboru talentu, a zamiast tego są one",
    ),
  );
  assert.ok(
    !endsInsideBracket(
      "zadaje 1d4 [Ogień] obrażeń [[prawdziwych|keyword:prawdziwe]]",
    ),
  );
});

test("numberTokens keeps short numbers word coverage drops", () => {
  assert.deepEqual(numberTokens("1x Magiczny Pył, 0,5 tury Strona | 550"), [
    "1",
    "0.5",
  ]);
});

test("misleadingLinks flags known plain-word links", () => {
  assert.equal(
    misleadingLinks(
      E({
        id: "table:x",
        kind: "table",
        text: "sztuka [[prawdziwych|keyword:prawdziwe]] ekspertów",
      }),
    ).length,
    1,
  );
  assert.equal(
    misleadingLinks(
      E({
        id: "table:x",
        kind: "table",
        text: "1d4 [[prawdziwych|keyword:prawdziwe]] obrażeń",
      }),
    ).length,
    0,
  );
});

/** Runs the validator against temporary domain files and source pages. */
function runFixture(
  source: string | null,
  files: Record<string, unknown> = {},
) {
  const dir = mkdtempSync(path.join(tmpdir(), "handbook-validate-"));
  const content = path.join(dir, "content");
  try {
    mkdirSync(content);
    const list = Object.entries(files).map(([file, data]) => ({
      path: file,
      data,
    }));
    writeFileSync(
      path.join(content, "index.ts"),
      `export const CONTENT_FILES = ${JSON.stringify(list)};\n`,
    );
    const src = path.join(dir, "source.txt");
    if (source !== null) writeFileSync(src, source);
    return spawnSync(
      process.execPath,
      [path.join(import.meta.dirname, "validate.ts")],
      {
        encoding: "utf8",
        env: {
          ...process.env,
          HANDBOOK_SOURCE: src,
          HANDBOOK_CONTENT: content,
        },
      },
    );
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

const fixtureContent = (entries: object[], leftovers?: object[]) => ({
  "rules.ts": {
    entries: entries.filter(
      (entry) => !("kind" in entry && entry.kind === "table"),
    ),
  },
  "tables.ts": {
    entries: entries.filter(
      (entry) => "kind" in entry && entry.kind === "table",
    ),
  },
  "meta.ts": { chunks: { c01: { pageStart: 2, pageEnd: 2, leftovers } } },
});
const PAGE2 =
  "pierwsza strona\fTabela kosztów przemiany wygląd przedmiotu koloru zmiana kształtu ostrza poświaty 3x Magiczny Pył";
const fullEntry = {
  id: "rule:przemiana",
  kind: "rule",
  name: "Tabela kosztów",
  page: 2,
  text: "przemiany wygląd przedmiotu koloru zmiana kształtu ostrza poświaty 3x Magiczny Pył",
};

test("validator fails clearly on a missing or empty source", () => {
  const missing = runFixture(null, fixtureContent([fullEntry]));
  assert.equal(missing.status, 1);
  assert.match(missing.stderr, /source handbook text not found/);
  const empty = runFixture("", fixtureContent([fullEntry]));
  assert.equal(empty.status, 1);
  assert.match(empty.stderr, /source handbook text is empty/);
});

test("validator passes a faithful fixture", () => {
  const r = runFixture(PAGE2, fixtureContent([fullEntry]));
  assert.equal(r.status, 0, r.stderr);
  assert.doesNotMatch(r.stderr, /warn/);
});

test("leftovers do not count toward page coverage", () => {
  const r = runFixture(
    PAGE2,
    fixtureContent(
      [{ ...fullEntry, text: "przemiany" }],
      [{ page: 2, text: fullEntry.text, reason: "test" }],
    ),
  );
  assert.equal(r.status, 1);
  assert.match(r.stderr, /page 2 coverage/);
  assert.match(r.stderr, /unpublished leftover on page 2/);
});

test("validator warns when a number (table cell) is lost", () => {
  const r = runFixture(
    PAGE2,
    fixtureContent([{ ...fullEntry, text: fullEntry.text.replace("3x ", "") }]),
  );
  assert.match(r.stderr, /page 2 numbers missing from published content: 3/);
});

test("validator warns on truncated circle notes", () => {
  const r = runFixture(PAGE2, {
    ...fixtureContent([fullEntry]),
    "schools/x.ts": {
      abilities: [],
      school: {
        id: "abilitySchool:x",
        kind: "abilitySchool",
        name: "Tabela",
        page: 2,
        text: "",
        circleNotes: { "3": "[przemiany wygląd przedmiotu" },
        refs: ["rule:przemiana"],
      },
    },
  });
  assert.match(r.stderr, /circleNotes\.3 ends inside an unclosed/);
});

test("summons name words of the text, real creatures and a readable count", () => {
  const sapling = E({ id: "creature:sadzonka", kind: "creature" });
  const issues = (summon: Record<string, unknown>) =>
    entryIssues(
      E({
        id: "rule:x",
        kind: "ability",
        text: "Przywołujesz [[3 Sadzonki|rule:a]].",
        summons: [
          { text: "3 Sadzonki", creatures: ["creature:sadzonka"], ...summon },
        ],
      }),
      idx([sapling]),
    )
      .filter((issue) => issue.startsWith("summons"))
      .map((issue) => issue.slice(0, issue.indexOf(":")));
  assert.deepEqual(issues({ count: "1d4" }), []);
  assert.deepEqual(issues({ text: "4 Sadzonki" }), ["summons-text"]);
  assert.deepEqual(issues({ creatures: ["rule:a"] }), ["summons-creatures"]);
  assert.deepEqual(issues({ count: "kilka" }), ["summons-count"]);
});
