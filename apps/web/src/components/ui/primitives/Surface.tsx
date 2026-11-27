/**
 * Why: surface primitives: Card (parchment panel), Badge (tinted label) and Button/IconButton (actions).
 * One `color` + `variant` model across all three, driven by a single `--tone` CSS var, so any palette hue
 * works in every variant without per-colour CSS.
 * Use in: anything clickable or framed. Overlays (Tooltip, Dialog, Menu) live in their own files.
 */
import type { CSSProperties, ReactNode } from "react";
import { Box, type BoxProps } from "./Layout";
import s from "./Surface.module.css";
import { cx, color as resolveColor, spacing } from "./styleProps";

export type Variant = "filled" | "light" | "outline" | "subtle" | "default";
export type Size = "xs" | "sm" | "md" | "lg" | "xl";

const toneStyle = (c: string | undefined, style: unknown): CSSProperties => ({
  ...(c ? ({ "--tone": resolveColor(c) } as CSSProperties) : null),
  ...(style as CSSProperties),
});

/* ---------- Card ---------- */

export type CardProps = BoxProps & {
  /** `panel`: main parchment tile; `inset`: flat nested block; `float`: popover surface. */
  tone?: "panel" | "inset" | "float";
  padding?: Size | number | string;
  withBorder?: boolean;
  interactive?: boolean;
};

export function Card({
  tone = "panel",
  padding = "md",
  withBorder = true,
  interactive,
  className,
  style,
  ...props
}: CardProps) {
  return (
    <Box
      {...props}
      className={cx(
        s.card,
        s[tone],
        !withBorder && s.borderless,
        interactive && s.interactive,
        className,
      )}
      style={{ padding: spacing(padding), ...(style as CSSProperties) }}
    />
  );
}

/* ---------- Badge ---------- */

export type BadgeProps = BoxProps & {
  color?: string;
  variant?: Variant | "dot";
  size?: Size;
  leftSection?: ReactNode;
};

export function Badge({
  color = "orange",
  variant = "light",
  size = "md",
  leftSection,
  className,
  style,
  children,
  ...props
}: BadgeProps) {
  return (
    <Box
      component="span"
      {...props}
      className={cx(s.badge, s[`v-${variant}`], s[`badge-${size}`], className)}
      style={toneStyle(color, style)}
    >
      {leftSection ? <span className={s.section}>{leftSection}</span> : null}
      <span className={s.label}>{children}</span>
    </Box>
  );
}

/* ---------- Button ---------- */

export type ButtonProps = BoxProps & {
  color?: string;
  variant?: Variant;
  size?: Size | `compact-${Size}`;
  leftSection?: ReactNode;
  rightSection?: ReactNode;
  fullWidth?: boolean;
  loading?: boolean;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
};

export function Button({
  color = "orange",
  variant = "filled",
  size = "sm",
  leftSection,
  rightSection,
  fullWidth,
  loading,
  disabled,
  component = "button",
  type = "button",
  className,
  style,
  children,
  ...props
}: ButtonProps) {
  return (
    <Box
      component={component}
      type={component === "button" ? type : undefined}
      disabled={component === "button" ? disabled || loading : undefined}
      aria-disabled={disabled || undefined}
      data-loading={loading || undefined}
      {...props}
      className={cx(
        s.button,
        s[`v-${variant}`],
        s[`btn-${size}`],
        fullWidth && s.fullWidth,
        className,
      )}
      style={toneStyle(color, style)}
    >
      {leftSection ? <span className={s.section}>{leftSection}</span> : null}
      <span className={s.label}>{children}</span>
      {rightSection ? <span className={s.section}>{rightSection}</span> : null}
      {loading ? <span className={s.spinner} aria-hidden /> : null}
    </Box>
  );
}

/* ---------- IconButton ---------- */

export type IconButtonProps = BoxProps & {
  /** Required: icon-only buttons need an accessible name. */
  "aria-label": string;
  color?: string;
  variant?: Variant;
  size?: Size | number;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
};

export function IconButton({
  color = "gray",
  variant = "subtle",
  size = "md",
  disabled,
  component = "button",
  type = "button",
  className,
  style,
  ...props
}: IconButtonProps) {
  const px = typeof size === "number" ? size : undefined;
  return (
    <Box
      component={component}
      type={component === "button" ? type : undefined}
      disabled={component === "button" ? disabled : undefined}
      {...props}
      className={cx(
        s.button,
        s.icon,
        s[`v-${variant}`],
        px === undefined && s[`icon-${size}`],
        className,
      )}
      style={toneStyle(color, {
        ...(px ? { width: px, height: px } : null),
        ...(style as CSSProperties),
      })}
    />
  );
}
