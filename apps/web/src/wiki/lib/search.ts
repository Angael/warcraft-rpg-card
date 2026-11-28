import { splitWords, typoMatch } from "@/lib/fuzzy";
/**
 * Why: in-house handbook search: Polish diacritics-insensitive, token AND matching, ranked by where tokens hit
 * (exact name > name prefix > word prefix > name substring > body text and ability school stats).
 * Container kinds (pathLevel/talentTier) only surface when nothing else matches; duplicates are collapsed.
 * Hidden aliases (`entry.aliases` + packages/handbook/search-aliases.json) score just below real name-word
 * hits; they are only matched, never displayed or highlighted.
 * Fuzzy tiers (lib/fuzzy) sit below literal name hits: initials ("ko" → "Kula Ognia"), then typos in name/alias
 * words ("fierball", "kual ognai"); body text only ever matches literally.
 * Use in: quick find dialog, wiki kind filter.
 * Keep out: React and data loading.
 */
import { type EntryKind, type HandbookEntry, stripLinks } from "@wrpg/handbook";
import { normalizeName } from "./handbook";

export interface SearchDoc {
  entry: HandbookEntry;
  name: string;
  words: string[];
  /** Normalized hidden synonyms (whole phrases) and their words. */
  aliases: string[];
  aliasWords: string[];
  text: string;
}

export interface SearchHit {
  entry: HandbookEntry;
  score: number;
  /** Other entries with the same text (shared race abilities / path options) collapsed into this hit. */
  dupes?: HandbookEntry[];
}

/** Same folding as names: lowercase, ł→l, strip combining marks. */
export const normalize = normalizeName;

const KIND_BOOST: Partial<Record<EntryKind, number>> = {
  ability: 6,
  keyword: 8,
  skill: 8,
  rule: 4,
  race: 6,
  class: 8,
  classPath: 5,
  origin: 4,
  talent: 3,
  item: 3,
  recipe: 3,
  ingredient: 3,
  creature: 2,
  pathLevel: -6,
  talentTier: -6,
};

function creatureChild(e: HandbookEntry): boolean {
  return e.kind === "ability" && !!e.parentId?.startsWith("creature:");
}
export function isCreatureFragment(e: HandbookEntry): boolean {
  return creatureChild(e) && /^[^:]{1,40}:\s*\S/.test(e.name);
}

const STRUCTURAL = new Set<EntryKind>(["pathLevel", "talentTier"]);

/** Option names that are just numbers ("+2 STR, +2 CHA", "-1 Życia, +5 wybranej Cechy"). */
export function isGenericName(name: string): boolean {
  return /^\s*[+\-−–]?\d/.test(name);
}

/** Extra aliases per entry id (search-aliases.json), merged with `entry.aliases`. */
export type AliasMap = ReadonlyMap<string, readonly string[]>;

function searchableText(entry: HandbookEntry): string {
  const fields =
    entry.kind === "ability" && entry.parentId?.startsWith("abilitySchool:")
      ? entry.fields
      : undefined;
  const stats = Object.entries(fields ?? {}).map(
    ([label, value]) => `${label}: ${value}`,
  );
  return normalize(stripLinks([entry.text, ...stats].join(" ")));
}

export function buildSearchDocs(
  entries: HandbookEntry[],
  extraAliases?: AliasMap,
): SearchDoc[] {
  // Creature stat-block fragments ("Szansa na Blok: 20%") are shown on the creature page, not as hits.
  return entries
    .filter((e) => !isCreatureFragment(e))
    .map((entry) => {
      const name = normalize(entry.name);
      const aliases = [
        ...new Set(
          [...(entry.aliases ?? []), ...(extraAliases?.get(entry.id) ?? [])]
            .map(normalize)
            .filter(Boolean),
        ),
      ];
      return {
        entry,
        name,
        words: splitWords(name),
        aliases,
        aliasWords: [...new Set(aliases.flatMap(splitWords))],
        text: searchableText(entry),
      };
    });
}

/** "ko" → "kula ognia": the token spells the initials of consecutive name words. */
function initialsOf(words: string[], token: string): boolean {
  if (token.length < 2 || words.length < token.length) return false;
  for (let i = 0; i + token.length <= words.length; i++)
    if ([...token].every((c, k) => words[i + k]![0] === c)) return true;
  return false;
}

function scoreToken(doc: SearchDoc, token: string): number {
  if (doc.name === token) return 100;
  if (doc.name.startsWith(token)) return 60;
  if (doc.words.some((w) => w.startsWith(token))) return 40;
  if (doc.aliases.includes(token)) return 38;
  if (doc.aliasWords.some((w) => w.startsWith(token))) return 36;
  if (initialsOf(doc.words, token)) return 24;
  if (doc.name.includes(token)) return 20;
  if (doc.words.some((w) => typoMatch(token, w))) return 14;
  if (doc.aliasWords.some((w) => typoMatch(token, w))) return 12;
  if (doc.text.includes(token)) return 4;
  return 0;
}

export interface SearchOptions {
  limit?: number;
  kinds?: EntryKind[];
}

export function search(
  docs: SearchDoc[],
  query: string,
  opts: SearchOptions = {},
): SearchHit[] {
  const q = normalize(query);
  if (!q) return [];
  const tokens = q.split(/\s+/).filter(Boolean);
  const kinds = opts.kinds ? new Set(opts.kinds) : undefined;
  const hits: SearchHit[] = [];
  for (const doc of docs) {
    if (kinds && !kinds.has(doc.entry.kind)) continue;
    let score = 0;
    let ok = true;
    for (const t of tokens) {
      const s = scoreToken(doc, t);
      if (!s) {
        ok = false;
        break;
      }
      score += s;
    }
    if (!ok) continue;
    if (tokens.length > 1 && doc.name === q) score += 100;
    else if (tokens.length > 1 && doc.name.startsWith(q)) score += 40;
    else if (tokens.length > 1 && doc.aliases.includes(q)) score += 30;
    score += KIND_BOOST[doc.entry.kind] ?? 0;
    if (doc.entry.kind === "pathOption" && isGenericName(doc.entry.name))
      score -= 30;
    if (creatureChild(doc.entry)) score -= 12;
    // Prefer short names on ties (a direct hit, not a long sentence-like heading).
    score -= Math.min(doc.name.length, 60) / 20;
    hits.push({ entry: doc.entry, score });
  }
  hits.sort(
    (a, b) =>
      b.score - a.score || a.entry.name.localeCompare(b.entry.name, "pl"),
  );
  // "Poziom N" containers are noise as standalone hits; show them only when nothing else matches.
  const content = hits.filter((h) => !STRUCTURAL.has(h.entry.kind));
  const pool = content.length ? content : hits;
  // Identical name + text (e.g. the same "+2 STR" option on many paths) → keep the best one.
  // Same text (long enough to be meaningful) or same name+text → one hit listing the other contexts.
  const seen = new Map<string, SearchHit>();
  const out: SearchHit[] = [];
  for (const h of pool) {
    const text = searchableText(h.entry);
    const key =
      text.length >= 40
        ? `t|${h.entry.kind}|${text}`
        : `${normalize(h.entry.name)}|${text}`;
    const first = seen.get(key);
    if (first) {
      first.dupes = [...(first.dupes ?? []), h.entry];
      continue;
    }
    const hit = { ...h };
    seen.set(key, hit);
    out.push(hit);
  }
  return out.slice(0, opts.limit ?? 50);
}

/** Highlight ranges [start, end) of query tokens in `text` (diacritics-insensitive, 1:1 char mapping). */
export function highlightRanges(
  text: string,
  query: string,
): Array<[number, number]> {
  const folded = foldPreservingLength(text);
  const taken = new Uint8Array(folded.length);
  const out: Array<[number, number]> = [];
  const isWordStart = (i: number) =>
    i === 0 || !/[\p{L}\p{N}]/u.test(folded[i - 1]);
  // Longest tokens first so short ones ("z") can't steal a spot inside a longer word.
  const tokens = [
    ...new Set(normalize(query).split(/\s+/).filter(Boolean)),
  ].sort((a, b) => b.length - a.length);
  for (const t of tokens) {
    const hits: number[] = [];
    for (let i = folded.indexOf(t); i >= 0; i = folded.indexOf(t, i + 1)) {
      if (!taken.subarray(i, i + t.length).some(Boolean)) hits.push(i);
    }
    // Prefer word-start matches; tokens of 1–2 chars only ever match at a word start.
    const i = hits.find(isWordStart) ?? (t.length > 2 ? hits[0] : undefined);
    if (i !== undefined) {
      taken.fill(1, i, i + t.length);
      out.push([i, i + t.length]);
      continue;
    }
    // No literal hit: mark the first free word the token matches with a typo.
    for (const m of folded.matchAll(/[\p{L}\p{N}]+/gu)) {
      const a = m.index;
      const b = a + m[0].length;
      if (taken.subarray(a, b).some(Boolean) || !typoMatch(t, m[0])) continue;
      taken.fill(1, a, b);
      out.push([a, b]);
      break;
    }
  }
  return out.sort((a, b) => a[0] - b[0]);
}

function foldPreservingLength(s: string): string {
  let out = "";
  for (const ch of s) {
    const f = normalize(ch);
    out += f.length === ch.length ? f : ch.toLowerCase();
  }
  return out;
}
