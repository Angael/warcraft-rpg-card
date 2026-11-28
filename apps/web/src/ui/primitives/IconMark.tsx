/**
 * Why: one "icon in a tinted tile" instead of a hand-rolled square per screen (metric icons, hero icons, kind
 * icons, empty-state icons). Coloured by a semantic `tone`, sized on a fixed scale.
 * Use in: anywhere an icon needs a backdrop to read as a marker. A bare inline icon needs no IconMark.
 * Keep out: interactivity (wrap it in a PlainButton/IconButton instead).
 */
import type { CSSProperties, ReactNode } from "react";
import s from "./IconMark.module.css";
import { type Tone, cx, toneVar } from "./styleProps";

export type IconMarkSize = "xs" | "sm" | "md" | "lg" | "xl";

export type IconMarkProps = {
  children: ReactNode;
  tone?: Tone;
  /** `light`: tinted backdrop (default); `filled`: solid tone gradient; `outline`: bordered, no fill. */
  variant?: "light" | "filled" | "outline";
  /** xs 22px · sm 28 · md 34 · lg 40 · xl 48. */
  size?: IconMarkSize;
  shape?: "rounded" | "circle";
  className?: string;
  style?: CSSProperties;
};

export function IconMark({
  children,
  tone = "neutral",
  variant = "light",
  size = "md",
  shape = "rounded",
  className,
  style,
}: IconMarkProps) {
  return (
    <span
      aria-hidden
      className={cx(
        s.mark,
        s[variant],
        s[`size-${size}`],
        shape === "circle" && s.circle,
        className,
      )}
      style={{ "--tone": toneVar(tone), ...style } as CSSProperties}
    >
      {children}
    </span>
  );
}
