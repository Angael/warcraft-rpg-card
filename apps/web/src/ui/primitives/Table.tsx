/**
 * Why: one data table look (framed scroll box, sticky header, zebra rows, hover) instead of per-screen table
 * CSS or Mantine Table. Children are plain <thead>/<tbody>/<tr>/<th>/<td>, so any cell content works.
 * Cell hints (data attributes, no extra components):
 * - `data-align="end"` on th/td: right-aligned, no wrap (numbers).
 * - with `stackOnNarrow`: each <td data-label="Column"> becomes a labelled line of a per-row card when the
 *   table's container is narrower than 560px; `data-primary` marks the cell used as the card's heading.
 * Use in: sheet tables (armour, weapons…) and wiki data tables. Editable grids with legends are LegendInputGrid.
 */
import type { CSSProperties, ReactNode, TableHTMLAttributes } from "react";
import s from "./Table.module.css";
import { cx } from "./styleProps";

export type TableProps = TableHTMLAttributes<HTMLTableElement> & {
  /** Scroll vertically past this height (header stays pinned). */
  maxHeight?: number | string;
  striped?: boolean;
  highlightOnHover?: boolean;
  /** Border, radius and background around the table. `false` for tables already sitting in a framed block. */
  framed?: boolean;
  density?: "compact" | "normal";
  /** Narrow container: one card per row, cells labelled by their `data-label`. */
  stackOnNarrow?: boolean;
  /** Rendered inside the frame, under the table (e.g. "… and 12 more rows"). */
  footer?: ReactNode;
  wrapperClassName?: string;
  wrapperStyle?: CSSProperties;
};

export function Table({
  maxHeight,
  striped = true,
  highlightOnHover = true,
  framed = true,
  density = "normal",
  stackOnNarrow,
  footer,
  wrapperClassName,
  wrapperStyle,
  className,
  children,
  ...props
}: TableProps) {
  return (
    <div
      className={cx(s.root, stackOnNarrow && s.stack, wrapperClassName)}
      style={wrapperStyle}
    >
      <div className={cx(s.wrap, framed && s.framed)} style={{ maxHeight }}>
        <table
          {...props}
          className={cx(
            s.table,
            striped && s.striped,
            highlightOnHover && s.hover,
            density === "compact" && s.compact,
            className,
          )}
        >
          {children}
        </table>
        {footer ? <div className={s.footer}>{footer}</div> : null}
      </div>
    </div>
  );
}
