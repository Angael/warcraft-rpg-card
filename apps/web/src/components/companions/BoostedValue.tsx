/**
 * A companion's number changed by the player's bonuses: the result, coloured by its direction, with the
 * calculation in a tooltip. Without bonuses it is the plain value with its formula.
 * Used by CompanionCard. The adding itself is in domain/companions/companionBonuses.ts.
 */
import {
  FormulaBreakdown,
  FormulaText,
  useFormulaValues,
} from "@/components/shared/FormulaText";
import {
  type Boost,
  boostTerms,
  boostTotal,
} from "@/domain/companions/companionBonuses";
import { statSegments } from "@/domain/companions/companionStats";
import type { FormulaSegment } from "@/lib/formula";
import { Tooltip } from "@/ui";
import type { ReactNode } from "react";
import s from "./CompanionCard.module.css";

export function Boosted({
  up,
  tooltip,
  children,
}: { up: boolean; tooltip: ReactNode; children: ReactNode }) {
  return (
    <Tooltip content={tooltip}>
      {/* biome-ignore lint/a11y/noNoninteractiveTabindex: opens the calculation from the keyboard */}
      <span className={s.boosted} data-down={!up || undefined} tabIndex={0}>
        {children}
      </span>
    </Tooltip>
  );
}

/** How `value` came from the boost's base; the base keeps its own formula rows. */
export const useBoostSegment = () => {
  const values = useFormulaValues();
  return (
    value: string,
    boost: Boost,
  ): Extract<FormulaSegment, { type: "formula" }> => {
    const resolved = (text: string) =>
      statSegments(text, values)
        .map((part) => (part.type === "formula" ? part.result : part.text))
        .join("");
    const [first, ...rest] = statSegments(boost.base, values);
    return {
      type: "formula",
      text: boost.base,
      result: resolved(value),
      terms: [
        ...(first?.type === "formula" && !rest.length
          ? first.terms
          : [{ kind: "raw", sign: 1, text: boost.base } as const]),
        ...boostTerms(boost),
      ],
    };
  };
};

export function BoostedValue({
  value,
  boost,
}: { value: string; boost?: Boost }) {
  const segment = useBoostSegment();
  if (!boost) return <FormulaText text={value} standalone />;
  const calculation = segment(value, boost);
  return (
    <Boosted
      up={boostTotal(boost) >= 0}
      tooltip={<FormulaBreakdown segment={calculation} />}
    >
      {calculation.result}
    </Boosted>
  );
}
