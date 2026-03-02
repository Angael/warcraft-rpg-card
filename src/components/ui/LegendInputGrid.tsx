import classes from "@/components/ui/LegendInputGrid.module.css";
import { Tooltip } from "@mantine/core";
import type { CSSProperties, ReactNode } from "react";

type GridCellValue = number | string;

type LegendGridColumnVariant = "default" | "numeric" | "priority";

interface LegendGridColumn {
  key: string;
  label: string;
  variant?: LegendGridColumnVariant;
  width?: string;
  align?: "left" | "center" | "right";
}

export type { LegendGridColumn, LegendGridColumnVariant };

export interface LegendGridCell {
  value: GridCellValue;
  type?: "number" | "text";
  readOnly?: boolean;
  multiline?: boolean;
  description?: string;
  state?: "granted";
  render?: ReactNode;
  ariaLabel?: string;
  min?: number;
  max?: number;
  step?: number;
  onChange?: (value: GridCellValue) => void;
  onBlur?: (value: GridCellValue) => void;
}

export interface LegendGridRow {
  key: string;
  legendCode: string;
  legendName?: string;
  legendTooltip?: string;
  cells: Record<string, LegendGridCell>;
}

interface LegendInputGridProps {
  columns: LegendGridColumn[];
  rows: LegendGridRow[];
  cornerLabel?: string;
  minTableWidth?: string;
  legendColumnWidth?: string;
}

const VARIANT_CLASS = {
  default: "",
  numeric: classes["legend-grid__header-cell--numeric"],
  priority: classes["legend-grid__header-cell--priority"],
} as const satisfies Record<LegendGridColumnVariant, string>;

const INPUT_VARIANT_CLASS = {
  default: "",
  numeric: classes["legend-grid__input--numeric"],
  priority: "",
} as const satisfies Record<LegendGridColumnVariant, string>;

const READONLY_VARIANT_CLASS = {
  default: "",
  numeric: "",
  priority: classes["legend-grid__readonly--priority"],
} as const satisfies Record<LegendGridColumnVariant, string>;

const cx = (...tokens: Array<string | false | null | undefined>) =>
  tokens.filter(Boolean).join(" ");

const getColumnStyleVars = (column: LegendGridColumn): CSSProperties => {
  return {
    ...(column.width ? { width: column.width } : {}),
    ...(column.align ? { "--legend-col-align": column.align } : {}),
  } as CSSProperties;
};

function GridInput({
  cell,
  column,
}: {
  cell: LegendGridCell;
  column: LegendGridColumn;
}) {
  const variant = column.variant ?? "default";
  const onValueChange = cell.onChange;
  const onValueBlur = cell.onBlur;
  const inputType =
    cell.type ?? (typeof cell.value === "number" ? "number" : "text");
  const isNumber = inputType === "number";

  const displayValue =
    isNumber && typeof cell.value === "number" && cell.value === 0
      ? ""
      : String(cell.value);

  const selectAll = (target: HTMLInputElement) => {
    // Why: browser caret/click behavior can override selection on different
    // mouse phases; run after event processing to keep full-value selection.
    requestAnimationFrame(() => {
      target.focus();
      target.select();
    });
  };

  if (cell.readOnly || !onValueChange) {
    const content = (
      <div
        className={cx(
          classes["legend-grid__readonly"],
          cell.multiline && classes["legend-grid__readonly--multiline"],
          READONLY_VARIANT_CLASS[variant],
        )}
      >
        {cell.render ?? String(cell.value)}
      </div>
    );

    if (!cell.description) {
      return content;
    }

    return (
      <Tooltip
        label={cell.description}
        multiline
        maw={380}
        withArrow
        events={{ focus: true, hover: true, touch: true }}
      >
        {content}
      </Tooltip>
    );
  }

  const input = (
    <input
      className={cx(
        classes["legend-grid__input"],
        INPUT_VARIANT_CLASS[variant],
      )}
      type={isNumber ? "number" : "text"}
      inputMode={isNumber ? "numeric" : "text"}
      aria-label={cell.ariaLabel}
      value={displayValue}
      min={isNumber ? cell.min : undefined}
      max={isNumber ? cell.max : undefined}
      step={isNumber ? cell.step : undefined}
      maxLength={isNumber ? 3 : undefined}
      onMouseDown={(event) => {
        selectAll(event.currentTarget);
      }}
      onMouseUp={(event) => {
        selectAll(event.currentTarget);
      }}
      onClick={(event) => {
        selectAll(event.currentTarget);
      }}
      onFocus={(event) => {
        selectAll(event.currentTarget);
      }}
      onWheel={(event) => {
        if (!isNumber) return;
        // Why: prevent accidental value changes when the pointer scrolls over
        // focused number cells while navigating the page.
        event.preventDefault();
        event.currentTarget.blur();
      }}
      onChange={(event) => {
        if (isNumber) {
          const next = event.currentTarget.value;
          let num = next === "" ? 0 : Number(next);
          // Why: do not clamp during typing, otherwise users cannot enter
          // multi-digit numbers like 10 when the first digit is out of range.
          if (!Number.isFinite(num)) num = 0;
          onValueChange(num);
          return;
        }
        onValueChange(event.currentTarget.value);
      }}
      onBlur={(event) => {
        if (!onValueBlur) return;
        if (isNumber) {
          let num =
            event.currentTarget.value === ""
              ? 0
              : Number(event.currentTarget.value);
          if (!Number.isFinite(num)) num = 0;
          if (cell.min !== undefined) num = Math.max(cell.min, num);
          if (cell.max !== undefined) num = Math.min(cell.max, num);
          onValueBlur(num);
          return;
        }
        onValueBlur(event.currentTarget.value);
      }}
    />
  );

  if (!cell.description) return input;

  return (
    <Tooltip
      label={cell.description}
      multiline
      maw={380}
      withArrow
      events={{ focus: true, hover: true, touch: true }}
    >
      {input}
    </Tooltip>
  );
}

export function LegendInputGrid({
  columns,
  rows,
  cornerLabel,
  minTableWidth = "640px",
  legendColumnWidth = "145px",
}: LegendInputGridProps) {
  return (
    <div className={classes["legend-grid-wrap"]}>
      <table
        className={classes["legend-grid"]}
        style={
          {
            "--legend-grid-min-width": minTableWidth,
            "--legend-grid-legend-width": legendColumnWidth,
          } as CSSProperties
        }
      >
        <thead>
          <tr>
            <th className={classes["legend-grid__corner"]}>{cornerLabel}</th>
            {columns.map((column) => (
              <th
                key={column.key}
                className={cx(
                  classes["legend-grid__header-cell"],
                  VARIANT_CLASS[column.variant ?? "default"],
                )}
                style={getColumnStyleVars(column)}
              >
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.key}>
              <th className={classes["legend-grid__row-legend"]}>
                {row.legendTooltip ? (
                  <Tooltip
                    label={row.legendTooltip}
                    multiline
                    maw={380}
                    withArrow
                    events={{ focus: true, hover: true, touch: true }}
                  >
                    <div
                      className={cx(
                        classes["legend-grid__legend-code"],
                        classes["legend-grid__legend-code--help"],
                      )}
                    >
                      {row.legendCode}
                    </div>
                  </Tooltip>
                ) : (
                  <div className={classes["legend-grid__legend-code"]}>
                    {row.legendCode}
                  </div>
                )}
                {row.legendName ? (
                  <div className={classes["legend-grid__legend-name"]}>
                    {row.legendName}
                  </div>
                ) : null}
              </th>
              {columns.map((column) => {
                const cell = row.cells[column.key];
                const isReadOnly = cell?.readOnly || !cell?.onChange;
                const variant = column.variant ?? "default";
                return (
                  <td
                    key={`${row.key}-${column.key}`}
                    className={cx(
                      classes["legend-grid__cell"],
                      isReadOnly
                        ? classes["legend-grid__cell--readonly"]
                        : classes["legend-grid__cell--editable"],
                      cell?.multiline &&
                        classes["legend-grid__cell--multiline"],
                      cell?.state === "granted" &&
                        classes["legend-grid__cell--granted"],
                    )}
                    data-variant={variant}
                    style={getColumnStyleVars(column)}
                  >
                    {cell ? <GridInput cell={cell} column={column} /> : null}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
