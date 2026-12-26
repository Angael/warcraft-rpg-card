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

const signText = (term: FormulaTerm, first: boolean) =>
  term.sign < 0 ? "−" : first ? "" : "+";

function TermRow({ term, first }: { term: FormulaTerm; first: boolean }) {
  const sign = <span className={s.sign}>{signText(term, first)}</span>;
  if (term.kind === "dice")
    return (
      <>
        {sign}
        <span className={s.what}>Rzut kością</span>
        <span className={s.value}>{term.dice}</span>
      </>
    );
  if (term.kind === "raw")
    return (
      <>
        {sign}
        <span className={s.what}>Podstawa</span>
        <span className={s.value}>{term.text}</span>
      </>
    );
  if (term.kind === "bonus")
    return (
      <>
        {sign}
        <span className={s.what}>{term.label}</span>
        <span className={s.value}>{String(term.value).replace(".", ",")}</span>
      </>
    );
  if (term.kind === "constant")
    return (
      <>
        {sign}
        <span className={s.what}>Stała</span>
        <span className={s.value}>{term.value}</span>
      </>
    );
  return (
    <>
      {sign}
      <span className={s.what}>
        {term.fraction && (
          <span className={s.fraction}>
            <Fraction
              numerator={term.fraction.numerator}
              denominator={term.fraction.denominator}
            />{" "}
            ×{" "}
          </span>
        )}
        {term.token === "LVL" ? term.label : term.token}
        {term.fraction ? (
          <>
            {" "}
            <span className={s.base}>
              {String(term.base).replace(".", ",")}
            </span>
          </>
        ) : null}
      </span>
      <span className={s.value}>{String(term.value).replace(".", ",")}</span>
    </>
  );
}

/**
 * Tooltip body: a two-column table, one row per term (named by the shortcut the formula uses) with the character's value, then the result. The handbook formula being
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
          <TermRow key={i} term={term} first={i === 0} />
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
