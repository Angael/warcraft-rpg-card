/**
 * Why: resolve handbook formulas ("4+1/15 SPT", "UM + 10", "1d8+1/10 INT") against the selected character,
 * so wiki pages show that character's actual numbers.
 * Use in: wiki text/stat rendering (via `FormulaText`). Pure — the character values come from the caller.
 * Keep out: character-store access and React; sheet-side rendering uses `ShortcutAwareText`.
 */
import type { ShortcutToken } from "@/lib/shortcutText";
import { CHARACTERISTICS } from "@/types/enums";

export type FormulaValues = Partial<Record<ShortcutToken, number>>;

export type FormulaSegment =
  | { type: "text"; text: string }
  | {
      type: "formula";
      /** Original handbook text. */
      text: string;
      /** Resolved text, e.g. "1d8 + 3" or "13". */
      result: string;
      /** Per-term breakdown, e.g. ["1/15 SPT (45) = 3"]. */
      parts: string[];
    };

const TOKENS = [...CHARACTERISTICS, "MBB", "MBS", "SM", "UM"].join("|");
const TERM = `(?:\\d+\\s*\\/\\s*\\d+\\s*(?:${TOKENS})|\\d+d\\d+|\\d+(?:[.,]\\d+)?|(?:${TOKENS}))`;
// A chain of terms joined by +/-; refined below to require at least one character-dependent term.
const CHAIN = new RegExp(
  `(?<![\\p{L}\\d/])${TERM}(?:\\s*[+-]\\s*${TERM})*(?![\\p{L}\\d])`,
  "gu",
);
const TERM_SPLIT = new RegExp(`([+-])?\\s*(${TERM})`, "gu");
const FRACTION = new RegExp(`^(\\d+)\\s*\\/\\s*(\\d+)\\s*(${TOKENS})$`);
const BARE = new RegExp(`^(?:${TOKENS})$`);
const DICE = /^\d+d\d+$/;

function evalChain(
  raw: string,
  values: FormulaValues,
  standalone: boolean,
): FormulaSegment | null {
  let constant = 0;
  const dice: string[] = [];
  const parts: string[] = [];
  let dependent = false;
  let terms = 0;
  for (const m of raw.matchAll(TERM_SPLIT)) {
    const sign = m[1] === "-" ? -1 : 1;
    const t = m[2]!.replace(/\s+/g, " ");
    terms++;
    const frac = FRACTION.exec(t.replace(/\s/g, ""));
    if (frac) {
      const v = values[frac[3] as ShortcutToken];
      if (v === undefined) return null;
      const d = Number(frac[2]);
      const r = d ? Math.floor((Number(frac[1]) / d) * v) : 0;
      constant += sign * r;
      parts.push(`${frac[1]}/${frac[2]} ${frac[3]} (${v}) = ${r}`);
      dependent = true;
    } else if (BARE.test(t)) {
      const v = values[t as ShortcutToken];
      if (v === undefined) return null;
      constant += sign * v;
      parts.push(`${t} = ${v}`);
      dependent = true;
    } else if (DICE.test(t)) {
      if (sign < 0) return null;
      dice.push(t);
    } else constant += sign * Number(t.replace(",", "."));
  }
  // A bare "PER" in prose is a reference, not a formula — only resolve it as a whole field value.
  if (
    !dependent ||
    (terms === 1 && !standalone && !FRACTION.test(raw.replace(/\s/g, "")))
  )
    return null;
  const num = Math.round(constant * 10) / 10;
  const result = dice.length
    ? `${dice.join(" + ")}${num ? (num > 0 ? ` + ${num}` : ` - ${-num}`) : ""}`
    : String(num);
  return { type: "formula", text: raw, result, parts };
}

/** Splits text into plain runs and resolved formulas. `standalone`: the text is a whole stat value. */
export function resolveFormulas(
  text: string,
  values: FormulaValues,
  standalone = false,
): FormulaSegment[] {
  const out: FormulaSegment[] = [];
  let pos = 0;
  for (const m of text.matchAll(CHAIN)) {
    const seg = evalChain(
      m[0],
      values,
      standalone && m[0].trim() === text.trim(),
    );
    if (!seg) continue;
    if (m.index > pos)
      out.push({ type: "text", text: text.slice(pos, m.index) });
    out.push(seg);
    pos = m.index + m[0].length;
  }
  if (pos < text.length) out.push({ type: "text", text: text.slice(pos) });
  return out;
}
