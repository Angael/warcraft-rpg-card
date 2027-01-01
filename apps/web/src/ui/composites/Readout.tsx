/**
 * Why: a number set like a ledger entry: small-caps label over a large tabular figure, with an optional
 * "of max" meter, and `FactStrip` to line several up between hairline rules. Replaces the pill counters
 * ("Wykorzystane PU 12") in tile headers and the fact pills in heroes and item stats.
 * Use in: tile header counters, dialog header budgets, hero/item fact rows. A framed label+value card
 * inside a grid is Stat.
 */
import type { CSSProperties, ReactNode } from "react";
import { type Tone, Tooltip, cx } from "../primitives";
import s from "./Readout.module.css";

export type ReadoutProps = {
  label: ReactNode;
  value: ReactNode;
  /** Draws "/max" after the value and a thin meter of value/max under it. */
  max?: number;
  /** How `max` is printed (e.g. a decimal comma). Defaults to `max`. */
  maxLabel?: ReactNode;
  /** For the meter, when `value` is a formatted node. Defaults to `value` when it is a number. */
  amount?: number;
  /** Colours the figure (and meter). */
  tone?: Tone;
  /** Small icon before the label. */
  icon?: ReactNode;
  /** Rules explanation in a Tooltip on the label. */
  hint?: ReactNode;
  size?: "sm" | "md" | "lg";
  align?: "start" | "end";
  /** Label and figure on one line, without the meter (dialog headers). */
  inline?: boolean;
  className?: string;
  style?: CSSProperties;
};

export function Readout({
  label,
  value,
  max,
  maxLabel,
  amount,
  tone,
  icon,
  hint,
  size = "md",
  align = "start",
  inline = false,
  className,
  style,
}: ReadoutProps) {
  const n = amount ?? (typeof value === "number" ? value : undefined);
  const ratio =
    max !== undefined && max > 0 && n !== undefined
      ? Math.min(1, Math.max(0, n / max))
      : undefined;
  const labelNode = (
    <span
      className={cx(s.label, hint ? s.hinted : undefined)}
      tabIndex={hint ? 0 : undefined}
    >
      {icon ? <span className={s.icon}>{icon}</span> : null}
      {label}
    </span>
  );
  return (
    <span
      className={cx(
        s.readout,
        s[`size-${size}`],
        s[`align-${align}`],
        inline && s.inline,
        className,
      )}
      style={
        {
          ...(tone ? { "--readout-tone": `var(--tone-${tone})` } : null),
          ...style,
        } as CSSProperties
      }
      data-toned={tone ? "" : undefined}
    >
      {hint ? (
        <Tooltip label={hint} width={360}>
          {labelNode}
        </Tooltip>
      ) : (
        labelNode
      )}
      <span className={s.value}>
        {value}
        {max !== undefined ? (
          <span className={s.max}>/{maxLabel ?? max}</span>
        ) : null}
      </span>
      {ratio !== undefined && !inline ? (
        <span className={s.meter} aria-hidden="true">
          <span style={{ width: `${ratio * 100}%` }} />
        </span>
      ) : null}
    </span>
  );
}

/** Readouts in a row, divided by hairline rules; wraps on narrow screens. */
export function FactStrip({
  children,
  className,
  style,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div className={cx(s.strip, className)} style={style}>
      {children}
    </div>
  );
}
