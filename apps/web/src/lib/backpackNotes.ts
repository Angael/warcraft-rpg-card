/**
 * Why: one tokenizer for what the sheet can read in item descriptions: weights ("0,5 j"), formulas ("1/10 INT", "INT/15", a bare "STR") and bonuses ("+7 INT").
 * Use in: the inventory, WeaponsTile, domain/character/gear.ts and gearEffects.ts. Pure: character values come from the caller.
 * Keep out: React and the general handbook formula grammar (`lib/formula`).
 */
import { roundDown } from "@/lib/calculations";
import {
  type FormulaSegment,
  type FormulaValues,
  resolveChance,
  resolveFormulas,
  tokenLabel,
} from "@/lib/formula";
import type { ShortcutToken } from "@/lib/shortcutText";
import { CHARACTERISTICS } from "@/types/enums";
import {
  type EquipmentKey,
  calculations,
  explicitEffects,
} from "./equipmentExpressions";

type FormulaResult = Extract<FormulaSegment, { type: "formula" }>;

export type BackpackToken = { start: number; end: number } & (
  | { kind: "weight"; weight: number }
  /** A value computed for this character ("1/10 INT", "INT/15", "STR"). */
  | { kind: "formula"; segment: FormulaResult }
  /** An item bonus to a stat ("+7 INT"): named, not computed. */
  | {
      kind: "bonus";
      amount: number;
      token: ShortcutToken | EquipmentKey;
      formula?: string;
      amounts?: number[];
      label: string;
    }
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

/** Keep the tested stat or skill readable when displaying a roll in prose. */
export function equipmentResult(segment: FormulaResult) {
  const { text, result } = segment;
  const skill = /^(koncentracj[ęai])/iu.exec(text);
  if (skill) return `${skill[1]} (${result})`;
  if (/^[A-Z]+(?:\s*[+-]\s*\d+)?$/.test(text)) return `${text} (${result})`;
  return result;
}

// Reserve complete phrases before parsing arithmetic: a radius isn't carried weight,
// and an opponent's roll must not borrow this character's skill chance.
const PHRASE =
  /(?<![\p{L}\d])(?<skill>koncentracj[ęai])[ \t]*[+-][ \t]*\d+(?![\p{L}\d])/giu;
const DISTANCE =
  /(?:zasięgu|obrębie|promieniu|odległości|dystansie|zasięg|odległość|dystans)\s*:?\s*(?:do\s*)?$/iu;

export function parseBackpackNotes(
  notes: string,
  values: FormulaValues | null,
): BackpackToken[] {
  const out: BackpackToken[] = [];
  let cursor = 0;
  function flush(end: number) {
    for (const line of notes.slice(cursor, end).matchAll(/[^\n\r]+/g)) {
      const base = cursor + line.index;
      let pos = 0;
      if (values)
        for (const calc of calculations(line[0], values)) {
          out.push(
            ...statTokens(line[0].slice(pos, calc.start), base + pos, values),
            { ...calc, start: base + calc.start, end: base + calc.end },
          );
          pos = calc.end;
        }
      out.push(...statTokens(line[0].slice(pos), base + pos, values));
    }
  }
  const effects = [...explicitEffects(notes, values ?? {})];
  const matches = [
    ...effects.map((effect) => ({ index: effect.start, effect })),
    ...notes.matchAll(WEIGHT),
    ...notes.matchAll(PHRASE),
  ].sort((a, b) => a.index - b.index);
  for (const match of matches) {
    const start = match.index;
    if (start < cursor) continue;
    if ("effect" in match) {
      flush(start);
      cursor = match.effect.end;
      out.push({ kind: "bonus", ...match.effect });
      continue;
    }
    const end = start + match[0].length;
    flush(start);
    cursor = end;
    if (match.groups?.skill) {
      if (
        !values ||
        /(?:przeciw|przeciwko)\s*$/iu.test(notes.slice(0, start)) ||
        /^\s*\((?:wrog|cel|przeciwnik)/iu.test(notes.slice(end))
      )
        continue;
      const [segment] = resolveChance(
        `Koncentracja${match[0].slice(match.groups.skill.length)}`,
        values,
      );
      if (segment?.type === "formula")
        out.push({
          kind: "formula",
          start,
          end,
          segment: { ...segment, text: match[0] },
        });
    } else if (!DISTANCE.test(notes.slice(Math.max(0, start - 50), start))) {
      const weight = parseNumber(match[1]!);
      if (Number.isFinite(weight))
        out.push({ kind: "weight", start, end, weight });
    }
  }
  flush(notes.length);
  return out.sort((a, b) => a.start - b.start);
}
