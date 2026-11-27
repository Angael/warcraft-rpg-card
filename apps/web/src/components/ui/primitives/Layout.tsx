/**
 * Why: layout primitives (Box, Stack, Group, SimpleGrid) replacing Mantine's. Same prop names and spacing
 * scale (gap="sm", justify, align, wrap, grow) so migration is an import swap; output is a plain div with a
 * CSS-module class and token-based inline vars, no runtime theme.
 * Use in: any component that needs vertical/horizontal flow. Visual styling belongs in Card/Text/CSS modules.
 */
import type { CSSProperties, ElementType, HTMLAttributes, Ref } from "react";
import s from "./Layout.module.css";
import {
  type Spacing,
  type StyleProps,
  cx,
  extractStyleProps,
  spacing,
} from "./styleProps";

export type BoxProps = StyleProps &
  HTMLAttributes<HTMLElement> & {
    component?: ElementType;
    ref?: Ref<HTMLElement>;
    // Allow element-specific attributes (href, htmlFor, type…) when `component` changes the tag.
    [attr: `data-${string}`]: unknown;
  } & Record<string, unknown>;

export function Box({ component: C = "div", style, ...props }: BoxProps) {
  const [sp, rest] = extractStyleProps(props);
  return <C {...rest} style={{ ...sp, ...(style as CSSProperties) }} />;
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
  spacing?: Spacing;
  verticalSpacing?: Spacing;
};

export function SimpleGrid({
  cols = 1,
  minColWidth,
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
          ? `repeat(auto-fill, minmax(min(${min}, 100%), 1fr))`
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
