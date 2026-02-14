import "@/components/ui/LegendInputGrid.css";
import { Text, Tooltip } from "@mantine/core";

type GridCellValue = number | string;

export interface LegendGridColumn {
  key: string;
  label: string;
}

export interface LegendGridCell {
  value: GridCellValue;
  type?: "number" | "text";
  readOnly?: boolean;
  ariaLabel?: string;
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
  compact?: boolean;
  highlightLastColumn?: boolean;
}

function GridInput({ cell }: { cell: LegendGridCell }) {
  const onValueChange = cell.onChange;
  const inputType =
    cell.type ?? (typeof cell.value === "number" ? "number" : "text");
  const isNumber = inputType === "number";

  const displayValue =
    isNumber && typeof cell.value === "number" && cell.value === 0
      ? ""
      : String(cell.value);

  if (cell.readOnly || !onValueChange) {
    return <div className="legend-grid__readonly">{String(cell.value)}</div>;
  }

  return (
    <input
      className="legend-grid__input"
      type={isNumber ? "number" : "text"}
      inputMode={isNumber ? "numeric" : "text"}
      aria-label={cell.ariaLabel}
      value={displayValue}
      onChange={(event) => {
        if (isNumber) {
          const next = event.currentTarget.value;
          onValueChange(next === "" ? 0 : Number(next));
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
  compact = false,
  highlightLastColumn = true,
}: LegendInputGridProps) {
  const wrapClass = compact
    ? "legend-grid-wrap legend-grid-wrap--compact"
    : "legend-grid-wrap";

  const tableClass = compact
    ? "legend-grid legend-grid--compact"
    : "legend-grid";

  return (
    <div className={wrapClass}>
      <table className={tableClass}>
        <thead>
          <tr>
            <th className="legend-grid__corner">{cornerLabel}</th>
            {columns.map((column) => (
              <th key={column.key}>{column.label}</th>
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
                  >
                    <Text size="md" fw="800" style={{ cursor: "help" }}>
                      {row.legendCode}
                    </Text>
                  </Tooltip>
                ) : (
                  <Text size="md" fw="800">
                    {row.legendCode}
                  </Text>
                )}
                {row.legendName ? (
                  <Text size="sm" c="gray">
                    {row.legendName}
                  </Text>
                ) : null}
              </th>
              {columns.map((column, columnIndex) => {
                const cell = row.cells[column.key];
                const isLastColumn = columnIndex === columns.length - 1;
                return (
                  <td
                    key={`${row.key}-${column.key}`}
                    className={
                      highlightLastColumn && isLastColumn
                        ? "legend-grid__cell legend-grid__cell--last"
                        : "legend-grid__cell"
                    }
                  >
                    {cell ? <GridInput cell={cell} /> : null}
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
