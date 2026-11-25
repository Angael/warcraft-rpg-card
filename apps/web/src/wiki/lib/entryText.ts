/**
 * Why: entry `text` is verbatim, so it repeats facts also in `fields`; these pure helpers derive what the UI
 * shows (stat fields with a parse-at-render fallback, body text without those duplicates, creature blocks).
 * Use in: wiki entry renderers and quick-find previews.
 * Keep out: rules logic and DOM code.
 */
import type { HandbookEntry, LabeledFields } from "@wrpg/handbook";

/** Labels of ability-like stat lines, in display order. */
export const STAT_ORDER = [
  "Typ",
  "Czas rzucania",
  "Koszt",
  "Szansa",
  "Obrażenia",
  "Leczenie",
  "Wartość",
  "Zasięg",
  "Obszar",
  "Cel",
  "Czas trwania",
  "Odnowienie",
];
const STAT_LABELS = new Set(STAT_ORDER);
/** Fields whose value is a key number the player rolls/pays (highlighted). */
export const KEY_STATS = new Set(["Koszt", "Szansa", "Obrażenia", "Leczenie"]);

/** "(aktywna)" / "Aktywna" / "aktywna" → "aktywna". */
export function normActivation(a: string | undefined): string | undefined {
  if (!a) return undefined;
  const t = a
    .trim()
    .replace(/^\((.*)\)$/, "$1")
    .trim()
    .toLocaleLowerCase("pl");
  return t || undefined;
}

export function activationOf(e: HandbookEntry): string | undefined {
  return "activation" in e ? normActivation(e.activation) : undefined;
}

const PAIR = /^\s*([A-ZĄĆĘŁŃÓŚŹŻ][^:;[\]]{0,28}?):\s*(.*?)\s*$/;
const BRACKET = /\[([^[\]]+)\]/g;

/** Parses "Typ: strzał; Koszt: 3 Energii" if it is a stat block (≥1 known stat label, all parts are pairs). */
export function parseStatBracket(inner: string): LabeledFields | undefined {
  const parts = inner.split(";").map((p) => p.trim());
  if (!parts.length) return undefined;
  const out: LabeledFields = {};
  let known = 0;
  for (const p of parts) {
    if (!p) continue;
    const m = PAIR.exec(p);
    if (!m) return undefined;
    const k = m[1]!.trim();
    if (STAT_LABELS.has(k)) known++;
    out[k] = m[2]!;
  }
  return known > 0 && Object.keys(out).length >= 2 ? out : undefined;
}

/** Stat fields parsed out of the text when the entry has no structured `fields` (bracket first, then lines). */
export function parseFieldsFromText(text: string): LabeledFields | undefined {
  for (const m of text.matchAll(BRACKET)) {
    const f = parseStatBracket(m[1]!);
    if (f) return f;
  }
  const out: LabeledFields = {};
  for (const line of text.split("\n")) {
    const m = PAIR.exec(line);
    if (m && STAT_LABELS.has(m[1]!.trim())) out[m[1]!.trim()] = m[2]!;
  }
  return Object.keys(out).length >= 2 ? out : undefined;
}

const STAT_KINDS = new Set(["ability", "talent", "pathOption"]);

/** Fields to show in the stat card: structured `fields`, else a text-parsed fallback for ability-like kinds. */
export function statFields(e: HandbookEntry): LabeledFields | undefined {
  if ("fields" in e && e.fields && Object.keys(e.fields).length)
    return e.fields;
  if (STAT_KINDS.has(e.kind)) return parseFieldsFromText(e.text);
  return undefined;
}

function rank(k: string): number {
  const i = STAT_ORDER.indexOf(k);
  return i < 0 ? 100 : i;
}

/** Sorts fields: known stat labels in STAT_ORDER, then the rest in source order. */
export function orderedFields(f: LabeledFields): Array<[string, string]> {
  const entries = Object.entries(f);
  return entries
    .map((kv, i) => ({ kv, i }))
    .sort((a, b) => rank(a.kv[0]) - rank(b.kv[0]) || a.i - b.i)
    .map((x) => x.kv);
}

function sameFields(a: LabeledFields, b: LabeledFields): boolean {
  const ka = Object.keys(a);
  if (ka.length !== Object.keys(b).length) return false;
  return ka.every((k) => b[k] !== undefined && fold(a[k]!) === fold(b[k]!));
}

const fold = (s: string) =>
  s.replace(/\s+/g, " ").trim().toLocaleLowerCase("pl");

/**
 * Body text for display: drops "Label: value" lines already shown as fields, inline stat brackets,
 * a leading "(aktywna)" marker, and capitalizes the first letter.
 */
export function bodyText(e: HandbookEntry): string {
  if (e.kind === "table") return tableNotes(e);
  // Only what the stat card actually renders may be removed from the text.
  const fields = statFields(e);
  let t = e.text ?? "";
  if (fields) {
    const shown = new Map(
      Object.entries(fields).map(([k, v]) => [fold(k), fold(v)]),
    );
    // Inline stat brackets whose contents are exactly the rendered fields.
    t = t.replace(/\s*\[([^[\]]+)\]/g, (all, inner: string) => {
      const f = parseStatBracket(inner);
      return f && sameFields(f, fields) ? "" : all;
    });
    // "Label: value" lines: drop only an exact copy of a shown field, and never a label that occurs
    // more than once (multi-stage abilities list several costs).
    const lines = t.split("\n");
    const count = new Map<string, number>();
    for (const line of lines) {
      const m = PAIR.exec(line);
      if (m) count.set(fold(m[1]!), (count.get(fold(m[1]!)) ?? 0) + 1);
    }
    t = lines
      .filter((line) => {
        const m = PAIR.exec(line);
        if (!m) return true;
        const k = fold(m[1]!);
        return !(count.get(k) === 1 && shown.get(k) === fold(m[2]!));
      })
      .join("\n");
  }
  const act = activationOf(e);
  if (act)
    t = t.replace(/^\s*\(([^)]{3,25})\)\s*/, (all, w: string) =>
      normActivation(w) === act ? "" : all,
    );
  return capitalizeFirst(t.replace(/\n{3,}/g, "\n\n").trim());
}

export function capitalizeFirst(t: string): string {
  const i = t.search(/\p{L}/u);
  if (i < 0) return t;
  // Only when the text starts with the letter (skip "„quote", "(x)" etc. untouched).
  if (i > 0 && /\S/.test(t.slice(0, i))) return t;
  return t.slice(0, i) + t[i]!.toLocaleUpperCase("pl") + t.slice(i + 1);
}

// ---- creatures -------------------------------------------------------------

export const CORE_STATS = [
  "WS",
  "BS",
  "STR",
  "AGY",
  "STA",
  "PER",
  "INT",
  "SPT",
  "CHA",
];

/**
 * Splits creature `stats` into the characteristic row and the other labeled lines. Values that hold two
 * columns ("30        Parada: 15") are split; empty headings and stray "[Typ" keys are dropped.
 */
export function creatureStats(stats: LabeledFields): {
  core: Array<[string, string]>;
  other: Array<[string, string]>;
} {
  const core: Array<[string, string]> = [];
  const other: Array<[string, string]> = [];
  for (const k of CORE_STATS) if (stats[k]) core.push([k, stats[k]]);
  for (const [k, v] of Object.entries(stats)) {
    if (CORE_STATS.includes(k) || k.startsWith("[") || !v.trim()) continue;
    const parts = v.split(/\s{2,}(?=[A-ZĄĆĘŁŃÓŚŹŻ][^:]{0,28}:)/);
    other.push([k, parts[0]!.trim()]);
    for (const p of parts.slice(1)) {
      const m = PAIR.exec(p);
      if (m) other.push([m[1]!.trim(), m[2]!]);
    }
  }
  return { core, other };
}

/** Creature action: drops a repeated "Name – " prefix and finds its stat bracket right after it in `text`. */
export function creatureAction(
  fullText: string,
  action: { name: string; text: string },
): { text: string; fields?: LabeledFields } {
  let body = action.text.trim();
  const prefix = new RegExp(
    `^${action.name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*[–—-]\\s*`,
  );
  body = capitalizeFirst(body.replace(prefix, ""));
  const at = fullText.indexOf(action.text);
  let fields: LabeledFields | undefined;
  if (at >= 0) {
    const m = /^\s*\[([^[\]]+)\]/.exec(fullText.slice(at + action.text.length));
    if (m) fields = parseStatBracket(m[1]!);
  }
  return { text: body, fields };
}

/** Creature body: the verbatim text minus stat lines, the characteristic table, and listed actions. */
export function creatureBody(
  e: Extract<HandbookEntry, { kind: "creature" }>,
): string {
  const stats = e.stats ?? {};
  // Empty-valued stats are section headings ("Efekty pasywne:") — keep them in the body.
  const shown = new Map(
    Object.entries(stats)
      .filter(([, v]) => v.trim())
      .map(([k, v]) => [fold(k), fold(v)]),
  );
  let t = e.text;
  for (const a of e.actions ?? []) {
    const at = t.indexOf(a.text);
    if (at < 0) continue;
    const rest = t.slice(at + a.text.length);
    const br = /^\s*\[[^[\]]+\]/.exec(rest);
    // Also drop the bullet glyph right before the action line.
    let start = at;
    while (start > 0 && /[^\S\n]|\uF0B7/.test(t[start - 1]!)) start--;
    t = t.slice(0, start) + rest.slice(br ? br[0].length : 0);
  }
  const lines = t.split("\n").filter((line) => {
    const tl = line.trim();
    if (!tl) return true;
    if (/^(WS|BS|STR)\s+\S+(\s+\S+){4,}$/.test(tl)) return false;
    if (/^[\d\s,.%/-]+$/.test(tl)) return false;
    if (/^(Zdolności aktywne|Szansa na):?$/i.test(tl)) return false;
    const m = PAIR.exec(line);
    if (!m) return true;
    const v = shown.get(fold(m[1]!));
    // Two-column lines ("Unik: 30   Parada: 15") are stored with the second column in the value.
    return !(v !== undefined && fold(m[2]!).startsWith(v.split(" ")[0] ?? v));
  });
  return lines
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

// ---- tables ----------------------------------------------------------------

/** How a table column should be laid out: short numbers/prices right-aligned, long prose wide. */
export type ColumnKind = "num" | "text" | "long";

const NUM_HEADER =
  /^(cena|waga|koszt|pancerz|obrazenia|zasieg|ilosc|wartosc|blok|unik|zycie|poziom|pu|kd|rzut|k\d+|szansa)/;
const NUMERIC_CELL =
  /^[\s\d+\-−–,./%x×]*\d[\s\d+\-−–,./%x×]*(\s*\p{L}{1,8}\.?){0,2}$/u;

export function columnKinds(columns: string[], rows: string[][]): ColumnKind[] {
  return columns.map((col, i) => {
    const cells = rows.map((r) => (r[i] ?? "").trim()).filter(Boolean);
    if (!cells.length) return "text";
    const avg = cells.reduce((n, c) => n + c.length, 0) / cells.length;
    if (avg > 60) return "long";
    const header = col
      .toLocaleLowerCase("pl")
      .replace(/ł/g, "l")
      .normalize("NFD")
      .replace(/\p{M}/gu, "");
    const numeric = cells.filter(
      (c) => c.length <= 18 && NUMERIC_CELL.test(c),
    ).length;
    if (
      i > 0 &&
      (numeric / cells.length >= 0.7 || (NUM_HEADER.test(header) && avg <= 18))
    )
      return "num";
    return "text";
  });
}

/**
 * A table's verbatim `text` is the flattened table (heading, headers, cells). Drop every line that is just the
 * name, a header or (part of) a cell already rendered by the table; what remains are notes under the table.
 */
export function tableNotes(
  e: Extract<HandbookEntry, { kind: "table" }>,
): string {
  if (!e.rows.length) return capitalizeFirst((e.text ?? "").trim());
  const shown = [e.name, ...e.columns, ...e.rows.flat()]
    .map(fold)
    .filter(Boolean);
  const exact = new Set(shown);
  const blob = shown.join(" \u0001 ");
  const kept = (e.text ?? "").split("\n").filter((line) => {
    const l = fold(line);
    if (!l) return true;
    return !exact.has(l) && !blob.includes(l);
  });
  return capitalizeFirst(
    kept
      .join("\n")
      .replace(/\n{3,}/g, "\n\n")
      .trim(),
  );
}
