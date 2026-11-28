/**
 * Why: the one horizontal meter (XP to next level, pool usage), replacing Mantine Progress.
 * A track + tone-coloured fill; `value` is a percentage, clamped to 0–100.
 * Use in: any "how far along" bar. Pass `aria-label` (or `aria-labelledby`) so the bar is announced.
 */
import type { CSSProperties } from "react";
import s from "./Progress.module.css";
import { type Tone, cx, toneVar } from "./styleProps";

export type ProgressProps = {
  /** Percentage 0–100 (clamped). */
  value: number;
  tone?: Tone;
  /** xs 4px · sm 6px · md 10px. */
  size?: "xs" | "sm" | "md";
  "aria-label"?: string;
  "aria-labelledby"?: string;
  className?: string;
  style?: CSSProperties;
};

export function Progress({
  value,
  tone = "accent",
  size = "sm",
  className,
  style,
  ...aria
}: ProgressProps) {
  const pct = Number.isFinite(value) ? Math.min(100, Math.max(0, value)) : 0;
  return (
    // biome-ignore lint/a11y/useFocusableInteractive: a progressbar is read-only status, not a control
    <div
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(pct)}
      {...aria}
      className={cx(s.track, s[`size-${size}`], className)}
      style={{ "--progress-tone": toneVar(tone), ...style } as CSSProperties}
    >
      <div className={s.fill} style={{ width: `${pct}%` }} />
    </div>
  );
}
