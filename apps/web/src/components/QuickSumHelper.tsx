import { Group, Text } from "@/components/ui/primitives";
/**
 * Why: keep quick arithmetic parsing and display local to the sum helper.
 * Use from: FloatingHelpers accordion content.
 * Keep out: parentheses, decimals, multiplication, division, percentages, and panel shell behavior.
 */
import { Button, Textarea } from "@mantine/core";
import { useCallback, useEffect, useRef, useState } from "react";
import classes from "./FloatingHelpers.module.css";

type SumOutcome = {
  total: number;
};

const calculateSum = (rawExpression: string): SumOutcome | null => {
  const expression = rawExpression.replaceAll(/\s+/g, "").replace(/[+-]+$/, "");
  if (!expression) return null;
  if (!/^[+\-\d]+$/.test(expression)) return null;

  const terms = expression.match(/[+-]?\d+/g);
  if (!terms || terms.join("") !== expression) {
    return null;
  }

  return {
    total: terms.reduce((sum, term) => sum + Number(term), 0),
  };
};

export function QuickSumHelper() {
  const [sumExpression, setSumExpression] = useState("70 + 5 - 10");
  const [selectionRange, setSelectionRange] = useState({ end: 0, start: 0 });
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const selectedExpression =
    selectionRange.start === selectionRange.end
      ? sumExpression
      : sumExpression.slice(selectionRange.start, selectionRange.end);
  const sumOutcome = calculateSum(selectedExpression);
  const hasSumExpression = selectedExpression.trim().length > 0;
  const sumError = hasSumExpression && !sumOutcome;

  // Bail out when nothing changed: the autosize textarea fires `selectionchange` on every render, and a
  // fresh object each time made an endless update loop that starved route transitions (sheet stuck loading).
  const updateSelectionRange = useCallback((textarea: HTMLTextAreaElement) => {
    const { selectionStart: start, selectionEnd: end } = textarea;
    setSelectionRange((prev) =>
      prev.start === start && prev.end === end ? prev : { start, end },
    );
  }, []);

  const insertOperator = useCallback(
    (operator: "+" | "-") => {
      const beforeSelection = sumExpression.slice(0, selectionRange.start);
      const afterSelection = sumExpression.slice(selectionRange.end);
      const operatorText = ` ${operator} `;
      const nextCursorPosition = beforeSelection.length + operatorText.length;

      setSumExpression(`${beforeSelection}${operatorText}${afterSelection}`);
      setSelectionRange({ start: nextCursorPosition, end: nextCursorPosition });

      window.requestAnimationFrame(() => {
        const textarea = textareaRef.current;
        textarea?.focus();
        textarea?.setSelectionRange(nextCursorPosition, nextCursorPosition);
      });
    },
    [selectionRange.end, selectionRange.start, sumExpression],
  );

  useEffect(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const syncSelectionRange = () => {
      if (document.activeElement === textarea) updateSelectionRange(textarea);
    };

    document.addEventListener("selectionchange", syncSelectionRange);
    return () => {
      document.removeEventListener("selectionchange", syncSelectionRange);
    };
  }, [updateSelectionRange]);

  return (
    <div className={classes.sectionStack}>
      <Group align="flex-start" gap="sm" wrap="nowrap">
        <Textarea
          ref={textareaRef}
          label="Liczby"
          value={sumExpression}
          onChange={(event) => {
            setSumExpression(event.currentTarget.value);
            updateSelectionRange(event.currentTarget);
          }}
          onSelect={(event) => updateSelectionRange(event.currentTarget)}
          placeholder="70 + 5 - 10"
          error={sumError ? "Wpisz liczby rozdzielone + albo -." : undefined}
          inputMode="tel"
          autosize
          minRows={1}
          maxRows={3}
          style={{ flex: 1 }}
        />

        <div className={classes.quickSumResult}>
          <Text fw={900} className={classes.quickSumResultValue}>
            = {sumOutcome ? Math.round(sumOutcome.total) : "-"}
          </Text>
        </div>
      </Group>

      <Group gap="xs" wrap="nowrap">
        <Button
          aria-label="Dodaj plus do szybkiego sumowania"
          className={classes.quickSumOperatorButton}
          onClick={() => insertOperator("+")}
          onPointerDown={(event) => event.preventDefault()}
          tabIndex={-1}
          type="button"
          variant="light"
        >
          +
        </Button>
        <Button
          aria-label="Dodaj minus do szybkiego sumowania"
          className={classes.quickSumOperatorButton}
          onClick={() => insertOperator("-")}
          onPointerDown={(event) => event.preventDefault()}
          tabIndex={-1}
          type="button"
          variant="light"
        >
          −
        </Button>
      </Group>
    </div>
  );
}
