/**
 * Why: every catalog ability's text must read cleanly on the sheet. Heuristic audit over the whole
 * registry: no raw "[…]" (only damage-type tags, which render as chips), no purchase requirements
 * in the rule text (they go in `requirements`), and no stats written inline in the prose
 * ("[Typ: …; Koszt: …]", "Szansa: UM+10" mid-sentence): stats are their own lines, so the card
 * shows them as parameters.
 * Fix a failure in the data (src/data/abilities/…), not by widening these rules.
 */
import { splitAbilityText } from "@/components/abilities/abilityText";
import { parseDamageTag } from "@/components/abilities/damageTags";
import { ABILITY_REGISTRY_BY_ID } from "@/lib/abilityCatalog";
import { describe, expect, it } from "vitest";

const abilities = Object.values(ABILITY_REGISTRY_BY_ID);

/**
 * Labels the card turns into parameters (abilityText.ts / abilitySpellStats.ts). A lower-case
 * "(typ: pocisk)" describing a sub-effect is prose; a capitalised label or two stats chained in
 * one sentence are the ability's own stats.
 */
const STAT_LABELS = [
  "Typ",
  "Czas rzucania",
  "Koszt",
  "Szansa",
  "Zasięg",
  "Odnowienie",
  "Obrażenia",
  "Leczenie",
  "Wartość",
];
const LABEL = STAT_LABELS.join("|");
/** "… zasięg. Koszt: 2 Energii": a capitalised stat label mid-line (not at the start of its own line). */
const INLINE_STAT = new RegExp(
  `[^\\n\\s][ \\t]*\\b(?:${LABEL})(?: \\([^()\\n]+\\))?:[ \\t]*\\S`,
  "u",
);
/** "czas rzucania: darmowe, koszt: 2 Energii": two stats chained in one clause (any case). */
const JOINED_STATS = new RegExp(
  `\\b(?:${LABEL}):[^\\n.();,]*[,;][ \\t]*(?:${LABEL}):`,
  "iu",
);
const REQUIREMENT_TEXT =
  /wymagani[ae]\s*:|nie można (?:go |jej |ich )?wykupić/iu;

const snippet = (text: string, at: number) =>
  text
    .slice(Math.max(0, at - 30), at + 60)
    .replace(/\n/g, "⏎")
    .trim();

const offenders = (
  check: (text: string) => number | undefined,
  pick: (ability: (typeof abilities)[number]) => string[] = (a) => [
    a.description,
  ],
) =>
  abilities.flatMap((ability) =>
    pick(ability).flatMap((text) => {
      const at = check(text);
      return at === undefined
        ? []
        : [`${ability.id} (${ability.name}): …${snippet(text, at)}…`];
    }),
  );

/** Position of the first bracket that is not a damage-type tag. */
const strayBracket = (text: string) => {
  const at = text
    .replace(/\[([^[\]\n]+)\]/g, (tag, inner: string) =>
      parseDamageTag(inner) ? " ".repeat(tag.length) : tag,
    )
    .search(/[[\]]/);
  return at >= 0 ? at : undefined;
};

const firstMatch = (re: RegExp) => (text: string) => {
  const match = re.exec(text);
  return match ? match.index : undefined;
};

describe("ability descriptions (every catalog ability)", () => {
  it("has abilities to check", () => {
    expect(abilities.length).toBeGreaterThan(500);
  });

  it("shows no [bracketed] text, except damage-type tags", () => {
    expect(offenders(strayBracket)).toEqual([]);
  });

  it("keeps purchase requirements out of the rule text", () => {
    expect(offenders(firstMatch(REQUIREMENT_TEXT))).toEqual([]);
  });

  it("writes requirements as plain text", () => {
    expect(offenders(strayBracket, (a) => [...(a.requirements ?? [])])).toEqual(
      [],
    );
    expect(
      abilities.filter((a) => a.requirements?.some((r) => !r.trim())),
    ).toEqual([]);
  });

  it("puts stats on their own lines, not inline in the prose", () => {
    expect(
      offenders(firstMatch(INLINE_STAT), (a) => [
        splitAbilityText(a.description).prose,
      ]),
    ).toEqual([]);
    expect(
      offenders(firstMatch(JOINED_STATS), (a) => [
        splitAbilityText(a.description).prose,
      ]),
    ).toEqual([]);
  });
});
