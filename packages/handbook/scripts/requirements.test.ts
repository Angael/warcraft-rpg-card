/**
 * Checks the supported purchase-note grammar against real handbook names and
 * keeps content coverage above the minimum used for purchase warnings.
 */
import assert from "node:assert/strict";
import { test } from "node:test";
import { type RequirementRule, parseRequirement } from "../src/requirements.ts";
import { loadContent } from "./load-content.ts";

const { entries } = loadContent();
const entriesById = new Map(entries.map((entry) => [entry.id, entry]));
const archimonde =
  "pathOption:czarnoksieznik:sluzebnik_legionu:16:potega_archimonda";

const cases: [string, RequirementRule[] | null, string?][] = [
  ["INT >= 20", [{ kind: "stat", stats: ["INT"], min: 20 }]],
  ["STR + STA >/= 65", [{ kind: "stat", stats: ["STR", "STA"], min: 65 }]],
  ["poziom 7", [{ kind: "level", min: 7 }]],
  ["poziom: 14", [{ kind: "level", min: 14 }]],
  [
    "zdolność „Agonia”",
    [{ kind: "owns", entryIds: ["ability:cierpienie:agonia"] }],
  ],
  [
    "„Magiczne strzały”",
    [{ kind: "owns", entryIds: ["item:magiczne_strzaly"] }],
  ],
  [
    "zdolność „Walka oburącz”; STR >= 35",
    [
      {
        kind: "owns",
        entryIds: ["ability:czarna_ksiega_smierci:walka_oburacz"],
      },
      { kind: "stat", stats: ["STR"], min: 35 },
    ],
    "ability:czarna_ksiega_smierci:wir_smierci",
  ],
  [
    "umiejętność podstawowa Mistycyzm (3), poziom 10",
    [
      { kind: "skill", skillId: "skill:mistycyzm", rank: 3 },
      { kind: "level", min: 10 },
    ],
  ],
  [
    "umiejętność podstawowa: „Sztuka Przetrwania (2)”",
    [{ kind: "skill", skillId: "skill:sztuka_przetrwania", rank: 2 }],
  ],
  [
    "5 PU wydane na zdolności z księgi Cienia",
    [{ kind: "puInSchool", schoolId: "abilitySchool:cien", amount: 5 }],
  ],
  [
    "dostęp do Księgi Technologii",
    [{ kind: "schoolAccess", schoolId: "abilitySchool:ksiega_technologii" }],
  ],
  [
    `podścieżka „[[Potęga Archimonda|${archimonde}]]”`,
    [{ kind: "owns", entryIds: [archimonde] }],
  ],
  [
    "nie można wykupić, jeśli wykupiono „Imp-onujące Impy”",
    [{ kind: "excludes", entryIds: ["ability:demonologia:imp_onujace_impy"] }],
  ],
  [
    "nie można wykupić, jeśli wykupiono „Astrologia” i „Zielone usta”",
    [
      {
        kind: "excludes",
        entryIds: [
          "ability:rownowaga:astrologia",
          "ability:odnowienie:zielone_usta",
        ],
      },
    ],
  ],
  ["wykupione przynajmniej 2 różne zwierzęce formy", null],
  [">45 SPT", null],
  ["INT >= 20; nieznana reguła", null],
  ["INT >= 20 lub STR >= 20", null],
  ["nie można wykupić, jeśli wykupiono „Agonia” lub „Zielone usta”", null],
  ["„Walka oburącz”", null],
  [
    "zdolność „KONTRATAK”",
    [{ kind: "owns", entryIds: ["ability:orez:kontratak"] }],
    "ability:furia:gniewne_uderzenia",
  ],
  [
    "zdolność „Zabójcza kombinacja”",
    [
      {
        kind: "owns",
        entryIds: ["ability:mistrzostwo_cieni:zabojcza_kombinacja"],
      },
    ],
    "ability:walka:zabojczy_wir",
  ],
  [
    'zdolność "[[inna nazwa|ability:cierpienie:agonia]]"',
    [{ kind: "owns", entryIds: ["ability:cierpienie:agonia"] }],
  ],
  [
    "umiejętność „[[skupienie|skill:koncentracja]] (2)”",
    [{ kind: "skill", skillId: "skill:koncentracja", rank: 2 }],
  ],
  [
    "zdolność „Błysk (aktywna)”",
    [{ kind: "owns", entryIds: ["ability:ksiega_mocy_tajemnych:blysk"] }],
  ],
];
for (const [text, rules, id] of cases)
  test(text, () =>
    assert.deepEqual(
      parseRequirement(text, {
        entry: id ? entriesById.get(id) : undefined,
        entriesById,
      }),
      rules,
    ));

test("at least 80% of handbook requirement strings parse", () => {
  const notes = entries.flatMap((entry) =>
    (entry.requirements ?? []).map((text) => ({ entry, text })),
  );
  const unparsed = notes.filter(
    ({ entry, text }) =>
      parseRequirement(text, { entry, entriesById }) === null,
  );
  const parsed = notes.length - unparsed.length;
  assert.ok(
    parsed / notes.length >= 0.8,
    `Parsed ${parsed}/${notes.length}:\n${unparsed
      .map(({ entry, text }) => `${entry.id}: ${text}`)
      .join("\n")}`,
  );
});
