/**
 * Why: the one renderer for handbook formulas ("1/20 STR", "1d8+1/10 INT", "UM + 10"). Replaces each
 * formula with the active character's number and explains it in a tooltip, term by term.
 * Use in: any handbook-derived text — wiki entries, ability cards, talents, weapons, alchemy.
 * Renders text unchanged when no created character is active (or `values` is null).
 * Ability cards pass `chanceBonuses` (book-wide talent bonuses): they are added to the "Szansa:"
 * line only, and listed in its tooltip. A number with a combat bonus (an active state, a scoped
 * passive) is drawn in the info tone instead of the accent, the source named in its tooltip.
 * Keep out: parsing/maths (`lib/formula`).
 */
import { formulaValuesOf } from "@/domain/character/formulaValues";
import {
  type ChanceBonus,
  type FormulaSegment,
  type FormulaTerm,
  type FormulaValues,
  hasCombatTerm,
  resolveChance,
  resolveFormulas,
} from "@/lib/formula";
import { useCharacterStore } from "@/store/characterStore";
import { Tooltip } from "@/ui";
import { Fragment, type ReactNode, memo, useMemo } from "react";
import s from "./FormulaText.module.css";

/** Character values for formulas, or null when no created character is selected. */
export function useFormulaValues(): FormulaValues | null {
  const character = useCharacterStore((st) => st.character);
  return useMemo(() => formulaValuesOf(character), [character]);
}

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
        <span className={s.what} data-combat={term.combat || undefined}>
          {term.label}
        </span>
        <span className={s.value} data-combat={term.combat || undefined}>
          {String(term.value).replace(".", ",")}
        </span>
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
            {term.fraction.numerator}/{term.fraction.denominator} ×{" "}
          </span>
        )}
        {term.label} <span className={s.base}>{term.base}</span>
      </span>
      <span className={s.value}>{String(term.value).replace(".", ",")}</span>
    </>
  );
}

/**
 * Tooltip body, top to bottom: the handbook formula being explained, one row per term with the
 * character's value, then "= result". Accent is reserved for the result (it matches the inline number).
 */
export function FormulaBreakdown({
  segment,
  note,
}: {
  segment: Extract<FormulaSegment, { type: "formula" }>;
  /** The rule behind the number, under the calculation. */
  note?: ReactNode;
}) {
  return (
    <div className={s.breakdown}>
      <code className={s.source}>{segment.text}</code>
      <div className={s.rows}>
        {segment.terms.map((term, i) => (
          <TermRow key={i} term={term} first={i === 0} />
        ))}
        <span className={s.divider} aria-hidden />
        <span className={s.sign}>=</span>
        <span
          className={s.total}
          data-combat={hasCombatTerm(segment) || undefined}
        >
          {segment.result}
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
            <span
              className={s.formula}
              data-combat={hasCombatTerm(seg) || undefined}
            >
              {seg.result}
            </span>
          </Tooltip>
        ),
      )}
    </>
  );
});
