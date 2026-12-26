/**
 * Why: the one renderer for handbook formulas ("1/20 STR", "1d8+1/10 INT", "UM + 10"). Replaces each
 * formula with the active character's number and explains it in a tooltip, term by term.
 * Use in: any handbook-derived text — wiki entries, ability cards, talents, weapons, alchemy.
 * Renders text unchanged when no created character is active (or `values` is null), and for a GM running a campaign:
 * there is no character to work it out for (gmPlace).
 * Ability cards pass `chanceBonuses` (book-wide talent bonuses): they are added to the "Szansa:"
 * line only, and listed in its tooltip.
 * Keep out: parsing/maths (`lib/formula`).
 */
import { useGmPlaceStore } from "@/campaign/gmPlace";
import { formulaValuesOf } from "@/domain/character/formulaValues";
import {
  type ChanceBonus,
  type FormulaSegment,
  type FormulaTerm,
  type FormulaValues,
  resolveChance,
  resolveFormulas,
} from "@/lib/formula";
import { useCharacterStore } from "@/store/characterStore";
import { Tooltip, TooltipAbove } from "@/ui";
import { Fragment, type ReactNode, memo, useMemo } from "react";
import { FormulaSource, Fraction } from "./FormulaSource";
import s from "./FormulaText.module.css";

/** Character values for formulas, or null when no created character is selected or the user is running a campaign. */
export function useFormulaValues(): FormulaValues | null {
  const character = useCharacterStore((st) => st.character);
  const isGm = useGmPlaceStore((state) => state.campaignId !== null);
  return useMemo(
    () => (isGm ? null : formulaValuesOf(character)),
    [character, isGm],
  );
}

/** The engine's result is a plain number or a text; a number gets a true minus. */
const resultText = (result: string) => result.replace(/^-(?=\d)/, "−");

/** One decimal is enough: only the whole sum is rounded down. Never rounds up to a whole number (1.95 is "1,9"), which the result would then seem to lose. */
const tenths = (value: number) => {
  const rounded = Math.round(value * 10) / 10;
  const shown =
    rounded > value && Number.isInteger(rounded) ? rounded - 0.1 : rounded;
  return shown.toFixed(1).replace(/\.0$/, "").replace(".", ",");
};

const termName = (term: FormulaTerm): ReactNode => {
  if (term.kind === "dice") return "Rzut kością";
  if (term.kind === "raw") return "Podstawa";
  if (term.kind === "constant") return "Stała";
  if (term.kind === "bonus") return term.label;
  const name = term.token === "LVL" ? term.label : term.token;
  if (!term.fraction) return name;
  return (
    <>
      <span className={s.fraction}>
        <Fraction
          numerator={term.fraction.numerator}
          denominator={term.fraction.denominator}
        />
      </span>{" "}
      {name} <span className={s.base}>{tenths(term.base)}</span>
    </>
  );
};

const termValue = (term: FormulaTerm) => {
  if (term.kind === "dice") return term.dice;
  if (term.kind === "raw") return term.text;
  return tenths(term.value);
};

function TermRow({ term }: { term: FormulaTerm }) {
  return (
    <>
      <span className={s.what}>{termName(term)}</span>
      <span className={s.value}>
        {/* A base kept as text is not a number to add. */}
        {term.kind === "raw" ? null : (
          <span className={s.sign}>{term.sign < 0 ? "−" : "+"} </span>
        )}
        {termValue(term)}
      </span>
    </>
  );
}

/**
 * Tooltip body: a two-column table, one row per term (named by the shortcut the formula uses) with what it adds or takes away, then the result. The handbook formula being
 * explained is the tooltip's title tab (outside a tooltip: above the rows). Accent is reserved for the result (it matches the inline number).
 */
export function FormulaBreakdown({
  segment,
  note,
  inline = false,
  unit = "",
}: {
  segment: Extract<FormulaSegment, { type: "formula" }>;
  /** The rule behind the number, under the calculation. */
  note?: ReactNode;
  /** Keep the formula over its own rows: for a tooltip that explains several formulas. */
  inline?: boolean;
  /** What the result counts, as written after it (" j."). */
  unit?: string;
}) {
  return (
    <div className={s.breakdown}>
      {inline ? (
        <FormulaSource text={segment.text} />
      ) : (
        <TooltipAbove>
          <FormulaSource text={segment.text} />
        </TooltipAbove>
      )}
      <div className={s.rows}>
        {segment.terms.map((term, i) => (
          <TermRow key={i} term={term} />
        ))}
        {segment.terms.length > 0 ? (
          <span className={s.divider} aria-hidden />
        ) : null}
        <span className={s.totalLabel}>Wynik</span>
        <span className={s.total}>
          {resultText(segment.result)}
          {unit}
        </span>
      </div>
      {note ? <div className={s.note}>{note}</div> : null}
    </div>
  );
}

interface FormulaTextProps {
  text: string;
  /** The text is a whole stat value: a bare "PER" resolves too (in prose it stays a reference). */
  standalone?: boolean;
  /** Formats untouched runs (dice highlight, links…). */
  renderText?: (t: string) => ReactNode;
  /** Override the character's values (stories/tests); null renders plain text. */
  values?: FormulaValues | null;
  /** Extra bonuses added to "Szansa:" lines (an ability's book-wide chance bonuses). */
  chanceBonuses?: readonly ChanceBonus[];
  /** The text is a whole "Szansa" value (a stat row): `chanceBonuses` are added to it. */
  chance?: boolean;
}

const identity = (t: string) => t;

/** Text with formulas replaced by the character's numbers; hover shows the calculation. */
export const FormulaText = memo(function FormulaText({
  text,
  standalone,
  renderText = identity,
  values: override,
  chanceBonuses,
  chance = false,
}: FormulaTextProps) {
  const characterValues = useFormulaValues();
  const values = override === undefined ? characterValues : override;
  if (!values) return <>{renderText(text)}</>;
  return (
    <>
      {(chance
        ? resolveChance(text, values, chanceBonuses)
        : resolveFormulas(text, values, standalone, chanceBonuses)
      ).map((seg, i) =>
        seg.type === "text" ? (
          <Fragment key={i}>{renderText(seg.text)}</Fragment>
        ) : (
          <Tooltip key={i} content={<FormulaBreakdown segment={seg} />}>
            <span className={s.formula}>{resultText(seg.result)}</span>
          </Tooltip>
        ),
      )}
    </>
  );
});
