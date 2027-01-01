/** Charges and things of the "use" button point at real entries, and their numbers are the printed ones. */
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  ABILITY_TEXT_INDEX,
  CHARGE_IDS,
  CHARGE_RULES,
  HANDBOOK_ENTRIES,
  THING_RULES,
  isThing,
  isThingId,
  stripLinks,
} from "../src/index.ts";
import type { ThingId } from "../src/index.ts";

const ids = HANDBOOK_ENTRIES.map(({ id }) => id);
const known = new Set(ids);
const isKnown = (id: string) =>
  id.endsWith(":") ? ids.some((it) => it.startsWith(id)) : known.has(id);

test("every entry a charge names is in the handbook", () => {
  const wrong = CHARGE_IDS.flatMap((charge) => {
    const {
      from,
      gains = [],
      spentBy = [],
      cheapens = [],
    } = CHARGE_RULES[charge];
    return [
      ...from,
      ...spentBy,
      ...cheapens,
      ...gains.flatMap((gain) => [
        ...(gain.owner ? [gain.owner] : []),
        ...("of" in gain && gain.of ? gain.of : []),
      ]),
    ]
      .filter((id) => !isKnown(id))
      .map((id) => `${charge}: ${id}`);
  });
  assert.deepEqual(wrong, []);
});

/** Maximums the text gives another way than as this number, or does not give at all (charges.ts, header). */
const OWN_MAX = new Set([10, 30]);

test("a printed maximum is in the text it comes from", () => {
  const wrong = CHARGE_IDS.filter((charge) => {
    const { from, max } = CHARGE_RULES[charge];
    if (typeof max !== "number" || OWN_MAX.has(max)) return false;
    // Its sixth comes from another entry.
    if (charge === "sztuczki-kuglarza") return false;
    return !from.some((id) => {
      const entry = ABILITY_TEXT_INDEX.abilities[id];
      const text = stripLinks(
        [entry?.text, ...Object.values(entry?.fields ?? {})].join(" "),
      );
      return new RegExp(`(?<!\\d)${max}(?!\\d)`).test(text);
    });
  });
  assert.deepEqual(wrong, []);
});

test("a charge is known by the name it has, and by no other charge's first", () => {
  for (const id of CHARGE_IDS) {
    const { name, known: pattern } = CHARGE_RULES[id];
    if (pattern) assert.match(name, pattern);
  }
});

test("a thing is itself by its own name, and nothing it is not", () => {
  const all = Object.keys(THING_RULES).filter(isThingId);
  for (const id of all) assert.ok(isThing(id, THING_RULES[id].name), id);
  const cases: [ThingId, string, boolean][] = [
    ["trucizna", "Trucizna Martwicza", true],
    ["trucizna", "Sztylet - zatruty", false],
    ["pulapka", "Ognista pułapka", true],
    ["jadowita-pulapka", "Ognista pułapka", false],
    ["amunicja", "Strzały", true],
    ["amunicja", "Bełty do kuszy", true],
    ["amunicja", "Pocisk + Proch na 1 strzał", true],
    ["amunicja", "Wybuchowy pocisk", false],
    ["amunicja", "Strzała Uroków", false],
    ["amunicja", "Strzelba", false],
    ["krysztal-magiczny", "1x Kryształ Magiczny", true],
    ["krysztal-magiczny", "Kryształ Many", false],
    ["pyl-magiczny", "Pył magiczny", true],
    ["zelazo", "Żelazo", true],
    ["zelazo", "Dziki Żelazno-Kwiat", false],
  ];
  for (const [id, name, expected] of cases)
    assert.equal(isThing(id, name), expected, `${id}: ${name}`);
  for (const id of all) {
    const table = THING_RULES[id].kinds?.table;
    if (table) assert.ok(known.has(table));
  }
});
