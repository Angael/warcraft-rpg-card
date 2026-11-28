/**
 * Why: one fuzzy matcher for every search box, forgiving case, Polish diacritics, word order, partial words, initials ("ko" → "Kula Ognia") and small typos in names ("fierbal", "kual ognai"); descriptions/notes match literally only, or long texts would match anything.
 * Use in: list filters (`fuzzySearch`), Mantine `searchable` Selects (`filter={fuzzyComboboxFilter}`), and the typo/initials tiers of the handbook ranking (wiki/lib/search).
 * Keep out: React, domain data, per-feature ranking tweaks (those belong to the caller).
 */

/** Lowercase, ł→l, strip combining marks and quotes: "Żelazny „Łuk”" → "zelazny luk". */
export function foldText(s: string): string {
  return s
    .toLocaleLowerCase("pl")
    .replace(/ł/g, "l")
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/[„”"'’]/g, "")
    .trim();
}

export const splitWords = (s: string): string[] =>
  s.split(/[^\p{L}\p{N}]+/u).filter(Boolean);

/** Typos allowed for a token of this length: none under 4 letters, 1 up to 7, then 2. */
export function typoBudget(length: number): number {
  return length < 4 ? 0 : length < 8 ? 1 : 2;
}

/**
 * Optimal string alignment distance (insert, delete, substitute, swap neighbours), or `max + 1` as soon as it is
 * certain to exceed `max`.
 */
export function editDistance(a: string, b: string, max: number): number {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  if (a === b) return 0;
  let prev2: number[] = [];
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    let rowMin = i;
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      let v = Math.min(prev[j]! + 1, cur[j - 1]! + 1, prev[j - 1]! + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1])
        v = Math.min(v, prev2[j - 2]! + 1);
      cur.push(v);
      if (v < rowMin) rowMin = v;
    }
    if (rowMin > max) return max + 1;
    prev2 = prev;
    prev = cur;
  }
  return prev[b.length]!;
}

/**
 * Does `token` (folded) match `word` (folded) within its typo budget, as the whole word or as its start
 * ("kual" → "kula", "ognai" → "ognia", "fierbal" → "fireball")? Exact/prefix hits are the caller's business.
 */
export function typoMatch(token: string, word: string): boolean {
  const max = typoBudget(token.length);
  if (!max || word.length < 3) return false;
  if (editDistance(token, word, max) <= max) return true;
  // Prefix of a longer word: compare against word starts of nearby lengths.
  for (let len = token.length - max; len <= token.length + max; len++) {
    if (len < 3 || len >= word.length) continue;
    if (editDistance(token, word.slice(0, len), max) <= max) return true;
  }
  return false;
}

/** Token spells the initials of consecutive words: "ko" → "kula ognia". */
function initialsMatch(token: string, words: string[]): boolean {
  if (token.length < 2 || words.length < token.length) return false;
  for (let i = 0; i + token.length <= words.length; i++) {
    let ok = true;
    for (let k = 0; k < token.length; k++) {
      if (words[i + k]![0] !== token[k]) {
        ok = false;
        break;
      }
    }
    if (ok) return true;
  }
  return false;
}

/** A searchable item, prepared once: folded primary text (name) and secondary texts. */
export interface FuzzyDoc {
  name: string;
  words: string[];
  rest: string;
}

export function fuzzyDoc(
  name: string,
  ...rest: Array<string | null | undefined>
): FuzzyDoc {
  const folded = foldText(name);
  return {
    name: folded,
    words: splitWords(folded),
    rest: foldText(rest.filter(Boolean).join(" \u0000 ")),
  };
}

export function fuzzyTokens(query: string): string[] {
  return foldText(query).split(/\s+/).filter(Boolean);
}

/** Score of one folded token against a doc; 0 = no match. */
export function fuzzyTokenScore(doc: FuzzyDoc, token: string): number {
  if (doc.name === token) return 100;
  if (doc.name.startsWith(token)) return 60;
  if (doc.words.includes(token)) return 50;
  if (doc.words.some((w) => w.startsWith(token))) return 40;
  if (initialsMatch(token, doc.words)) return 30;
  if (token.length >= 2 && doc.name.includes(token)) return 20;
  if (doc.words.some((w) => typoMatch(token, w))) return 14;
  if (doc.rest.includes(token)) return 4;
  return 0;
}

/** Total score of a query (all tokens must match); 0 = no match. */
export function fuzzyScore(doc: FuzzyDoc, tokens: string[]): number {
  let score = 0;
  for (const t of tokens) {
    const s = fuzzyTokenScore(doc, t);
    if (!s) return 0;
    score += s;
  }
  const q = tokens.join(" ");
  if (tokens.length > 1 && doc.name === q) score += 100;
  else if (tokens.length > 1 && doc.name.startsWith(q)) score += 40;
  return score;
}

export interface FuzzySearchOptions {
  /** Keep the input order instead of sorting by relevance (caller sorts itself). */
  keepOrder?: boolean;
}

/**
 * Filter `items` by `query`. `fields` returns the primary text (name: typos, initials, prefixes) first, then
 * secondary texts (substring only). Empty query returns `items` unchanged. Best hits first unless `keepOrder`.
 */
export function fuzzySearch<T>(
  items: readonly T[],
  query: string,
  fields: (item: T) => [string, ...Array<string | null | undefined>],
  opts: FuzzySearchOptions = {},
): T[] {
  const tokens = fuzzyTokens(query);
  if (!tokens.length) return [...items];
  const hits: Array<{ item: T; score: number; i: number }> = [];
  items.forEach((item, i) => {
    const [name, ...rest] = fields(item);
    const score = fuzzyScore(fuzzyDoc(name, ...rest), tokens);
    if (score) hits.push({ item, score, i });
  });
  if (!opts.keepOrder) hits.sort((a, b) => b.score - a.score || a.i - b.i);
  return hits.map((h) => h.item);
}

type ComboItem = { value: string; label: string; disabled?: boolean };
type ComboEntry = ComboItem | { group: string; items: ComboItem[] };

/** Mantine `Select` `filter` prop: fuzzy over option labels, best first (groups kept, empty groups dropped). */
export function fuzzyComboboxFilter({
  options,
  search,
}: {
  options: ComboEntry[];
  search: string;
}): ComboEntry[] {
  const byLabel = (x: ComboItem): [string] => [x.label];
  const flat: ComboItem[] = [];
  const groups: ComboEntry[] = [];
  for (const o of options) {
    if ("group" in o) {
      const items = fuzzySearch(o.items, search, byLabel);
      if (items.length) groups.push({ ...o, items });
    } else flat.push(o);
  }
  return [...fuzzySearch(flat, search, byLabel), ...groups];
}
