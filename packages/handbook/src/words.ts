/**
 * Why: Polish text names things inflected ("Księżycowego Ognia"), so names are compared by word up to the ending.
 * Use in: the validator's source checks and the sheet's search for texts that name an ability.
 * Keep out: what a match means (the callers decide).
 */
const SLUG_MAP: Record<string, string> = {
  ą: "a",
  ć: "c",
  ę: "e",
  ł: "l",
  ń: "n",
  ó: "o",
  ś: "s",
  ź: "z",
  ż: "z",
};

// Normalized words of 3+ letters ("Sztukę Przetrwania" → ["sztuke", "przetrwania"]).
export const wordsOf = (name: string): string[] =>
  name
    .toLowerCase()
    .replace(/[ąćęłńóśźż]/g, (ch) => SLUG_MAP[ch] ?? ch)
    .split(/[^a-z0-9]+/)
    .filter((word) => word.length >= 3);

// At most one inserted, removed or replaced letter (handbook typos: "Koncentacja", "Zastraszenie").
const oneEditApart = (a: string, b: string) => {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i += 1;
  return (
    a.slice(i + 1) === b.slice(i + 1) ||
    a.slice(i) === b.slice(i + 1) ||
    a.slice(i + 1) === b.slice(i)
  );
};

// Same word up to an inflected ending ("koncentracje" ~ "koncentracja", "sztuke" ~ "sztuka") or a
// one-letter typo, but not merely the same start ("przeszycie" ≁ "przeszukiwanie").
export const sameWord = (a: string, b: string) => {
  const shorter = Math.min(a.length, b.length);
  let common = 0;
  while (common < shorter && a[common] === b[common]) common += 1;
  return (
    common >= Math.max(Math.min(5, shorter), shorter - 3) ||
    (shorter >= 6 && oneEditApart(a, b))
  );
};

/** Short words that change inside ("Ogień" ~ "Ognia"): only believed next to a word that matches in full. */
const looseWord = (a: string, b: string) =>
  Math.max(a.length, b.length) <= 6 &&
  Math.abs(a.length - b.length) <= 2 &&
  a.slice(0, 2) === b.slice(0, 2);

/** Whether these words are the whole name, inflected. */
export const sameName = (words: readonly string[], name: readonly string[]) =>
  words.length === name.length &&
  words.some((word, i) => sameWord(word, name[i]!)) &&
  words.every(
    (word, i) => sameWord(word, name[i]!) || looseWord(word, name[i]!),
  );
