/**
 * Why: typography primitives. Text works like plain CSS text: every prop you leave out is INHERITED from the
 * parent (size, weight, colour, line height), and every prop you set cascades to its children. So a bare
 * `<Text as="span">` inside a sentence matches the sentence, and `<Text size="sm" color="muted">` around a
 * block styles everything inside it.
 * Props are the plain names you'd guess: as, size, weight, color, align, uppercase, truncate, lineClamp.
 * Anything else (width, letter-spacing, line-height tweaks…) goes in `style` or a CSS-module class; a
 * className always wins over the props (zero-specificity CSS).
 * Use in: all copy. Headings: Title order={1..6}. Keyboard keys: Kbd.
 */
import type { ElementType, HTMLAttributes, Ref } from "react";
import s from "./Text.module.css";
import { type TextColor, cx } from "./styleProps";

export type TextSize = "xs" | "sm" | "md" | "lg" | "xl";
export type TextWeight = "regular" | "medium" | "semibold" | "bold" | "black";

export type TextProps = Omit<HTMLAttributes<HTMLElement>, "color"> & {
  /** Element to render. `p` (block paragraph) by default; `span` for inline runs. */
  as?: "p" | "span" | "div" | "label" | "strong" | "em" | "small";
  /** Font size + matching line height. Unset: inherited. */
  size?: TextSize;
  /** Unset: inherited. regular 400 · medium 500 · semibold 600 · bold 700 · black 800. */
  weight?: TextWeight;
  /** Semantic colour (ink level or tone). Unset: inherited. */
  color?: TextColor;
  align?: "left" | "center" | "right";
  uppercase?: boolean;
  /** One line, cut with an ellipsis. */
  truncate?: boolean;
  /** Cut after N lines with an ellipsis. */
  lineClamp?: number;
  /** For `as="label"`. */
  htmlFor?: string;
  ref?: Ref<HTMLElement>;
};

export function Text({
  as = "p",
  size,
  weight,
  color,
  align,
  uppercase,
  truncate,
  lineClamp,
  className,
  style,
  ...props
}: TextProps) {
  const C = as as ElementType;
  return (
    <C
      {...props}
      className={cx(
        s.text,
        size && s[`size-${size}`],
        weight && s[`weight-${weight}`],
        color && s[`color-${color}`],
        align && s[`align-${align}`],
        uppercase && s.uppercase,
        truncate && s.truncate,
        lineClamp ? s.clamp : null,
        className,
      )}
      style={lineClamp ? { WebkitLineClamp: lineClamp, ...style } : style}
    />
  );
}

export type TitleProps = Omit<HTMLAttributes<HTMLHeadingElement>, "color"> & {
  /** Heading level: h1…h6, each with its own size from the type scale. */
  order?: 1 | 2 | 3 | 4 | 5 | 6;
  ref?: Ref<HTMLHeadingElement>;
};

export function Title({ order = 1, className, ...props }: TitleProps) {
  const H = `h${order}` as const;
  return <H {...props} className={cx(s.title, s[`h${order}`], className)} />;
}

/** A keyboard key cap (`<kbd>`), e.g. for shortcut hints. */
export function Kbd({ className, ...props }: HTMLAttributes<HTMLElement>) {
  return <kbd {...props} className={cx(s.kbd, className)} />;
}
