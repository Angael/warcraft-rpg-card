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
 * Covers: every ability, talent and path option text the sheet shows.
 * Run with pnpm --filter @wrpg/handbook test.
 */
import assert from "node:assert/strict";
import { test } from "node:test";
import { ABILITY_TEXT_INDEX } from "../src/catalog.ts";
import { stripLinks } from "../src/links.ts";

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
};

const longestBlock = (text: string): string =>
  stripLinks(text)
    .split("\n")
    .reduce((a, b) => (b.length > a.length ? b : a), "");

const isWallOfText = (text: string) =>
  longestBlock(text).length > MAX_BLOCK_LENGTH;

const abilities = Object.entries(ABILITY_TEXT_INDEX.abilities);

test("players can read ability descriptions: long ones are split into paragraphs or lists", () => {
  const walls = abilities
    .filter(([id, { text }]) => !(id in EXCLUSIONS) && isWallOfText(text))
    .map(([id, { text }]) => {
      const block = longestBlock(text);
      return `${id}: ${block.length} characters without a line break: "${block.slice(0, 60)}…"`;
    });
  assert.deepEqual(
    walls,
    [],
    `Walls of text are hard to read during play. Split them where the topic changes (\\n\\n or a "- " list), or add the id to EXCLUSIONS with a reason:\n${walls.join("\n")}`,
  );
});

test("readability exclusions are still needed", () => {
  const stale = Object.keys(EXCLUSIONS).filter((id) => {
    const entry = ABILITY_TEXT_INDEX.abilities[id];
    return !entry || !isWallOfText(entry.text);
  });
  assert.deepEqual(stale, [], "Remove these ids from EXCLUSIONS");
});
