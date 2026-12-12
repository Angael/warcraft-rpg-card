/**
 * Why: resolve handbook formulas ("4+1/15 SPT", "1d8+1/10 INT") against a character, with a per-term breakdown; ability "Szansa:" lines can take extra chance bonuses (a talent's "+5 to every Oręż ability"), added only there, never to the general UM/skill values.
 * Use in: `components/shared/FormulaText` (the only renderer). Pure — values come from the caller.
 * Keep out: character-store access and React.
 */
import { roundDown } from "@/lib/calculations";
import {
  ADVANCED_SHORTCUT_NAMES,
  type ShortcutToken,
} from "@/lib/shortcutText";
import { CHARACTERISTICS, CHARACTERISTIC_NAMES } from "@/types/enums";

export type FormulaValues = Partial<Record<ShortcutToken, number>> & {
  /** Success chance of each skill with one tested characteristic, by name ("Ukrycie + 10"). */
  skillChances?: Readonly<Record<string, number>>;
};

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
      /** Contribution after the fraction (2 decimals for display; only the whole sum is rounded down). */
      value: number;
    }
  /** A named flat bonus added by the caller (ability chance bonuses). */
  | {
      kind: "bonus";
      sign: 1 | -1;
      label: string;
      value: number;
      /** From a combat state or a scoped passive (shown in the info tone). */
      combat?: true;
    }
  /** A base the parser can't evaluate ("Ukrycie + 10"), kept verbatim. */
  | { kind: "raw"; sign: 1; text: string };

/** A flat bonus to an ability's success chance, with what gives it (for the tooltip). */
export interface ChanceBonus {
  label: string;
  amount: number;
  /** From a combat state or a scoped passive, not the number's own formula. */
  combat?: true;
}

/** Whether a resolved formula holds a combat bonus (an active state, a scoped passive). */
export const hasCombatTerm = (segment: { terms: readonly FormulaTerm[] }) =>
  segment.terms.some((term) => term.kind === "bonus" && term.combat);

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
// "1/5 poziomu": the character's level, unless the text says it is the target's ("poziomu celu").
const LEVEL = "[Pp]oziomu(?!\\s*(?:celu|wroga|przeciwnika|istoty))";
// "60+poziom": the whole level.
const WHOLE_LEVEL =
  "[Pp]oziom(?!\\p{L})(?!\\s*(?:celu|wroga|przeciwnika|istoty))";
// A plain number must not be the numerator of a fraction the parser doesn't know ("… + 1/10 wagi").
const NUMBER = "\\d+(?:[.,]\\d+)?(?!\\/\\d+\\s*\\p{L})";
const TERM = `(?:\\d+\\s*\\/\\s*\\d+\\s*(?:${TOKENS}|${LEVEL})|\\d+d\\d+|${NUMBER}|${WHOLE_LEVEL}|(?:${TOKENS}))`;
// A chain of terms joined by +/-; refined below to require at least one character-dependent term.
const CHAIN = new RegExp(
  `(?<![\\p{L}\\d/])${TERM}(?:\\s*[+-]\\s*${TERM})*(?![\\p{L}\\d])`,
  "gu",
);
const TERM_SPLIT = new RegExp(`([+-])?\\s*(${TERM})`, "gu");
const FRACTION = new RegExp(`^(\\d+)\\/(\\d+)(${TOKENS}|[Pp]oziomu)$`);
const BARE = new RegExp(`^(?:${TOKENS}|[Pp]oziom)$`);
const DICE = /^\d+d\d+$/;

export const tokenLabel = (token: ShortcutToken): string =>
  token in CHARACTERISTIC_NAMES
    ? CHARACTERISTIC_NAMES[token as keyof typeof CHARACTERISTIC_NAMES]
    : ADVANCED_SHORTCUT_NAMES[token as keyof typeof ADVANCED_SHORTCUT_NAMES];

function evalChain(
  raw: string,
  values: FormulaValues,
  standalone: boolean,
  /** A value already known (a skill's chance) the chain adds to. */
  lead?: { label: string; value: number },
): Extract<FormulaSegment, { type: "formula" }> | null {
  let constant = lead?.value ?? 0;
  const dice: string[] = [];
  const terms: FormulaTerm[] = lead
    ? [{ kind: "bonus", sign: 1, ...lead }]
    : [];
  let dependent = Boolean(lead);
  for (const m of raw.matchAll(TERM_SPLIT)) {
    const sign = m[1] === "-" ? -1 : 1;
    const t = m[2]!.replace(/\s/g, "");
    const frac = FRACTION.exec(t);
    if (frac) {
      const token = (
        /^poziomu$/i.test(frac[3]!) ? "LVL" : frac[3]
      ) as ShortcutToken;
      const base = values[token];
      if (base === undefined) return null;
      const numerator = Number(frac[1]);
      const denominator = Number(frac[2]);
      const exact = denominator ? (numerator * base) / denominator : 0;
      const value = Math.round(exact * 100) / 100;
      constant += sign * exact;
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
      const token = (/^poziom$/i.test(t) ? "LVL" : t) as ShortcutToken;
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
  const num = roundDown(constant);
  const result = dice.length
    ? `${dice.join(" + ")}${num ? (num > 0 ? ` + ${num}` : ` - ${-num}`) : ""}`
    : String(num);
  return { type: "formula", text: raw.trim(), result, terms };
}

/**
 * "Szansa: UM + 10" in an ability description, at a line start or inside a paragraph (players'
 * own descriptions often run everything together); "pewne"/"pewna" (certain) takes no bonus.
 */
const CHANCE_LINE = /(?<=^|[\s.;,])([ \t]*Szansa[ \t]*:[ \t]*)(.+)$/gmu;
const CERTAIN = /^pewn/i;

/** "Ukrycie + 10", "„Sztuki Walki” +10", "Pierwsza Pomoc & Medycyna + 20": a skill, then a chain. */
const SKILL_CHANCE =
  /^(?:umiejętność\s+)?[„"”]?(\p{Lu}[\p{L} &]*\p{L})[”"]?\s*(?:([+-].*))?$/u;

const skillNameKey = (name: string) =>
  name
    .replace(/\s*&\s*/g, " i ")
    .trim()
    .toLocaleLowerCase("pl");

/** A chance based on a skill, when the character's chance in that skill is one number. */
function skillChanceSegment(
  value: string,
  values: FormulaValues,
): Extract<FormulaSegment, { type: "formula" }> | null {
  const match = SKILL_CHANCE.exec(value.trim());
  if (!match || !values.skillChances) return null;
  const key = skillNameKey(match[1]!);
  const [label, chance] =
    Object.entries(values.skillChances).find(
      ([name]) => skillNameKey(name) === key,
    ) ?? [];
  if (label === undefined || chance === undefined) return null;
  const rest = match[2] ?? "";
  CHAIN.lastIndex = 0;
  const readable = CHAIN.exec(`0${rest}`)?.[0] === `0${rest}`;
  CHAIN.lastIndex = 0;
  if (!readable) return null;
  const segment = evalChain(rest, values, true, { label, value: chance });
  return segment && { ...segment, text: value.trim() };
}

const signedNumber = (n: number) => (n < 0 ? ` - ${-n}` : ` + ${n}`);

/**
 * The chance value with the bonuses added: the leading formula chain resolved when possible
 * ("UM + 10" → number), else the raw text plus the bonuses ("Ukrycie + 10" → "Ukrycie + 10 + 5").
 * Returns the formula segment and the rest of the line (a trailing remark stays text).
 */
function chanceSegment(
  value: string,
  values: FormulaValues,
  bonuses: readonly ChanceBonus[],
): { segment: Extract<FormulaSegment, { type: "formula" }>; rest: string } {
  const normalized = value.replace(/[–—]/g, "-");
  const bonusTerms: FormulaTerm[] = bonuses.map((bonus) => ({
    kind: "bonus",
    sign: bonus.amount < 0 ? -1 : 1,
    label: bonus.label,
    value: Math.abs(bonus.amount),
    ...(bonus.combat ? { combat: true as const } : {}),
  }));
  const bonusTotal = bonuses.reduce((sum, bonus) => sum + bonus.amount, 0);
  // CHAIN is global and shared with matchAll (which copies lastIndex): reset after use.
  CHAIN.lastIndex = 0;
  const lead = CHAIN.exec(normalized);
  CHAIN.lastIndex = 0;
  if (lead && lead.index === 0) {
    const resolved = evalChain(lead[0], values, true);
    if (
      resolved?.type === "formula" &&
      !resolved.terms.some((term) => term.kind === "dice")
    ) {
      const total = roundDown(Number(resolved.result) + bonusTotal);
      return {
        segment: {
          type: "formula",
          text: value.slice(0, lead[0].length).trim(),
          result: String(total),
          terms: [...resolved.terms, ...bonusTerms],
        },
        rest: value.slice(lead[0].length),
      };
    }
  }
  const skill = skillChanceSegment(normalized, values);
  if (skill)
    return {
      segment: {
        ...skill,
        text: value.trim(),
        result: String(roundDown(Number(skill.result) + bonusTotal)),
        terms: [...skill.terms, ...bonusTerms],
      },
      rest: "",
    };
  const raw = value.trim();
  return {
    segment: {
      type: "formula",
      text: raw,
      result: `${raw}${signedNumber(bonusTotal)}`,
      terms: [{ kind: "raw", sign: 1, text: raw }, ...bonusTerms],
    },
    rest: "",
  };
}

/**
 * A whole "Szansa" value (an ability card's stat row): the chance bonuses added like on a
 * "Szansa:" line in prose; "pewne" takes none.
 */
export function resolveChance(
  value: string,
  values: FormulaValues,
  chanceBonuses: readonly ChanceBonus[] = [],
): FormulaSegment[] {
  const bonuses = chanceBonuses.filter((bonus) => bonus.amount !== 0);
  if (!bonuses.length || CERTAIN.test(value.trim())) {
    const skill = skillChanceSegment(value.replace(/[–—]/g, "-"), values);
    return skill
      ? [{ ...skill, text: value.trim() }]
      : resolveFormulas(value, values, true);
  }
  const { segment, rest } = chanceSegment(value, values, bonuses);
  return rest ? [segment, ...resolveFormulas(rest, values)] : [segment];
}

/**
 * Splits text into plain runs and resolved formulas. `standalone`: the text is a whole stat value.
 * `chanceBonuses`: added to every "Szansa:" line (an ability card's success chance).
 */
export function resolveFormulas(
  text: string,
  values: FormulaValues,
  standalone = false,
  chanceBonuses: readonly ChanceBonus[] = [],
): FormulaSegment[] {
  const bonuses = chanceBonuses.filter((bonus) => bonus.amount !== 0);
  if (bonuses.length) {
    const out: FormulaSegment[] = [];
    let pos = 0;
    for (const m of text.matchAll(CHANCE_LINE)) {
      const value = m[2]!;
      if (CERTAIN.test(value.trim())) continue;
      const start = m.index + m[1]!.length;
      out.push(...resolveFormulas(text.slice(pos, start), values, standalone));
      const { segment, rest } = chanceSegment(value, values, bonuses);
      out.push(segment);
      if (rest) out.push(...resolveFormulas(rest, values));
      pos = start + value.length;
    }
    if (pos > 0) {
      out.push(...resolveFormulas(text.slice(pos), values, standalone));
      return out.filter((seg) => seg.type !== "text" || seg.text.length > 0);
    }
  }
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
