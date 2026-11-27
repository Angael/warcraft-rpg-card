/**
 * Why: layout primitives (Box, Stack, Group, SimpleGrid, Divider) replacing Mantine's. Each takes only its layout
 * props (gap, align, justify, wrap, grow, cols) on the token spacing scale, plus normal HTML attributes. No style
 * shorthands: width, position, max-width… go in `style` or a CSS-module class.
 * Use in: any component that needs vertical/horizontal flow. Visual styling belongs in Card/Text/CSS modules.
 */
import type { CSSProperties, ElementType, HTMLAttributes, Ref } from "react";
import s from "./Layout.module.css";
import { type Spacing, cx, spacing } from "./styleProps";

export type BoxProps = Omit<HTMLAttributes<HTMLElement>, "color"> & {
  component?: ElementType;
  ref?: Ref<HTMLElement>;
  // Element-specific attributes for when `component` changes the tag. No open index signature on
  // purpose: unknown props (e.g. leftover Mantine `mt`) must fail typecheck, not leak into the DOM.
  htmlFor?: string;
  href?: string;
  to?: string;
  target?: string;
  rel?: string;
  type?: string;
};

export function Box({ component: C = "div", ...props }: BoxProps) {
  return <C {...props} />;
}

type Align = CSSProperties["alignItems"];
type Justify = CSSProperties["justifyContent"];

export type StackProps = BoxProps & {
  gap?: Spacing;
  align?: Align;
  justify?: Justify;
};

export function Stack({
  gap = "md",
  align,
  justify,
  className,
  style,
  ...props
}: StackProps) {
  return (
    <Box
      {...props}
      className={cx(s.stack, className)}
      style={{
        gap: spacing(gap),
        alignItems: align,
        justifyContent: justify,
        ...(style as CSSProperties),
      }}
    />
  );
}

export type GroupProps = BoxProps & {
  gap?: Spacing;
  align?: Align;
  justify?: Justify;
  wrap?: CSSProperties["flexWrap"];
  /** Children share the row width equally (Mantine `grow`). */
  grow?: boolean;
};

export function Group({
  gap = "md",
  align = "center",
  justify = "flex-start",
  wrap = "wrap",
  grow,
  className,
  style,
  ...props
}: GroupProps) {
  return (
    <Box
      {...props}
      className={cx(s.group, grow && s.grow, className)}
      style={{
        gap: spacing(gap),
        alignItems: align,
        justifyContent: justify,
        flexWrap: wrap,
        ...(style as CSSProperties),
      }}
    />
  );
}

export type SimpleGridProps = BoxProps & {
  cols?: number;
  /** Minimum column width; switches to auto-fill columns (responsive without breakpoints). */
  minColWidth?: number | string;
  /** With `minColWidth`: collapse empty tracks so items stretch to fill the row (auto-fit instead of auto-fill). */
  fill?: boolean;
  spacing?: Spacing;
  verticalSpacing?: Spacing;
};

export function SimpleGrid({
  cols = 1,
  minColWidth,
  fill = false,
  spacing: gap = "md",
  verticalSpacing,
  className,
  style,
  ...props
}: SimpleGridProps) {
  const min =
    typeof minColWidth === "number" ? `${minColWidth}px` : minColWidth;
  return (
    <Box
      {...props}
      className={cx(s.grid, className)}
      style={{
        gridTemplateColumns: min
          ? `repeat(${fill ? "auto-fit" : "auto-fill"}, minmax(min(${min}, 100%), 1fr))`
          : `repeat(${cols}, minmax(0, 1fr))`,
        columnGap: spacing(gap),
        rowGap: spacing(verticalSpacing ?? gap),
        ...(style as CSSProperties),
      }}
    />
  );
}

export function Divider({
  className,
  label,
  ...props
}: BoxProps & { label?: string }) {
  if (label) {
    return (
      <Box {...props} className={cx(s.dividerLabeled, className)}>
        <span>{label}</span>
      </Box>
    );
  }
  return <Box component="hr" {...props} className={cx(s.divider, className)} />;
}
