/**
 * Why: players write things the sheet can read in the free-text backpack: weights ("0,5 j", counted in the load), formulas ("1/10 INT", "INT/15", a bare "STR") and item bonuses ("+7 INT"); one tokenizer, so what the backpack highlights is exactly what the load bar counts.
 * Use in: InventoryTile (highlights) and LoadTile (weight sum). Pure: character values come from the caller.
 * Keep out: React and the general handbook formula grammar (`lib/formula`).
 */
import { roundDown } from "@/lib/calculations";
import {
  type FormulaSegment,
  type FormulaValues,
  resolveFormulas,
  tokenLabel,
} from "@/lib/formula";
import type { ShortcutToken } from "@/lib/shortcutText";
import { CHARACTERISTICS } from "@/types/enums";

type FormulaResult = Extract<FormulaSegment, { type: "formula" }>;

export type BackpackToken = { start: number; end: number } & (
  | { kind: "weight"; weight: number }
  /** A value computed for this character ("1/10 INT", "INT/15", "STR"). */
  | { kind: "formula"; segment: FormulaResult }
  /** An item bonus to a stat ("+7 INT"): named, not computed. */
  | { kind: "bonus"; amount: number; token: ShortcutToken; label: string }
);

// "2j", "0,5 j.", "1 J", "0,5 jednostki", "1 jedn.": a number, then the load unit as a whole word.
const WEIGHT =
  /(?<![\p{L}\d.,])(\d+(?:[.,]\d+)?)\s*(?:j|jedn(?:ost\p{L}*)?)(?!\p{L})/giu;

const TOKENS = [...CHARACTERISTICS, "MBB", "MBS", "SM", "UM"].join("|");
// What the handbook formula grammar leaves alone: "+7 INT" (a bonus), "INT/15", a bare "STR".
const EXTRA = new RegExp(
  `(?<![\\p{L}\\d/])(?:(?:([+-])[ \\t]*)?(\\d+)[ \\t]*(${TOKENS})|(${TOKENS})\\s*\\/\\s*(\\d+)|(${TOKENS}))(?![\\p{L}\\d])`,
  "gu",
);

const parseNumber = (raw: string) => Number(raw.replace(",", "."));

function statSegment(
  text: string,
  token: ShortcutToken,
  base: number,
  denominator?: number,
): FormulaResult {
  const exact = denominator ? base / denominator : base;
  return {
    type: "formula",
    text,
    result: String(roundDown(exact)),
    terms: [
      {
        kind: "stat",
        sign: 1,
        token,
        label: tokenLabel(token),
        base,
        fraction: denominator ? { numerator: 1, denominator } : undefined,
        value: Math.round(exact * 100) / 100,
      },
    ],
  };
}

/** Stat references in a run of text with no weights in it; `offset` is the run's place in the notes. */
function statTokens(
  run: string,
  offset: number,
  values: FormulaValues | null,
): BackpackToken[] {
  const out: BackpackToken[] = [];
  // Handbook formulas first ("6+1/10 INT"), then what they leave in between.
  const runs: { text: string; at: number }[] = [];
  let cursor = 0;
  for (const seg of values ? resolveFormulas(run, values) : []) {
    if (seg.type === "text") continue;
    const at = run.indexOf(seg.text, cursor);
    if (at < 0) continue;
    runs.push({ text: run.slice(cursor, at), at: cursor });
    out.push({
      kind: "formula",
      start: offset + at,
      end: offset + at + seg.text.length,
      segment: seg,
    });
    cursor = at + seg.text.length;
  }
  runs.push({ text: run.slice(cursor), at: cursor });

  for (const part of runs) {
    for (const m of part.text.matchAll(EXTRA)) {
      const start = offset + part.at + m.index;
      const end = start + m[0].length;
      if (m[3]) {
        const token = m[3] as ShortcutToken;
        out.push({
          kind: "bonus",
          start,
          end,
          amount: (m[1] === "-" ? -1 : 1) * Number(m[2]),
          token,
          label: tokenLabel(token),
        });
        continue;
      }
      const token = (m[4] ?? m[6]) as ShortcutToken;
      const base = values?.[token];
      if (base === undefined) continue;
      const denominator = m[5] ? Number(m[5]) : undefined;
      if (denominator === 0) continue;
      out.push({
        kind: "formula",
        start,
        end,
        segment: statSegment(m[0], token, base, denominator),
      });
    }
  }
  return out;
}

/**
 * Everything the sheet reads in the backpack notes, in text order, never overlapping.
 * `values` null (no created character): only weights and bonuses.
 */
export function parseBackpackNotes(
  notes: string,
  values: FormulaValues | null,
): BackpackToken[] {
  const out: BackpackToken[] = [];
  let cursor = 0;
  for (const m of notes.matchAll(WEIGHT)) {
    out.push(...statTokens(notes.slice(cursor, m.index), cursor, values));
    const weight = parseNumber(m[1]!);
    if (Number.isFinite(weight))
      out.push({
        kind: "weight",
        start: m.index,
        end: m.index + m[0].length,
        weight,
      });
    cursor = m.index + m[0].length;
  }
  out.push(...statTokens(notes.slice(cursor), cursor, values));
  return out.sort((a, b) => a.start - b.start);
}

/** The load of everything weighed in the notes, to one decimal (rounded down). */
export const sumInventoryWeightsFromNotes = (notes: string): number => {
  let total = 0;
  for (const token of parseBackpackNotes(notes, null))
    if (token.kind === "weight") total += token.weight;
  return Math.floor(total * 10 + 1e-9) / 10;
};
