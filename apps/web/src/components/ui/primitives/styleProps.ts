/**
 * Why: shared shorthand style props (m/p/w/c/fw/…) for the UI primitives, with the same names and scale as
 * Mantine's, so replacing a Mantine layout component is a mechanical import swap. Values resolve to
 * design tokens (src/styles/tokens.css): spacing keys → --sp-*, font sizes → --fs-*, colours → --c-*.
 * Use in: primitives only (Box/Stack/Group/Text/…). Feature code should prefer CSS modules for anything
 * beyond a quick margin or colour tweak.
 */
import type { CSSProperties } from "react";

export type SpacingKey = "xs" | "sm" | "md" | "lg" | "xl";
export type Spacing = SpacingKey | number | string;
export type FontSizeKey = SpacingKey;

/** Palette colour: `"red"`, `"gray.7"`, `"dimmed"`, or any raw CSS colour. */
export type ColorValue = string;

export interface StyleProps {
  m?: Spacing;
  mt?: Spacing;
  mb?: Spacing;
  ml?: Spacing;
  mr?: Spacing;
  mx?: Spacing;
  my?: Spacing;
  p?: Spacing;
  pt?: Spacing;
  pb?: Spacing;
  pl?: Spacing;
  pr?: Spacing;
  px?: Spacing;
  py?: Spacing;
  w?: number | string;
  h?: number | string;
  miw?: number | string;
  maw?: number | string;
  mih?: number | string;
  mah?: number | string;
  pos?: CSSProperties["position"];
  top?: number | string;
  left?: number | string;
  right?: number | string;
  bottom?: number | string;
  display?: CSSProperties["display"];
  c?: ColorValue;
  bg?: ColorValue;
  fw?: CSSProperties["fontWeight"];
  fz?: FontSizeKey | number | string;
  lh?: number | string;
  ta?: CSSProperties["textAlign"];
  tt?: CSSProperties["textTransform"];
  td?: CSSProperties["textDecoration"];
  fs?: CSSProperties["fontStyle"];
  opacity?: number;
  flex?: CSSProperties["flex"];
}

const SPACING_KEYS = new Set(["xs", "sm", "md", "lg", "xl"]);

export const spacing = (v: Spacing | undefined): string | undefined => {
  if (v === undefined) return undefined;
  if (typeof v === "number") return `${v}px`;
  return SPACING_KEYS.has(v) ? `var(--sp-${v})` : v;
};

export const fontSize = (
  v: FontSizeKey | number | string | undefined,
): string | undefined => {
  if (v === undefined) return undefined;
  if (typeof v === "number") return `${v}px`;
  return SPACING_KEYS.has(v) ? `var(--fs-${v})` : v;
};

const size = (v: number | string | undefined) =>
  typeof v === "number" ? `${v}px` : v;

/** Resolve a palette name to a token: `red` → --c-red-6, `gray.7` → --c-gray-7, `dimmed` → --ink-muted. */
export const color = (v: ColorValue | undefined): string | undefined => {
  if (v === undefined) return undefined;
  if (v === "dimmed") return "var(--ink-muted)";
  if (v === "inherit" || v.startsWith("#") || v.includes("(")) return v;
  const m = /^([a-z]+)(?:\.(\d))?$/.exec(v);
  if (!m) return v;
  if (["white", "black", "transparent", "currentColor"].includes(v)) return v;
  return `var(--c-${m[1]}-${m[2] ?? "6"})`;
};

const STYLE_KEYS = new Set<keyof StyleProps>([
  "m",
  "mt",
  "mb",
  "ml",
  "mr",
  "mx",
  "my",
  "p",
  "pt",
  "pb",
  "pl",
  "pr",
  "px",
  "py",
  "w",
  "h",
  "miw",
  "maw",
  "mih",
  "mah",
  "pos",
  "top",
  "left",
  "right",
  "bottom",
  "display",
  "c",
  "bg",
  "fw",
  "fz",
  "lh",
  "ta",
  "tt",
  "td",
  "fs",
  "opacity",
  "flex",
]);

/** Split style props from the rest and turn them into an inline style object (merged under `style`). */
export function extractStyleProps<T extends StyleProps>(
  props: T,
): [CSSProperties, Omit<T, keyof StyleProps>] {
  const rest: Record<string, unknown> = {};
  const sp: StyleProps = {};
  for (const [k, v] of Object.entries(props)) {
    if (STYLE_KEYS.has(k as keyof StyleProps))
      (sp as Record<string, unknown>)[k] = v;
    else rest[k] = v;
  }
  const s: CSSProperties = {
    margin: spacing(sp.m),
    marginTop: spacing(sp.mt ?? sp.my),
    marginBottom: spacing(sp.mb ?? sp.my),
    marginLeft: spacing(sp.ml ?? sp.mx),
    marginRight: spacing(sp.mr ?? sp.mx),
    padding: spacing(sp.p),
    paddingTop: spacing(sp.pt ?? sp.py),
    paddingBottom: spacing(sp.pb ?? sp.py),
    paddingLeft: spacing(sp.pl ?? sp.px),
    paddingRight: spacing(sp.pr ?? sp.px),
    width: size(sp.w),
    height: size(sp.h),
    minWidth: size(sp.miw),
    maxWidth: size(sp.maw),
    minHeight: size(sp.mih),
    maxHeight: size(sp.mah),
    position: sp.pos,
    top: size(sp.top),
    left: size(sp.left),
    right: size(sp.right),
    bottom: size(sp.bottom),
    display: sp.display,
    color: color(sp.c),
    background: color(sp.bg),
    fontWeight: sp.fw,
    fontSize: fontSize(sp.fz),
    lineHeight: sp.lh,
    textAlign: sp.ta,
    textTransform: sp.tt,
    textDecoration: sp.td,
    fontStyle: sp.fs,
    opacity: sp.opacity,
    flex: sp.flex,
  };
  for (const key of Object.keys(s) as (keyof CSSProperties)[]) {
    if (s[key] === undefined) delete s[key];
  }
  return [s, rest as Omit<T, keyof StyleProps>];
}

export const cx = (...names: (string | false | null | undefined)[]) =>
  names.filter(Boolean).join(" ") || undefined;
