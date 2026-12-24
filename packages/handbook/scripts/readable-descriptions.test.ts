/**
 * Why: players read ability descriptions in the middle of a session, often on a phone. A long
 * description without line breaks is a wall of text: nobody finds the one rule they need in it.
 * PDF extraction glues paragraphs and lists together, so this test points at texts that need a
 * human to split them where the topic changes.
 *
 * When it fails, read the description as a player would and break it up in content/: a blank line
 * (`\n\n`) where a new thought starts (how it works / what it costs / an example), `\n- ` for a list
 * of options (see FORMAT.md, "text markup"). A few meaningful breaks are enough; do not put every
 * sentence on its own line to please the test. If the text really reads best in one piece, add it
 * to EXCLUSIONS with the reason.
 * Covers: every text of every handbook entry: descriptions, creature actions, fields, table cells.
 * Run with pnpm --filter @wrpg/handbook test.
 */
import assert from "node:assert/strict";
import { test } from "node:test";
import { stripLinks } from "../src/links.ts";
import { loadContent } from "./load-content.ts";

/** Visible characters without a line break; about 15 lines on a phone. */
const MAX_BLOCK_LENGTH = 600;

/** Entry id: why its long block is easier to read unbroken. */
const EXCLUSIONS: Record<string, string> = {
  "ability:ksiega_moczarow:forma_zaby":
    "„Połknięcie” is one item in a list; a break would tear it away from its bullet.",
  "ability:tkanie_mgiel:odrodzenie_smoka_przyczajone_szczescie":
    "„Rytuał Większego Oczyszczenia” is one of two list items; a break would look like a third use.",
  "ability:wielka_ksiega_grzybow:niedobre_grzyby":
    "„Muchomor śmierci” is one item of a numbered list; a break would tear it away from its number.",
  "abilitySchool:ksiega_paktow":
    "The price of a contract is one item in the list of contract rules.",
  "recipe:suplement_szalonego_naukowca_ciag_dalszy:operacja_hybrydyzacja":
    "„Typ przebiegły” is one of three list items to choose from.",
  "recipe:tarcza_pola":
    "„Pole Siłowe” is one of the list items that say what the device can do.",
};

const longestBlock = (text: string): string =>
  stripLinks(text)
    .split("\n")
    .reduce((a, b) => (b.length > a.length ? b : a), "");

const isWallOfText = (text: string) =>
  longestBlock(text).length > MAX_BLOCK_LENGTH;

const longTexts = new Map(
  loadContent().entries.map((entry) => {
    const texts = [entry.text ?? ""];
    if ("fields" in entry && entry.fields)
      texts.push(...Object.values(entry.fields));
    if (entry.kind === "creature")
      texts.push(...(entry.actions ?? []).map(({ text }) => text));
    if (entry.kind === "table") texts.push(...entry.rows.flat());
    return [entry.id, texts.filter(isWallOfText)] as const;
  }),
);

test("players can read handbook texts: long ones are split into paragraphs or lists", () => {
  const walls = [...longTexts]
    .filter(([id]) => !(id in EXCLUSIONS))
    .flatMap(([id, texts]) =>
      texts.map((text) => {
        const block = longestBlock(text);
        return `${id}: ${block.length} characters without a line break: "${block.slice(0, 60)}…"`;
      }),
    );
  assert.deepEqual(
    walls,
    [],
    `Walls of text are hard to read during play. Split them where the topic changes (\\n\\n or a "- " list), or add the id to EXCLUSIONS with a reason:\n${walls.join("\n")}`,
  );
});

test("readability exclusions are still needed", () => {
  const stale = Object.keys(EXCLUSIONS).filter(
    (id) => !longTexts.get(id)?.length,
  );
  assert.deepEqual(stale, [], "Remove these ids from EXCLUSIONS");
});

test("a minus never turns into a list bullet", () => {
  const broken = loadContent()
    .entries.filter((entry) => /[\p{L}\d]\n- -\d/u.test(entry.text ?? ""))
    .map((entry) => entry.id);
  assert.deepEqual(
    broken,
    [],
    "The PDF wrapped a line before a negative number; join it to its sentence",
  );
});
