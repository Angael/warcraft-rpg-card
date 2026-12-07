/**
 * Why: an ability's "Typ" line ("pocisk, grad (3), translokacja") and its rule text ("Uśpienie (10)")
 * use handbook keywords with rules of their own. This finds the keyword behind such a word, so the
 * sheet can explain it where it is printed.
 * Use in: components/abilities/KeywordText.
 * Keep out: React, inflected forms (the wiki's manual links cover those).
 */
import { HANDBOOK_ENTRIES, stripLinks } from "@wrpg/handbook";

export interface AbilityKeyword {
  name: string;
  text: string;
}

/** "Grad (3)" → "grad": the name without its value. */
const keyOf = (text: string) =>
  text
    .replace(/\s*[([].*$/u, "")
    .replace(/[„”"’.]/gu, "")
    .trim()
    .toLocaleLowerCase("pl");

/** Words printed on "Typ" lines that differ from the keyword's own name. */
const ALIASES: Record<string, string> = {
  "wzmocnienie ataku": "wzmocnienie ataku / strzału",
  "wzmocnienie strzału": "wzmocnienie ataku / strzału",
  inne: "akcje typu inne",
};

const KEYWORDS = new Map<string, AbilityKeyword>();
/** Keywords that take a value ("Uśpienie (X)"), by their printed name. */
const VALUED: string[] = [];
for (const entry of HANDBOOK_ENTRIES) {
  if (entry.kind !== "keyword") continue;
  // "Reakcja" is both a rule and an action type: the action type (with a group) is the one on a card.
  if (!entry.group && entry.id !== "keyword:akcje_inne") continue;
  const key = keyOf(entry.name);
  KEYWORDS.set(key, {
    name: entry.name,
    text: stripLinks(entry.text).replace(/\*\*|^### /gmu, ""),
  });
  if (/\(X/.test(entry.name)) VALUED.push(entry.name.replace(/\s*\(.*$/u, ""));
}

/** The keyword a "Typ" tag names ("grad (3)"), if it is one. */
export const typeKeyword = (tag: string): AbilityKeyword | undefined => {
  const key = keyOf(tag);
  return KEYWORDS.get(ALIASES[key] ?? key);
};

/** A "Typ" value as its tags: split on commas outside brackets ("spowolnienie (2, 4)" is one). */
export const splitTypeTags = (value: string): string[] =>
  value
    .split(/,\s*(?![^([]*[)\]])/u)
    .map((tag) => tag.trim())
    .filter(Boolean);

const VALUED_IN_TEXT = new RegExp(
  `(?<!\\p{L})((?:${VALUED.join("|")}) \\(-?\\d+(?:, ?\\d+)?\\))`,
  "gu",
);

/** Rule text split into plain runs (even) and valued keywords such as "Uśpienie (10)" (odd). */
export const splitValuedKeywords = (text: string): string[] =>
  text.split(VALUED_IN_TEXT);
