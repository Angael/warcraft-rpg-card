/**
 * Why: every ability's sheet text, read from the handbook text index (ABILITY_TEXT_INDEX), must
 * read cleanly. Heuristic audit over the whole index: no leftover link markup ("[[…|…]]"), no
 * purchase requirements in the rule text (they go in `requirements`), requirements as plain text,
 * and no stats written inline in the prose ("Typ: …; Koszt: …" mid-sentence): stats are their own
 * lines, so the card shows them as parameters.
 * Prose is verbatim handbook text, so plain "[maksymalnie 7 ładunków]" brackets are allowed.
 * Fix a failure in the handbook data (packages/handbook/content), not by widening these rules.
 */
import { splitAbilityText } from "@/components/abilities/abilityText";
import { parseDamageTag } from "@/components/abilities/damageTags";
import {
  handbookAbility,
  handbookAbilityIds,
} from "@/domain/abilities/handbookAbilities";
import { describe, expect, it } from "vitest";

const abilities = handbookAbilityIds().flatMap(
  (id) => handbookAbility(id) ?? [],
);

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

/**
 * Verbatim handbook text that describes several sub-effects, each with its own stats in one run
 * (path options offering variants, a device's mode): no single stat block to split out.
 */
const INLINE_STATS_VERBATIM = new Set([
  "pathOption:mnich:droga_piesci:4:fala",
  "pathOption:mnich:droga_piesci:8:piesc_tygrysa",
  "pathOption:mag:mag_starszej_drogi:22:osobliwosc_magia_tajemna",
  "pathOption:mag:mag_starszej_drogi:22:meteor_ogien",
  "pathOption:mag:mag_starszej_drogi:22:fala_glebi_mroz",
  "ability:suplement_magicznych_wynalazkow_arkano_amplifikator_m4n4:kwantowa_relokalizacja",
  "ability:draenei_zlamani:sciezka_przez_cienie",
]);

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

/** Position of leftover handbook link or bold ("**") markup. */
const linkMarkup = (text: string) => {
  const at = text.search(/\[\[|\]\]|\*\*/);
  return at >= 0 ? at : undefined;
};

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

describe("ability descriptions (every handbook ability)", () => {
  it("has abilities to check", () => {
    expect(abilities.length).toBeGreaterThan(500);
  });

  it("shows no handbook link markup", () => {
    expect(offenders(linkMarkup)).toEqual([]);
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
      offenders(firstMatch(INLINE_STAT), (a) =>
        INLINE_STATS_VERBATIM.has(a.id)
          ? []
          : [splitAbilityText(a.description).prose],
      ),
    ).toEqual([]);
    expect(
      offenders(firstMatch(JOINED_STATS), (a) =>
        INLINE_STATS_VERBATIM.has(a.id)
          ? []
          : [splitAbilityText(a.description).prose],
      ),
    ).toEqual([]);
  });
});
