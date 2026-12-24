/**
 * What the sheet reads in free-text gear notes, as TextPad highlights with tooltips.
 * Used by the backpack and a mount's saddlebags. The tokenizer is lib/backpackNotes.
 */
import {
  FormulaBreakdown,
  useFormulaValues,
} from "@/components/shared/FormulaText";
import { parseBackpackNotes } from "@/lib/backpackNotes";
import type { FormulaValues } from "@/lib/formula";
import type { TextPadMark } from "@/ui";
import { useCallback } from "react";

const decimal = (n: number) => String(n).replace(".", ",");

function backpackMarks(
  notes: string,
  values: FormulaValues | null,
): TextPadMark[] {
  return parseBackpackNotes(notes, values).map((token): TextPadMark => {
    const range = { start: token.start, end: token.end };
    if (token.kind === "weight")
      return {
        ...range,
        tone: "info",
        tooltip: `Waga ${decimal(token.weight)} j, liczona do obciążenia`,
      };
    if (token.kind === "bonus")
      return {
        ...range,
        tone: "magic",
        tooltip: `${token.amount < 0 ? "−" : "+"}${Math.abs(token.amount)} ${token.label} (${token.token})`,
      };
    return {
      ...range,
      tone: "accent",
      display: token.segment.result,
      tooltip: <FormulaBreakdown segment={token.segment} />,
    };
  });
}

export function useBackpackMarks() {
  const values = useFormulaValues();
  return useCallback((notes: string) => backpackMarks(notes, values), [values]);
}
