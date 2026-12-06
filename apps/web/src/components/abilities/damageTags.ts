/**
 * Why: the handbook marks a damage type with a bracketed tag ("1d6+1/10 INT [Ogień]"). That tag is the
 * only bracket allowed in an ability's text; the sheet shows it as a chip, never as "[Ogień]".
 * Use in: AbilityCard / the ability book (via DamageTagText) and the description audit test.
 * Keep out: React (DamageTagText.tsx renders the parts).
 */
import type { Tone } from "@/ui";

/** Damage types the handbook tags, lower-cased, with the chip tone. */
const DAMAGE_TONES = new Map<string, Tone>([
  ["fizyczne", "neutral"],
  ["prawdziwe", "neutral"],
  ["natychmiastowe", "neutral"],
  ["ogień", "danger"],
  ["krew", "danger"],
  ["lód", "info"],
  ["błyskawica", "info"],
  ["powietrze", "info"],
  ["natura", "success"],
  ["trucizna", "success"],
  ["ziemia", "warning"],
  ["moc święta", "warning"],
  ["fel", "success"],
  ["cień", "magic"],
  ["magia tajemna", "magic"],
  ["śmierć", "neutral"],
]);

export interface DamageTag {
  label: string;
  tone: Tone;
}

export type DamageTextPart = string | DamageTag[];

/** "[Natychmiastowe, Fel]" → its damage types, or undefined when any part is not a damage type. */
export const parseDamageTag = (inner: string): DamageTag[] | undefined => {
  const parts = inner.split(",").map((part) => part.trim());
  const tags: DamageTag[] = [];
  for (const label of parts) {
    const tone = DAMAGE_TONES.get(label.toLocaleLowerCase("pl"));
    if (!tone) return undefined;
    tags.push({ label, tone });
  }
  return tags.length ? tags : undefined;
};

/** Text split into plain runs and damage tags; any other bracket stays in the text (the audit test flags it). */
export const splitDamageTags = (text: string): DamageTextPart[] => {
  const parts: DamageTextPart[] = [];
  let last = 0;
  for (const match of text.matchAll(/[ \t]*\[([^[\]\n]+)\]/g)) {
    const tags = parseDamageTag(match[1]!);
    if (!tags) continue;
    if (match.index > last) parts.push(text.slice(last, match.index));
    parts.push(tags);
    last = match.index + match[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
};
