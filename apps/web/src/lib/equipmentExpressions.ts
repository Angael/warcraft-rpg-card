/**
 * Why: parse explicit effects separately from calculations in prose.
 * Use in: backpack and weapon note tokenization and engine evaluation.
 */
import {
  CHARACTERISTICS,
  CHARACTERISTIC_NAMES,
  type Characteristic,
} from "@/types/enums";
import type { FormulaValues } from "./formula";
import { SKILL_REFERENCES } from "./skillReferenceData";

export type EquipmentKey =
  | Characteristic
  | "UM"
  | "all"
  | "criticalChance"
  | "speed"
  | "movement"
  | "charge"
  | "run"
  | "armor"
  | "resistance"
  | "health"
  | "energy"
  | "stamina"
  | "destinyPoints"
  | `skill:${string}`;
const fold = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replaceAll("ł", "l");
const names = new Map<string, EquipmentKey>();
function add(key: EquipmentKey, forms: string) {
  for (const form of forms.split("|")) names.set(fold(form), key);
}
for (const stat of CHARACTERISTICS)
  add(stat, `${stat}|${CHARACTERISTIC_NAMES[stat]}`);
add("STR", "siła|siły|siłę|siłą|sile");
add("SPT", "duch|ducha|duchem|duchowi|duchu|spirit");
add("STA", "żywotność|żywotności|żywotnością");
add("AGY", "zręczność|zręczności|zręcznością|zwinność|zwinności|zwinnością");
add("CHA", "charyzma|charyzmy|charyzmie|charyzmą|charyzmę");
add(
  "INT",
  "inteligencji|inteligencją|inteligencję|intelekt|intelektu|intelektem|intelekcie|intelektowi",
);
add("PER", "percepcja|percepcji|percepcję|percepcją");
add("WS", "walki wręcz|walce wręcz|walką wręcz");
add("BS", "strzelectwa|strzelectwie|strzelectwem");
add("UM", "UM|umiejętności magicznych|umiejętności magiczne");
add(
  "speed",
  "szybkość|szybkości|szybkością|inicjatywa|inicjatywy|inicjatywę|inicjatywą|inicjatywie",
);
add("movement", "ruch|ruchu|ruchem|ruchowi");
add("charge", "szarża|szarży|szarżą|szarżę");
add("run", "bieg|biegu|biegiem|biegowi");
add("armor", "pancerz|pancerza|pancerzem|pancerzu|pancerzowi");
add(
  "resistance",
  "odporność na magię|odporności na magię|odpornością na magię|odporności magicznej",
);
add(
  "all",
  "wszystkich cech|wszystkich statystyk|wszystkie cechy|wszystkie statystyki",
);
add(
  "criticalChance",
  "szansy na trafienie krytyczne|szansa na trafienie krytyczne",
);
add("health", "życie|życia|maksymalnego życia|maksymalne życie|max życia");
add(
  "energy",
  "energia|energii|maksymalnej energii|maksymalna energia|max energii",
);
add(
  "stamina",
  "kondycja|kondycji|maksymalnej kondycji|maksymalna kondycja|max kondycji",
);
add(
  "destinyPoints",
  "punkty przeznaczenia|punktów przeznaczenia|punkt przeznaczenia",
);
const declined: Record<string, string> = {
  akrobatyka: "akrobatyki|akrobatyce|akrobatyką|akrobatykę",
  atletyka: "atletyki|atletyce|atletyką|atletykę",
  mistycyzm: "mistycyzmu|mistycyzmowi|mistycyzmem|mistycyzmie",
  parada: "parady|paradzie|paradą|paradę",
  unik: "uniku|unikiem|unikowi",
  koncentracja: "koncentracji|koncentrację|koncentracją",
  wytrzymalosc: "wytrzymałości|wytrzymałością",
  spostrzegawczosc: "spostrzegawczości|spostrzegawczością",
  sztuka_przetrwania:
    "sztuki przetrwania|sztuką przetrwania|sztuce przetrwania",
  wiedza_o_swiecie: "wiedzy o świecie|wiedzą o świecie",
  pierwsza_pomoc_medycyna: "pierwszej pomocy|medycyny|medycynie|medycyną",
  przekonywanie_dyplomacja: "dyplomacji|dyplomacją",
  zegluga_nawigacja: "żeglugi|żeglugą|nawigacji|nawigacją",
  odgrywanie_wystepy: "występów|występami",
  sztuki_walki: "sztuk walki|sztukami walki",
};
for (const skill of SKILL_REFERENCES) {
  if (!skill.characteristics.length) continue;
  const key = skill.id as EquipmentKey;
  add(key, skill.name);
  for (const name of skill.name.split(" & ")) {
    add(key, name);
    const [first, ...rest] = name.split(" ");
    if (first?.endsWith("ie") || first?.endsWith("wo"))
      for (const ending of ["a", "u", "em"])
        add(key, [first.slice(0, -1) + ending, ...rest].join(" "));
  }
  const forms = declined[key.slice(6)];
  if (forms) add(key, forms);
}
const targetPattern = new RegExp(
  `^(?:do[ \\t]+)?(?:szansy na[ \\t]+)?[„\"”]?(${[...names.keys()].sort((a, b) => b.length - a.length).join("|")})[\"”]?(?![a-z0-9])`,
  "u",
);
const stats = new Set<string>(CHARACTERISTICS);
export type Expression = {
  refs: Characteristic[];
  evaluate: (values: FormulaValues) => number;
};
// Recursive descent, bounded before descent even for unfinished text pasted from a book.
export function expression(source: string): Expression | null {
  const tokens =
    source.replaceAll("−", "-").match(/\d+(?:[.,]\d+)?|[A-Za-z]+|[^\s]/g) ?? [];
  if (tokens.length > 80) return null;
  let i = 0;
  const refs = new Set<Characteristic>();
  type Term = Expression["evaluate"];
  function atom(): Term {
    const t = tokens[i++];
    if (t === "+" || t === "-") {
      const operand = atom();
      return (v) => (t === "-" ? -1 : 1) * operand(v);
    }
    if (t === "(") {
      const inner = sum();
      if (tokens[i++] !== ")") throw Error();
      return inner;
    }
    if (!t) throw Error();
    const key = t.toUpperCase() as Characteristic;
    if (stats.has(key)) {
      refs.add(key);
      return (v) => v[key] ?? 0;
    }
    const n = Number(t.replace(",", "."));
    if (!Number.isFinite(n)) throw Error();
    return () => n;
  }
  function product(): Term {
    let left = atom();
    while (tokens[i] === "*" || tokens[i] === "/") {
      const op = tokens[i++];
      const right = atom();
      const prev = left;
      left = (v) => (op === "*" ? prev(v) * right(v) : prev(v) / right(v));
    }
    return left;
  }
  function sum(): Term {
    let left = product();
    while (tokens[i] === "+" || tokens[i] === "-") {
      const op = tokens[i++];
      const right = product();
      const prev = left;
      left = (v) => (op === "+" ? prev(v) + right(v) : prev(v) - right(v));
    }
    return left;
  }
  try {
    const evaluate = sum();
    return i === tokens.length ? { refs: [...refs], evaluate } : null;
  } catch {
    return null;
  }
}
export function* explicitEffects(text: string, values: FormulaValues) {
  let end = 0;
  for (const m of text.matchAll(
    /(?<![\p{L}\d/*])([+−-])(?=[ \t]*(?:\d|\(|[A-Za-z]))/gu,
  )) {
    const start = m.index;
    if (
      start < end ||
      /(?:STR|STA|INT|SPT|AGY|CHA|PER|WS|BS|UM)[ \t]*$/.test(
        text.slice(Math.max(0, start - 12), start),
      )
    )
      continue;
    const part = text.slice(start, start + 200).split(/[\r\n]/)[0]!;
    const vector =
      /^([+−-]\d+)\s*\/\s*([+−-]\d+)\s*\/\s*([+−-]\d+)(?![\d/])/.exec(part);
    if (vector) {
      const amounts = vector.slice(1).map((s) => Number(s.replace("−", "-")));
      if (!amounts.every(Number.isSafeInteger)) continue;
      end = start + vector[0].length;
      yield {
        start,
        end,
        token: "movement" as const,
        amount: amounts[0]!,
        amounts,
        label: vector[0],
      };
      continue;
    }
    // Consume arithmetic up to a named destination. 1/10 SPT is a fraction of SPT.
    const prefix =
      /^[+−-][ \t]*(?:\d+(?:[.,]\d+)?|[()+−*/-]|(?:STR|STA|INT|SPT|AGY|CHA|PER|WS|BS)(?=[ \t]*[)+−*/-])|[ \t])+/i.exec(
        part,
      )?.[0];
    if (!prefix) continue;
    const target = targetPattern.exec(fold(part.slice(prefix.length)));
    if (!target) continue;
    const token = names.get(target[1]!)!;
    const raw = prefix.trim();
    if (/^.[ \t]*\d+[ \t]*\/[ \t]*\d+$/.test(raw) && stats.has(token)) continue;
    const parsed = expression(raw);
    if (!parsed) continue;
    const value = parsed.evaluate(values);
    const amount =
      token === "armor" || token === "resistance" ? value : Math.trunc(value);
    end = start + prefix.length + target[0].length;
    yield {
      start,
      end,
      token,
      amount,
      label: text.slice(start, end),
      ...(parsed.refs.length ? { formula: raw } : {}),
    };
  }
}

/** Standalone arithmetic has no destination. Leave handbook dice and simple fractions to resolveFormulas. */
export function* calculations(text: string, values: FormulaValues) {
  const pattern =
    /(?<![\p{L}\d*/])(?:[+−-][ \t]*)?(?:\(|STR|STA|INT|SPT|AGY|CHA|PER|WS|BS|\d+)(?:[ \t]*(?:\d+(?:[.,]\d+)?|[()+−*/-]|STR|STA|INT|SPT|AGY|CHA|PER|WS|BS))+/gu;
  for (const match of text.matchAll(pattern)) {
    const raw = match[0].trimEnd();
    if (
      !/[(*]/.test(raw) &&
      !/^.[ \t]*(STR|STA|INT|SPT|AGY|CHA|PER|WS|BS)\s*\//.test(raw)
    )
      continue;
    const calc = expression(raw);
    if (!calc?.refs.length) continue;
    const n = calc.evaluate(values);
    if (!Number.isFinite(n)) continue;
    yield {
      start: match.index,
      end: match.index + raw.length,
      kind: "formula" as const,
      segment: {
        type: "formula" as const,
        text: raw,
        result: String(Math.trunc(n)),
        terms: [
          {
            kind: "raw" as const,
            sign: 1 as const,
            text: raw.replace(/[A-Z]+/g, (k) =>
              String(values[k as Characteristic] ?? k),
            ),
          },
        ],
      },
    };
  }
}
