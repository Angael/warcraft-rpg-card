/**
 * Why: one readable body for "how was this number computed" tooltips (hit chance, skill rank/bonus),
 * replacing raw multi-line strings like "WS(31) + MBB(30)". Rows are label → value, optional indented
 * sub-rows (sources), an optional total line and a muted note.
 * Use in: Tooltip `content` for calculations. Keep out: domain logic (callers build the rows).
 */
import type { ReactNode } from "react";
import s from "./Breakdown.module.css";

export type BreakdownRow = {
  label: ReactNode;
  value?: ReactNode;
  /** Indented source line under the previous row. */
  sub?: boolean;
  /** Section heading (no value, small caps). */
  heading?: boolean;
};

export interface BreakdownProps {
  title?: ReactNode;
  rows: BreakdownRow[];
  total?: { label: ReactNode; value: ReactNode };
  note?: ReactNode;
}

export function Breakdown({ title, rows, total, note }: BreakdownProps) {
  return (
    <div className={s.root}>
      {title ? <div className={s.title}>{title}</div> : null}
      {rows.length > 0 ? (
        <div className={s.rows}>
          {rows.map((row, index) =>
            row.heading ? (
              // biome-ignore lint/suspicious/noArrayIndexKey: static list
              <div key={index} className={s.heading}>
                {row.label}
              </div>
            ) : (
              <div
                // biome-ignore lint/suspicious/noArrayIndexKey: static list
                key={index}
                className={row.sub ? `${s.row} ${s.sub}` : s.row}
              >
                <span className={s.label}>{row.label}</span>
                {row.value !== undefined ? (
                  <span className={s.value}>{row.value}</span>
                ) : null}
              </div>
            ),
          )}
        </div>
      ) : null}
      {total ? (
        <div className={`${s.row} ${s.total}`}>
          <span className={s.label}>{total.label}</span>
          <span className={s.value}>{total.value}</span>
        </div>
      ) : null}
      {note ? <div className={s.note}>{note}</div> : null}
    </div>
  );
}
