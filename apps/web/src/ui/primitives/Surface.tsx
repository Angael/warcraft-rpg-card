/**
 * Why: surface primitives: Card (parchment panel), Badge (tinted label) and Button/IconButton (actions).
 * One `tone` + `variant` model across all of them, driven by a single `--tone` CSS var set from a semantic
 * tone token (accent, danger, …), so every tone works in every variant without per-colour CSS.
 * Actions take no style shorthands (no m/mt/w/c…): place them with the parent's `gap`, style them with
 * `variant`/`tone`/`size`, and reach for `className` only for real one-offs.
 * PlainButton is the escape hatch for custom clickable areas (rows, chips, avatar triggers): a native button
 * with the browser chrome reset and a focus ring, styled entirely by the caller's className.
 * Use in: anything clickable or framed. Overlays (Tooltip, Dialog, Menu) live in their own files.
 */
import type {
  ButtonHTMLAttributes,
  CSSProperties,
  ElementType,
  ReactNode,
  Ref,
} from "react";
import { Box, type BoxProps } from "./Layout";
import { Spinner } from "./Spinner";
import s from "./Surface.module.css";
import { Tooltip, type TooltipProps } from "./Tooltip";
import { type Tone, cx, spacing, toneVar } from "./styleProps";

export type Variant = "filled" | "light" | "outline" | "subtle" | "default";
export type Size = "xs" | "sm" | "md" | "lg" | "xl";

const toneStyle = (tone: Tone, style?: CSSProperties): CSSProperties => ({
  ...({ "--tone": toneVar(tone) } as CSSProperties),
  ...style,
});

/** Native attributes an action accepts, plus link targets when `component` renders an <a>/<Link>. */
type ActionAttrs = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "color" | "type" | "disabled"
> & {
  /** Render as another element/component (e.g. `"a"`, react-router `Link`). */
  component?: ElementType;
  href?: string;
  to?: string;
  target?: string;
  rel?: string;
  download?: string | boolean;
  ref?: Ref<HTMLElement>;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
};

/* ---------- Card ---------- */

export type CardProps = BoxProps & {
  /** `panel`: main parchment tile; `inset`: flat nested block; `float`: popover surface. */
  surface?: "panel" | "inset" | "float";
  padding?: Size | number | string;
  withBorder?: boolean;
  interactive?: boolean;
};

export function Card({
  surface = "panel",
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
        s[surface],
        !withBorder && s.borderless,
        interactive && s.interactive,
        className,
      )}
      style={{ "--card-padding": spacing(padding), ...style } as CSSProperties}
    />
  );
}

/* ---------- Badge ---------- */

export type BadgeProps = {
  tone?: Tone;
  variant?: Variant | "dot";
  size?: Size;
  leftSection?: ReactNode;
  /** Small caps label by default; `false` for sentence-case content (names, numbers with units). */
  uppercase?: boolean;
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
};

export function Badge({
  tone = "accent",
  variant = "light",
  size = "md",
  leftSection,
  uppercase = true,
  className,
  style,
  children,
}: BadgeProps) {
  return (
    <span
      className={cx(
        s.badge,
        s[`v-${variant}`],
        s[`badge-${size}`],
        !uppercase && s.normalCase,
        className,
      )}
      style={toneStyle(tone, style)}
    >
      {leftSection ? <span className={s.section}>{leftSection}</span> : null}
      <span className={s.label}>{children}</span>
    </span>
  );
}

/* ---------- Button ---------- */

export type ButtonProps = ActionAttrs & {
  tone?: Tone;
  variant?: Variant;
  size?: Size | `compact-${Size}`;
  leftSection?: ReactNode;
  rightSection?: ReactNode;
  fullWidth?: boolean;
  loading?: boolean;
};

export function Button({
  tone = "accent",
  variant = "filled",
  size = "sm",
  leftSection,
  rightSection,
  fullWidth,
  loading,
  disabled,
  component: C = "button",
  type = "button",
  className,
  style,
  children,
  ...props
}: ButtonProps) {
  const native = C === "button";
  return (
    <C
      type={native ? type : undefined}
      disabled={native ? disabled || loading : undefined}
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
      style={toneStyle(tone, style)}
    >
      {leftSection ? <span className={s.section}>{leftSection}</span> : null}
      <span className={s.label}>{children}</span>
      {rightSection ? <span className={s.section}>{rightSection}</span> : null}
      {loading ? <Spinner className={s.spinner} /> : null}
    </C>
  );
}

/* ---------- IconButton ---------- */

/**
 * An icon alone doesn't say what it does, so the hint is part of the API:
 * - `tooltip="Usuń"`: shown on hover/focus and used as the accessible name.
 * - `tooltip={<rich node>}`: needs an explicit `aria-label`.
 * - `tooltip={null}`: deliberate opt-out (meaning is obvious from context, e.g. a close ✕ in a dialog
 *   header); still needs `aria-label`.
 */
type IconButtonHint =
  | { tooltip: string; "aria-label"?: string }
  | { tooltip: Exclude<ReactNode, string> | null; "aria-label": string };

export type IconButtonProps = Omit<ActionAttrs, "aria-label" | "children"> &
  IconButtonHint & {
    children: ReactNode;
    tone?: Tone;
    variant?: Variant;
    size?: Size | number;
    tooltipProps?: Omit<TooltipProps, "children" | "label">;
  };

export function IconButton({
  tone = "neutral",
  variant = "subtle",
  size = "md",
  disabled,
  component: C = "button",
  type = "button",
  className,
  style,
  tooltip,
  tooltipProps,
  "aria-label": ariaLabel,
  ...props
}: IconButtonProps) {
  const px = typeof size === "number" ? size : undefined;
  const native = C === "button";
  const button = (
    <C
      type={native ? type : undefined}
      disabled={native ? disabled : undefined}
      aria-label={
        ariaLabel ?? (typeof tooltip === "string" ? tooltip : undefined)
      }
      {...props}
      className={cx(
        s.button,
        s.icon,
        s[`v-${variant}`],
        px === undefined && s[`icon-${size}`],
        className,
      )}
      style={toneStyle(tone, {
        ...(px ? { width: px, height: px } : null),
        ...style,
      })}
    />
  );
  if (tooltip === null || tooltip === undefined || tooltip === "")
    return button;
  return (
    <Tooltip label={tooltip} {...tooltipProps}>
      {button}
    </Tooltip>
  );
}

/* ---------- PlainButton ---------- */

export type PlainButtonProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "type"
> & {
  type?: "button" | "submit" | "reset";
  ref?: Ref<HTMLButtonElement>;
};

/** A native `<button>` with no visual styling of its own (reset + focus ring). Style it via `className`. */
export function PlainButton({
  type = "button",
  className,
  ...props
}: PlainButtonProps) {
  return <button type={type} {...props} className={cx(s.plain, className)} />;
}
