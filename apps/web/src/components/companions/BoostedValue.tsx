/**
 * A companion's number changed by the player's modifications or by riding: the result, coloured by its direction,
 * with the calculation in a tooltip. An unchanged number is the plain value with its formula.
 * Used by CompanionDetails. The changing itself is in domain/companions/companionModifications.ts.
 */
import { FormulaBreakdown, FormulaText } from "@/components/shared/FormulaText";
import {
  type Boost,
  boostTerms,
} from "@/domain/companions/companionModifications";
import { statNumber, statSegments } from "@/domain/companions/companionStats";
import type { FormulaTerm, FormulaValues } from "@/lib/formula";
import { Tooltip } from "@/ui";
import type { ReactNode } from "react";
import s from "./CompanionDetails.module.css";

export function Boosted({
  down,
  tooltip,
  focusable = true,
  quiet = false,
  children,
}: {
  down: boolean;
  tooltip: ReactNode;
  /** False inside a button. */
  focusable?: boolean;
  /** No calculation, while something else explains the number. */
  quiet?: boolean;
  children: ReactNode;
}) {
  return (
    <Tooltip content={tooltip} disabled={quiet}>
      <span
        className={s.boosted}
        data-down={down || undefined}
        tabIndex={focusable ? 0 : undefined}
      >
        {children}
      </span>
    </Tooltip>
  );
}

/** A value with its formulas worked out, as plain text. */
export const resolvedText = (value: string, values: FormulaValues | null) =>
  statSegments(value, values)
    .map((part) => (part.type === "formula" ? part.result : part.text))
    .join("");

/** The base keeps its own formula rows; a value that was replaced starts from the new one. */
const calculation = (
  boost: Boost,
  values: FormulaValues | null,
): FormulaTerm[] => {
  if (boost.set !== undefined) return boostTerms(boost);
  const [first, ...rest] = statSegments(boost.base, values);
  return [
    ...(first?.type === "formula" && !rest.length
      ? first.terms
      : [{ kind: "raw", sign: 1, text: boost.base } as const]),
    ...boostTerms(boost),
  ];
};

/** Lower than it was without the change. */
export const isLowered = (
  value: string,
  { base }: Boost,
  values: FormulaValues | null,
) => {
  const before = statNumber(base, values);
  const after = statNumber(value, values);
  return before !== null && after !== null && after < before;
};

export function BoostedValue({
  value,
  boost,
  values,
  focusable,
  quiet = false,
}: {
  value: string;
  boost?: Boost;
  values: FormulaValues | null;
  /** False inside a button. */
  focusable?: boolean;
  /** No calculation, while something else explains the number. */
  quiet?: boolean;
}) {
  if (!boost && quiet) return resolvedText(value, values);
  if (!boost) return <FormulaText text={value} standalone values={values} />;
  const result = resolvedText(value, values);
  return (
    <Boosted
      focusable={focusable}
      quiet={quiet}
      down={isLowered(value, boost, values)}
      tooltip={
        <FormulaBreakdown
          segment={{
            type: "formula",
            text:
              boost.set === undefined
                ? boost.base
                : `zamiast ${boost.base || "braku wartości"}`,
            result,
            terms: calculation(boost, values),
          }}
        />
      }
    >
      {result}
    </Boosted>
  );
}
