/**
 * Why: a talent or path changes the damage an ability prints ("zadają dodatkowo 1d6 obrażeń"), so the printed formula
 * ("1d6+1+1/20 SPT [Magia Tajemna]") gets the addition and stays a formula the sheet can count.
 * Use in: handbookUnlocks.ts. Keep out: a character's numbers (lib/formula.ts) and guesses: a value with more than one
 * formula in it is not changed.
 */
const TERM = "(?:\\d+d\\d+|\\d+\\s*\\/\\s*\\d+\\s*(?:[A-Z]{2,3}|poziomu)|\\d+)";
const FORMULA = new RegExp(
  `^\\+?${TERM}(?:\\s*[+-]\\s*${TERM})*(?![\\p{L}\\d/])`,
  "u",
);

/** "1d6" added to "1d6+1": "2d6+1". */
const withDice = (formula: string, added: string): string | undefined => {
  const dice = /^(\d+)d(\d+)$/.exec(added);
  if (!dice) return undefined;
  const [, count, sides] = dice;
  const same = new RegExp(`(^|[^\\d])(\\d+)d${sides}(?!\\d)`);
  return same.test(formula)
    ? formula.replace(
        same,
        (_, before: string, own: string) =>
          `${before}${Number(own) + Number(count)}d${sides}`,
      )
    : undefined;
};

/** "1" added to "1d6+2": "1d6+3"; a number at the end takes it in, anywhere else it follows. */
const withNumber = (formula: string, added: string): string | undefined => {
  if (!/^-?\d+$/.test(added)) return undefined;
  const last = /\s*([+-])\s*(\d+)$/.exec(formula);
  const sum = Number(added) + (last ? Number(`${last[1]}${last[2]}`) : 0);
  const rest = last ? formula.slice(0, last.index) : formula;
  return sum ? `${rest}${sum < 0 ? "" : "+"}${sum}` : rest;
};

/** The printed value with its formula changed; undefined when it holds no single formula. */
export const changedFormula = (
  printed: string,
  op: "addValue" | "setValue",
  formula: string,
): string | undefined => {
  const base = FORMULA.exec(printed)?.[0];
  if (!base) return undefined;
  const rest = printed.slice(base.length);
  // "1d6 lub 1d8", "1d6 (…1d4 za turę)": which one is meant, the text would have to say.
  if (/\d+d\d+|\d+\/\d+|\blub\b/.test(rest)) return undefined;
  return op === "setValue"
    ? `${formula}${rest}`
    : `${withDice(base, formula) ?? withNumber(base, formula) ?? `${base}+${formula}`}${rest}`;
};
