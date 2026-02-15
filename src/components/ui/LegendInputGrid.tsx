import "@/components/ui/LegendInputGrid.css";
import { Text, Tooltip } from "@mantine/core";
import type { CSSProperties, ReactNode } from "react";

type GridCellValue = number | string;

interface LegendGridColumnStyle {
  widthToken?: string;
  align?: "left" | "center" | "right";
  headerColorToken?: string;
  headerBackgroundToken?: string;
  cellColorToken?: string;
  cellFontSizeToken?: string;
  cellFontWeightToken?: string;
  cellBackgroundToken?: string;
  readOnlyColorToken?: string;
  readOnlyFontSizeToken?: string;
  readOnlyFontWeightToken?: string;
  readOnlyBackgroundToken?: string;
}

export interface LegendGridColumn {
  key: string;
  label: string;
  style?: LegendGridColumnStyle;
}

export interface LegendGridCell {
  value: GridCellValue;
  type?: "number" | "text";
  readOnly?: boolean;
  multiline?: boolean;
  render?: ReactNode;
  ariaLabel?: string;
  min?: number;
  max?: number;
  onChange?: (value: GridCellValue) => void;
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
  minTableWidthToken?: string;
  rowHeightToken?: string;
  legendColumnWidthToken?: string;
  headerFontSizeToken?: string;
  legendCodeTextSize?: string;
  legendNameTextSize?: string;
}

const getColumnStyleVars = (
  column: LegendGridColumn,
  extra?: CSSProperties,
): CSSProperties => {
  return {
    ...(column.style?.widthToken ? { width: column.style.widthToken } : {}),
    ...(column.style?.align ? { textAlign: column.style.align } : {}),
    ...(column.style?.headerColorToken
      ? { "--legend-col-header-color": column.style.headerColorToken }
      : {}),
    ...(column.style?.headerBackgroundToken
      ? { "--legend-col-header-bg": column.style.headerBackgroundToken }
      : {}),
    ...(column.style?.cellColorToken
      ? { "--legend-col-cell-color": column.style.cellColorToken }
      : {}),
    ...(column.style?.cellFontSizeToken
      ? { "--legend-col-cell-font-size": column.style.cellFontSizeToken }
      : {}),
    ...(column.style?.cellFontWeightToken
      ? { "--legend-col-cell-font-weight": column.style.cellFontWeightToken }
      : {}),
    ...(column.style?.cellBackgroundToken
      ? { "--legend-col-cell-bg": column.style.cellBackgroundToken }
      : {}),
    ...(column.style?.readOnlyColorToken
      ? { "--legend-col-readonly-color": column.style.readOnlyColorToken }
      : {}),
    ...(column.style?.readOnlyFontSizeToken
      ? {
          "--legend-col-readonly-font-size": column.style.readOnlyFontSizeToken,
        }
      : {}),
    ...(column.style?.readOnlyFontWeightToken
      ? {
          "--legend-col-readonly-font-weight":
            column.style.readOnlyFontWeightToken,
        }
      : {}),
    ...(column.style?.readOnlyBackgroundToken
      ? {
          "--legend-col-readonly-bg": column.style.readOnlyBackgroundToken,
        }
      : {}),
    ...extra,
  } as CSSProperties;
};

function GridInput({
  cell,
  column,
}: {
  cell: LegendGridCell;
  column: LegendGridColumn;
}) {
  const onValueChange = cell.onChange;
  const inputType =
    cell.type ?? (typeof cell.value === "number" ? "number" : "text");
  const isNumber = inputType === "number";

  const displayValue =
    isNumber && typeof cell.value === "number" && cell.value === 0
      ? ""
      : String(cell.value);

  if (cell.readOnly || !onValueChange) {
    return (
      <div
        className={`legend-grid__readonly${
          cell.multiline ? " legend-grid__readonly--multiline" : ""
        }`}
        style={getColumnStyleVars(column)}
      >
        {cell.render ?? String(cell.value)}
      </div>
    );
  }

  return (
    <input
      className="legend-grid__input"
      type={isNumber ? "number" : "text"}
      inputMode={isNumber ? "numeric" : "text"}
      aria-label={cell.ariaLabel}
      value={displayValue}
      min={isNumber ? cell.min : undefined}
      max={isNumber ? cell.max : undefined}
      style={getColumnStyleVars(column)}
      onChange={(event) => {
        if (isNumber) {
          const next = event.currentTarget.value;
          let num = next === "" ? 0 : Number(next);
          if (cell.min !== undefined) num = Math.max(cell.min, num);
          if (cell.max !== undefined) num = Math.min(cell.max, num);
          onValueChange(num);
          return;
        }
        onValueChange(event.currentTarget.value);
      }}
    />
  );
}

export function LegendInputGrid({
  columns,
  rows,
  cornerLabel,
  minTableWidthToken = "640px",
  rowHeightToken = "56px",
  legendColumnWidthToken = "145px",
  headerFontSizeToken = "var(--mantine-font-size-xs)",
  legendCodeTextSize = "md",
  legendNameTextSize = "sm",
}: LegendInputGridProps) {
  return (
    <div className="legend-grid-wrap">
      <table
        className="legend-grid"
        style={
          {
            "--legend-grid-min-width": minTableWidthToken,
            "--legend-row-height": rowHeightToken,
            "--legend-grid-legend-width": legendColumnWidthToken,
            "--legend-grid-header-font-size": headerFontSizeToken,
          } as CSSProperties
        }
      >
        <thead>
          <tr>
            <th className="legend-grid__corner">{cornerLabel}</th>
            {columns.map((column) => (
              <th
                key={column.key}
                className="legend-grid__header-cell"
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
              <th className="legend-grid__row-legend">
                {row.legendTooltip ? (
                  <Tooltip
                    label={row.legendTooltip}
                    multiline
                    maw={380}
                    withArrow
                    events={{ focus: true, hover: true, touch: true }}
                  >
                    <Text
                      size={legendCodeTextSize}
                      fw="800"
                      style={{ cursor: "help" }}
                    >
                      {row.legendCode}
                    </Text>
                  </Tooltip>
                ) : (
                  <Text size={legendCodeTextSize} fw="800">
                    {row.legendCode}
                  </Text>
                )}
                {row.legendName ? (
                  <Text size={legendNameTextSize} c="gray">
                    {row.legendName}
                  </Text>
                ) : null}
              </th>
              {columns.map((column) => {
                const cell = row.cells[column.key];
                return (
                  <td
                    key={`${row.key}-${column.key}`}
                    className={`legend-grid__cell${
                      cell?.readOnly || !cell?.onChange
                        ? " legend-grid__cell--readonly"
                        : ""
                    }${cell?.multiline ? " legend-grid__cell--multiline" : ""}`}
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
