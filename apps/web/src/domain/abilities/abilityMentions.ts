/**
 * Why: a talent, path option or passive often changes another ability in words only ("„Księżycowy Ogień” i „Słoneczny
 * Blask” tracą karę za użycie w zadaszonym miejscu"), and a player reads the changed ability's card, not the talent's.
 * This finds, among what one character owns, the sentences that name another owned ability, so every class gets them
 * without data of its own. Names are compared inflected (sameName).
 * Use in: abilityItems.ts (the card's "what changes it" lines).
 * Keep out: numbers. A standing change of a cost, range, damage or chance is a grant (packages/handbook › FORMAT.md),
 * and this only adds its words when the grant has no note.
 */
import { advancesOf } from "@/domain/abilities/advances";
import { handbookAbility } from "@/domain/abilities/handbookAbilities";
import { CLASS_RESOURCES } from "@/domain/engine/classResources";
import type { DerivedCharacter } from "@/domain/engine/derive";
import { poolEntryIds } from "@/domain/engine/pools";
import {
  ABILITY_TEXT_INDEX,
  linkTargets,
  sameName,
  stripLinks,
  wordsOf,
} from "@wrpg/handbook";

export interface AbilityMention {
  /** The owned entry whose text speaks of the ability. */
  ruleId: string;
  /** Its name, renamed by a path when it is. */
  source: string;
  /** Its sentences about the ability, verbatim. */
  text: string;
}

const QUOTED = /[„"”]([^„"”“\n]{3,60})["”“]/gu;
const SENTENCE_END = /(?<=[.!?]|[^\]]\])\s+(?=[\p{Lu}„"(–-])|\n+/u;
/** Only says that the ability is given or needed, which the card shows anyway. */
const ONLY_GIVES =
  /(otrzymuj|zyskuj|zyska|dosta[jn])\p{L}*[^.]{0,40}zdolno|^wymag/iu;
/** The next sentence goes on about the same ability. */
const GOES_ON =
  /(?<!\p{L})(tej zdolności|zdolność ta|ta zdolność|tę zdolność|jej|ten efekt|efekt ten|efektu)(?!\p{L})/iu;

interface Sentence {
  text: string;
  linked: readonly string[];
  /** Words of each quoted name. */
  quoted: string[][];
  /** The "Awanse" it waits for: those of its own list item, or of the heading above it. */
  advances: number;
  /** Every word, and whether it is written with a capital letter. */
  words: { word: string; capital: boolean }[];
}

const SENTENCES = new Map<string, Sentence[]>();
const sentencesOf = (entryId: string): Sentence[] => {
  const cached = SENTENCES.get(entryId);
  if (cached) return cached;
  const raw = ABILITY_TEXT_INDEX.abilities[entryId]?.text ?? "";
  let underHeading = 0;
  const sentences = raw.split(/\n+/).flatMap((line) => {
    if (line.startsWith("#")) {
      underHeading = advancesOf(line) ?? 0;
      return [];
    }
    const advances = Math.max(underHeading, advancesOf(line) ?? 0);
    return line.split(SENTENCE_END).flatMap((part): Sentence[] => {
      if (!part.trim()) return [];
      const text = stripLinks(part)
        .trim()
        .replace(/^[-–] /, "");
      return [
        {
          text,
          advances,
          linked: linkTargets(part),
          quoted: [...text.matchAll(QUOTED)].map(([, name]) => wordsOf(name!)),
          words: (text.match(/\p{L}+/gu) ?? []).flatMap((token) => {
            const [word] = wordsOf(token);
            return word ? [{ word, capital: /^\p{Lu}/u.test(token) }] : [];
          }),
        },
      ];
    });
  });
  SENTENCES.set(entryId, sentences);
  return sentences;
};

/** "Moc Runiczna" without quotes is the resource, not the ability that gives it. */
const RESOURCE_ABILITIES: ReadonlySet<string> = new Set(
  CLASS_RESOURCES.flatMap(({ key }) => poolEntryIds(key)),
);

const names = (
  { linked, quoted, words }: Sentence,
  abilityId: string,
  name: readonly string[],
): boolean =>
  linked.includes(abilityId) ||
  quoted.some((candidate) => sameName(candidate, name)) ||
  // Without quotes one word is too little: "Gniew" and "Odnowienie" are words of the rules too.
  (name.length > 1 &&
    !RESOURCE_ABILITIES.has(abilityId) &&
    words.some(
      ({ capital }, i) =>
        capital &&
        sameName(
          words.slice(i, i + name.length).map(({ word }) => word),
          name,
        ),
    ));

const isStanding = (id: string): boolean =>
  /^(pathOption|talent):/.test(id) || Boolean(handbookAbility(id)?.isPassive);

const collect = (
  derived: Pick<DerivedCharacter, "abilities">,
): Map<string, AbilityMention[]> => {
  const result = new Map<string, AbilityMention[]>();
  const owned = Object.values(derived.abilities).filter(({ lost }) => !lost);
  const targets = owned.flatMap(({ handbookId }) => {
    const name = wordsOf(ABILITY_TEXT_INDEX.abilities[handbookId]?.name ?? "");
    return handbookId.startsWith("ability:") && name.length
      ? [{ handbookId, name }]
      : [];
  });
  for (const source of owned) {
    if (!isStanding(source.handbookId)) continue;
    const sentences = sentencesOf(source.handbookId).filter(
      ({ advances }) => advances <= (source.advances ?? 0),
    );
    const named = sentences.map((sentence) =>
      targets.filter(({ handbookId, name }) =>
        names(sentence, handbookId, name),
      ),
    );
    for (const target of new Set(named.flat())) {
      if (target.handbookId === source.handbookId) continue;
      const about = sentences.filter(
        ({ text }, i) =>
          !ONLY_GIVES.test(text) &&
          (named[i]!.includes(target) ||
            (named[i]!.length === 0 &&
              i > 0 &&
              named[i - 1]!.includes(target) &&
              GOES_ON.test(text))),
      );
      if (!about.length) continue;
      const list = result.get(target.handbookId) ?? [];
      list.push({
        ruleId: source.handbookId,
        source:
          source.name ??
          ABILITY_TEXT_INDEX.abilities[source.handbookId]?.name ??
          "",
        text: about.map(({ text }) => text).join(" "),
      });
      result.set(target.handbookId, list);
    }
  }
  return result;
};

const CACHE = new WeakMap<object, Map<string, AbilityMention[]>>();

/** What the character's other entries say about this ability. */
export const abilityMentions = (
  derived: Pick<DerivedCharacter, "abilities">,
  abilityId: string,
): readonly AbilityMention[] => {
  const cached = CACHE.get(derived) ?? collect(derived);
  CACHE.set(derived, cached);
  return cached.get(abilityId) ?? [];
};
