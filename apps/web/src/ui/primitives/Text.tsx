/**
 * Why: typography primitives (Text, Title) replacing Mantine's, with the same size/c/fw/span/lineClamp/
 * truncate props so migration is an import swap. Sizes map to --fs-* tokens; `c` takes semantic colours (muted, faint, danger…).
 * Use in: all copy. Headings: Title order={1..6}.
 */
import type { CSSProperties } from "react";
import { Box, type BoxProps } from "./Layout";
import s from "./Text.module.css";
import { type FontSizeKey, cx, fontSize } from "./styleProps";

const SIZE_KEYS = new Set(["xs", "sm", "md", "lg", "xl"]);

export type TextProps = BoxProps & {
  size?: FontSizeKey | number | string;
  /** Render inline (`<span>`) instead of a block `<p>`. */
  span?: boolean;
  lineClamp?: number;
  truncate?: boolean;
  /** Inherit font size/colour/weight from the parent. */
  inherit?: boolean;
};

export function Text({
  size,
  span,
  lineClamp,
  truncate,
  inherit,
  component,
  className,
  style,
  ...props
}: TextProps) {
  const key =
    typeof size === "string" && SIZE_KEYS.has(size) ? size : undefined;
  return (
    <Box
      component={component ?? (span ? "span" : "p")}
      {...props}
      className={cx(
        s.text,
        inherit && s.inherit,
        truncate && s.truncate,
        lineClamp ? s.clamp : null,
        className,
      )}
      style={{
        fontSize: inherit ? undefined : fontSize(size ?? "md"),
        lineHeight: inherit || !key ? undefined : `var(--lh-${key})`,
        WebkitLineClamp: lineClamp,
        ...(style as CSSProperties),
      }}
    />
  );
}

export type TitleProps = BoxProps & { order?: 1 | 2 | 3 | 4 | 5 | 6 };

export function Title({ order = 1, className, ...props }: TitleProps) {
  return (
    <Box
      component={`h${order}`}
      {...props}
      className={cx(s.title, s[`h${order}`], className)}
    />
  );
}

/** A keyboard key cap (`<kbd>`), e.g. for shortcut hints. */
export function Kbd({ className, ...props }: Omit<BoxProps, "component">) {
  return <Box component="kbd" {...props} className={cx(s.kbd, className)} />;
}
