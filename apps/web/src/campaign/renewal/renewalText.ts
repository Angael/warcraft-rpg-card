/**
 * Why: finds what the handbook says about gaining, losing or not regaining a resource, so nothing about regeneration
 * is missed: the coverage test asks for a decision on every entry found here, and the sheet quotes the same sentences
 * as reminders instead of retyping rules.
 * Use in: renewalCoverage.test.ts, ownRenewal.ts. Keep out: what each rule does (packages/campaign › renewalRules.ts).
 */
import type { HandbookEntry } from "@wrpg/handbook";

const RESOURCE =
  /energi[iaęą]|gniew|kondycj|punkt\p{L}* przygotowa|punkt\p{L}* przeznacze|triumf|mocy runicz|poświęconego zasobu/iu;
const GAIN =
  /regener|odnaw|odnow|przywr|przywraca|odzysk|zyskuj|zyska|otrzymuj|otrzyma|traci|utrac|gener|maksym|zapas|limit|podwaja|wstrzym|zatrzym|walkę z/i;
/** Health counts only when it comes back turn by turn: one-off healing is not regeneration. */
const HEALTH_EACH_TURN =
  /(?=.*(życi|życie))(?=.*(regener|przywr|odzysk|uzdr))(?=.*(początk|kon)\p{L}* (\p{L}+ |\d+ ){0,3}tur)/iu;
/** A price is not a gain: "czas odnowienia", "koszt … Energii", "możesz wydać 2 Energii, by". */
const PRICE = [
  /czas(u|em|y)? odnowienia/gi,
  /koszt\p{L}*[^.,;]{0,60}/giu,
  /(możesz|może|mogą|możecie) (wydać|zużyć|zapłacić|dopłacić|użyć|poświęcić)[^.,;]{0,60}/giu,
  /(zużyłeś|wydałeś|wydasz|zużył[ao]?|zużyje)[^.,;]{0,60}/giu,
];
/** Price fields that do more than take points: they stop regeneration or charge every turn. */
const ONGOING_PRICE = /wstrzym|zatrzym|brak regener|tur[ęy]/i;

export const plainText = (text: string) =>
  text.replace(/\[\[([^|\]]+)\|[^\]]+\]\]/g, "$1");

const aboutRenewal = (sentence: string) => {
  const rest = PRICE.reduce((text, re) => text.replace(re, ""), sentence);
  return (
    (RESOURCE.test(rest) && GAIN.test(rest)) || HEALTH_EACH_TURN.test(rest)
  );
};

/** "6 j. od Ciebie" and "2,5 j.] jest" are the middle of a sentence. */
const sentencesOf = (text: string) =>
  plainText(text).split(/(?<=\.)(?<!\sj\.)\s+(?![\p{Ll}[])|(?<=;)\s+|\n+/u);
const tidy = (text: string) => text.replace(/^[-–\s]+/, "").trim();

/** All sentences of the entry's text and fields, verbatim. */
export const entrySentences = (entry: HandbookEntry): string[] =>
  [entry.text, ...("fields" in entry ? Object.values(entry.fields ?? {}) : [])]
    .flatMap(sentencesOf)
    .map(tidy);

/** The entry's sentences about regaining, gaining, losing or limiting a resource, verbatim. */
export const renewalSentences = (entry: HandbookEntry): string[] => {
  const fields = "fields" in entry ? Object.entries(entry.fields ?? {}) : [];
  const prose = [
    entry.text,
    entry.quest?.reward ?? "",
    ...fields.flatMap(([label, value]) =>
      /koszt|szansa|zasięg|typ|czas rz|wymag/i.test(label) ? [] : [value],
    ),
  ].flatMap(sentencesOf);
  const prices = fields.flatMap(([label, value]) =>
    /koszt/i.test(label) && /energi/i.test(value) && ONGOING_PRICE.test(value)
      ? [`${label}: ${plainText(value)}`]
      : [],
  );
  return [...prose.filter(aboutRenewal), ...prices].map(tidy);
};
