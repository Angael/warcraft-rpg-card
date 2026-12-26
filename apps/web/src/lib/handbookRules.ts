/**
 * Why: read rule text, tables and stat formulas from the handbook entries the wiki shows, so the sheet keeps no copy of them.
 * Use in: lib/calculations, lib/gameTooltips, skill prices, starter kits and other sheet reference data, read at module load (a missing entry, row or phrase throws, so a handbook edit that breaks one fails the tests).
 * Keep out: character state, rendering, and app enums (types/enums.ts imports this file).
 */
import { HANDBOOK_ENTRIES, stripLinks } from "@wrpg/handbook";

const BY_ID = new Map(HANDBOOK_ENTRIES.map((entry) => [entry.id, entry]));

const entryOf = (id: string) => {
  const entry = BY_ID.get(id);
  if (!entry) throw new Error(`Handbook entry not found: ${id}`);
  return entry;
};

export const ruleName = (id: string): string => entryOf(id).name;

/** The entry's text without link markup. */
export const ruleText = (id: string): string =>
  stripLinks(entryOf(id).text ?? "").trim();

/** The part of an entry's text from one phrase up to another (or to the end). */
export const ruleExcerpt = (id: string, from: string, until?: string) => {
  const text = ruleText(id);
  const start = text.indexOf(from);
  const end = until === undefined ? text.length : text.indexOf(until, start);
  if (start < 0 || end < 0)
    throw new Error(`Handbook text not found in ${id}: ${from} … ${until}`);
  return text.slice(start, end).trim();
};

export interface RuleListItem {
  /** Before the dash, without a bracketed note: "Celowanie". */
  name: string;
  /** The bracketed note: "0,5 tury". */
  note?: string;
  /** After the dash, starting with a capital letter. */
  text: string;
}

/** "- Name (note) – text" lines of an entry. */
export const ruleList = (id: string): RuleListItem[] =>
  [...ruleText(id).matchAll(/^- (.+?)(?: \(([^)]+)\))? –\s*(.+)$/gmu)].map(
    ([, name, note, text]) => ({
      name: name!,
      ...(note ? { note } : {}),
      text: text!.charAt(0).toLocaleUpperCase("pl") + text!.slice(1),
    }),
  );

export const ruleListItem = (id: string, name: string): RuleListItem => {
  const item = ruleList(id).find((candidate) => candidate.name === name);
  if (!item) throw new Error(`Handbook list item not found in ${id}: ${name}`);
  return item;
};

export const tableRows = (id: string): readonly (readonly string[])[] => {
  const entry = entryOf(id);
  if (entry.kind !== "table" || !entry.rows?.length)
    throw new Error(`Not a handbook table: ${id}`);
  return entry.rows;
};

/** A table row as column name → cell, found by its first cell (any letter case; "A / B" cells match both). */
export const tableRow = (
  id: string,
  name: string,
): Readonly<Record<string, string>> => {
  const wanted = name.toLocaleLowerCase("pl");
  const row = tableRows(id).find((cells) =>
    cells[0]!
      .toLocaleLowerCase("pl")
      .split("/")
      .some((part) => part.trim() === wanted),
  );
  const entry = entryOf(id);
  if (!row || entry.kind !== "table")
    throw new Error(`Handbook table row not found in ${id}: ${name}`);
  return Object.fromEntries(
    (entry.columns ?? []).map((column, index) => [column, row[index] ?? ""]),
  );
};

/** The first number of a handbook cell: "1,5 j." → 1.5. */
export const ruleNumber = (cell: string | undefined): number => {
  const match = /-?\d+(?:,\d+)?/.exec(cell ?? "");
  if (!match) throw new Error(`No number in handbook cell: ${cell}`);
  return Number(match[0].replace(",", "."));
};

const STATS_RULE = "rule:tworzenie_postaci:krok_piaty_ustalanie_statystyk";

const STAT_FORMULAS = new Map(
  [...ruleText(STATS_RULE).matchAll(/^\*\*(.+?)\*\*: (.+)$/gmu)].map(
    ([, label, formula]) => [label!, formula!],
  ),
);

/** A stat's formula as the handbook prints it ("Szybkość" → "1/5 AGY"). */
export const statFormula = (stat: string): string => {
  const formula = STAT_FORMULAS.get(stat);
  if (!formula) throw new Error(`Handbook stat formula not found: ${stat}`);
  return formula;
};

/** What a formula can use: characteristics by token, `poziom`, `cechy` (a skill's own) and the size name. */
export type FormulaInput = Readonly<
  Partial<Record<string, number>> & { poziom?: number; cechy?: number }
>;

type Term = (input: FormulaInput, size: string | undefined) => number;

const variable = (name: string): Term => {
  const key = /^[A-Z]{2,3}$/.test(name)
    ? name
    : name.toLowerCase().replace(/^poziomu$/, "poziom");
  return (input) => {
    const value = input[key];
    if (value === undefined) throw new Error(`Formula needs ${key}`);
    return value;
  };
};

const parseTerm = (raw: string): Term | null => {
  const term = raw.trim();
  // Added by the caller: skill rank, equipment.
  if (term === "odpowiedni modyfikator") return null;
  // "8 (mały*) lub 10 (średni*) lub 12 (duży*)", the star only where a note explains it
  const sizes = [...term.matchAll(/(\d+) \((\p{L}+)\*?\)/gu)];
  if (sizes.length) {
    const bySize = new Map(sizes.map(([, n, size]) => [size!, Number(n)]));
    const medium = bySize.get("średni");
    if (medium === undefined) throw new Error(`No medium size in: ${term}`);
    // An imported save can carry any size; the sheet still has to open.
    return (_, size = "") => bySize.get(size.toLocaleLowerCase("pl")) ?? medium;
  }
  const constant = /^\d+$/.exec(term);
  if (constant) return () => Number(term);
  // "1/5 STA"
  const fraction = /^(\d+)\/(\d+) (\p{L}+)$/u.exec(term);
  if (fraction) {
    const value = variable(fraction[3]!);
    return (input, size) =>
      (Number(fraction[1]) * value(input, size)) / Number(fraction[2]);
  }
  // "poziom x STA / 20"
  const product = /^(\p{L}+) x (\p{L}+) \/ (\d+)$/u.exec(term);
  if (product) {
    const [a, b] = [variable(product[1]!), variable(product[2]!)];
    return (input, size) =>
      (a(input, size) * b(input, size)) / Number(product[3]);
  }
  // "(poziom x (SPT + STA)) / 20"
  const bracketed = /^\((\p{L}+) x \((.+)\)\) \/ (\d+)$/u.exec(term);
  if (bracketed) {
    const [a, sum] = [variable(bracketed[1]!), compileFormula(bracketed[2]!)];
    return (input, size) =>
      (a(input, size) * sum(input, size)) / Number(bracketed[3]);
  }
  if (/^\p{L}+$/u.test(term)) return variable(term);
  throw new Error(`Unreadable handbook formula term: ${term}`);
};

/** "1/5 CHA - 2 + 1/10 poziomu" → its terms with their signs; what stands in brackets stays one term. */
const signedTerms = (formula: string): { sign: 1 | -1; term: string }[] => {
  const parts: { sign: 1 | -1; term: string }[] = [{ sign: 1, term: "" }];
  let depth = 0;
  for (const token of formula.split(/([()+]| - )/)) {
    if (token === "(") depth++;
    if (token === ")") depth--;
    if (depth === 0 && (token === "+" || token === " - "))
      parts.push({ sign: token === "+" ? 1 : -1, term: "" });
    else parts[parts.length - 1]!.term += token;
  }
  return parts;
};

/** Compiles a printed formula: terms above added or subtracted, or "1/2 x (SPT + CHA)". Not rounded. */
export const compileFormula = (
  formula: string,
): ((input: FormulaInput, size?: string) => number) => {
  const scaled = /^(\d+)\/(\d+) x \((.+)\)$/.exec(formula);
  if (scaled) {
    const sum = compileFormula(scaled[3]!);
    return (input, size) =>
      (Number(scaled[1]) * sum(input, size)) / Number(scaled[2]);
  }
  const terms = signedTerms(formula.replace(/\s*%$/, "")).flatMap(
    ({ sign, term }) => {
      const value = parseTerm(term);
      return value ? [{ sign, value }] : [];
    },
  );
  return (input, size) =>
    terms.reduce(
      (total, { sign, value }) => total + sign * value(input, size),
      0,
    );
};

export const compileStat = (stat: string) => compileFormula(statFormula(stat));
