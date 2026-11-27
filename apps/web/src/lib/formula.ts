/**
 * Why: resolve handbook formulas ("4+1/15 SPT", "1d8+1/10 INT") against a character, with a per-term breakdown.
 * Use in: `components/shared/FormulaText` (the only renderer). Pure — values come from the caller.
 * Keep out: character-store access and React.
 */
import {
  ADVANCED_SHORTCUT_NAMES,
  type ShortcutToken,
} from "@/lib/shortcutText";
import { CHARACTERISTICS, CHARACTERISTIC_NAMES } from "@/types/enums";

export type FormulaValues = Partial<Record<ShortcutToken, number>>;

/** One term of a formula chain, in source order. `sign` is the operator before it. */
export type FormulaTerm =
  | { kind: "dice"; sign: 1; dice: string }
  | { kind: "constant"; sign: 1 | -1; value: number }
  | {
      kind: "stat";
      sign: 1 | -1;
      token: ShortcutToken;
      label: string;
      /** Character's value of the token. */
      base: number;
      /** Present for fractions ("1/20 STR"). */
      fraction?: { numerator: number; denominator: number };
      /** Contribution after the fraction (floored). */
      value: number;
    };

export type FormulaSegment =
  | { type: "text"; text: string }
  | {
      type: "formula";
      /** Original handbook text. */
      text: string;
      /** Resolved text, e.g. "1d8 + 3" or "13". */
      result: string;
      terms: FormulaTerm[];
    };

const TOKENS = [...CHARACTERISTICS, "MBB", "MBS", "SM", "UM"].join("|");
const TERM = `(?:\\d+\\s*\\/\\s*\\d+\\s*(?:${TOKENS})|\\d+d\\d+|\\d+(?:[.,]\\d+)?|(?:${TOKENS}))`;
// A chain of terms joined by +/-; refined below to require at least one character-dependent term.
const CHAIN = new RegExp(
  `(?<![\\p{L}\\d/])${TERM}(?:\\s*[+-]\\s*${TERM})*(?![\\p{L}\\d])`,
  "gu",
);
const TERM_SPLIT = new RegExp(`([+-])?\\s*(${TERM})`, "gu");
const FRACTION = new RegExp(`^(\\d+)\\/(\\d+)(${TOKENS})$`);
const BARE = new RegExp(`^(?:${TOKENS})$`);
const DICE = /^\d+d\d+$/;

export const tokenLabel = (token: ShortcutToken): string =>
  token in CHARACTERISTIC_NAMES
    ? CHARACTERISTIC_NAMES[token as keyof typeof CHARACTERISTIC_NAMES]
    : ADVANCED_SHORTCUT_NAMES[token as keyof typeof ADVANCED_SHORTCUT_NAMES];

const round1 = (n: number) => Math.round(n * 10) / 10;

function evalChain(
  raw: string,
  values: FormulaValues,
  standalone: boolean,
): FormulaSegment | null {
  let constant = 0;
  const dice: string[] = [];
  const terms: FormulaTerm[] = [];
  let dependent = false;
  for (const m of raw.matchAll(TERM_SPLIT)) {
    const sign = m[1] === "-" ? -1 : 1;
    const t = m[2]!.replace(/\s/g, "");
    const frac = FRACTION.exec(t);
    if (frac) {
      const token = frac[3] as ShortcutToken;
      const base = values[token];
      if (base === undefined) return null;
      const numerator = Number(frac[1]);
      const denominator = Number(frac[2]);
      const value = denominator
        ? Math.floor((numerator / denominator) * base)
        : 0;
      constant += sign * value;
      terms.push({
        kind: "stat",
        sign,
        token,
        label: tokenLabel(token),
        base,
        fraction: { numerator, denominator },
        value,
      });
      dependent = true;
    } else if (BARE.test(t)) {
      const token = t as ShortcutToken;
      const base = values[token];
      if (base === undefined) return null;
      constant += sign * base;
      terms.push({
        kind: "stat",
        sign,
        token,
        label: tokenLabel(token),
        base,
        value: base,
      });
      dependent = true;
    } else if (DICE.test(t)) {
      if (sign < 0) return null;
      dice.push(t);
      terms.push({ kind: "dice", sign: 1, dice: t });
    } else {
      const value = Number(t.replace(",", "."));
      constant += sign * value;
      terms.push({ kind: "constant", sign, value });
    }
  }
  // A bare "PER" in prose is a reference, not a formula — only resolve it as a whole field value.
  if (
    !dependent ||
    (terms.length === 1 &&
      !standalone &&
      terms[0]!.kind === "stat" &&
      !terms[0]!.fraction)
  )
    return null;
  const num = round1(constant);
  const result = dice.length
    ? `${dice.join(" + ")}${num ? (num > 0 ? ` + ${num}` : ` - ${-num}`) : ""}`
    : String(num);
  return { type: "formula", text: raw.trim(), result, terms };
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
