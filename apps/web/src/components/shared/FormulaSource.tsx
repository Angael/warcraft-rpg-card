/**
 * Why: sets a handbook formula ("3+1/20 CHA") the way a rulebook prints it: built-up fractions, even space
 * around the signs, lines broken only before a sign.
 * Use in: FormulaBreakdown (the title tab of the calculation; `Fraction` also in its rows).
 * Keep out: resolving the formula for a character (lib/formula).
 */
import { Fragment, type ReactNode } from "react";
import s from "./FormulaSource.module.css";

// A hyphen is a minus only next to a space or before a digit, never inside a word. A slash is a fraction only
// between whole numbers.
const SIGN = /\s*\+\s*|\s+[-–−]\s*|[-–−](?=\d)/u;
const PIECES = new RegExp(`(${SIGN.source})|(\\d+)\\s*/\\s*(\\d+)`, "gu");

type Term = { sign: string; parts: (string | [string, string])[] };

function termsOf(text: string): Term[] {
  const terms: Term[] = [{ sign: "", parts: [] }];
  let cursor = 0;
  for (const match of text.matchAll(PIECES)) {
    const term = terms.at(-1)!;
    const before = text.slice(cursor, match.index);
    if (before) term.parts.push(before);
    if (match[1])
      terms.push({ sign: match[1].trim() === "+" ? "+" : "−", parts: [] });
    else term.parts.push([match[2]!, match[3]!]);
    cursor = match.index + match[0].length;
  }
  const rest = text.slice(cursor);
  if (rest) terms.at(-1)!.parts.push(rest);
  return terms.filter((term) => term.sign || term.parts.length > 0);
}

/** A built-up fraction, sized by the text around it. */
export function Fraction({
  numerator,
  denominator,
}: {
  numerator: ReactNode;
  denominator: ReactNode;
}) {
  return (
    <span className={s.fraction}>
      <span>{numerator}</span>
      <span className={s.slash}>/</span>
      <span className={s.denominator}>{denominator}</span>
    </span>
  );
}

export function FormulaSource({ text }: { text: string }) {
  return (
    <span className={s.formula}>
      {termsOf(text).map((term, i) => (
        <Fragment key={i}>
          {i > 0 ? " " : null}
          <span className={s.term}>
            {term.sign ? <span className={s.sign}>{term.sign} </span> : null}
            {term.parts.map((part, j) =>
              typeof part === "string" ? (
                <Fragment key={j}>{part}</Fragment>
              ) : (
                <Fraction key={j} numerator={part[0]} denominator={part[1]} />
              ),
            )}
          </span>
        </Fragment>
      ))}
    </span>
  );
}
