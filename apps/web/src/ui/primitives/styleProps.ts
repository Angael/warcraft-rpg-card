/**
 * Why: the small set of style shorthands layout/text primitives accept (size, position, typography, semantic
 * colour), resolved to design tokens (src/ui/tokens.css). Deliberately NOT a Mantine clone: no margin/padding
 * shorthands (spacing comes from a parent Stack/Group `gap`, Card `padding`, or CSS), and colours are semantic
 * names only (`c="muted"`, `c="danger"`), never palette hues.
 * Use in: Box/Stack/Group/SimpleGrid/Text/Title. Actions (Button/IconButton/Badge) take no style shorthands.
 */
import type { CSSProperties } from "react";

export type SpacingKey = "xs" | "sm" | "md" | "lg" | "xl";
export type Spacing = SpacingKey | number | string;
export type FontSizeKey = SpacingKey;

/** Semantic colour roles a component can be tinted with. Defined in tokens.css as --tone-*. */
export type Tone =
  | "accent"
  | "neutral"
  | "success"
  | "warning"
  | "danger"
  | "info"
  | "magic";

export const TONES: readonly Tone[] = [
  "accent",
  "neutral",
  "success",
  "warning",
  "danger",
  "info",
  "magic",
];

/** Text colour: an ink level (--text-*) or a tone (--tone-*). */
export type TextColor =
  | "inherit"
  | "default"
  | "secondary"
  | "muted"
  | "faint"
  | "link"
  | Tone;

export interface StyleProps {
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
  c?: TextColor;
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
const TONE_SET = new Set<string>(TONES);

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

export const toneVar = (tone: Tone) => `var(--tone-${tone})`;

/** Resolve a semantic colour name to its token. */
export const color = (v: TextColor | undefined): string | undefined => {
  if (v === undefined) return undefined;
  if (v === "inherit") return "inherit";
  if (v === "default") return "var(--text)";
  if (TONE_SET.has(v)) return toneVar(v as Tone);
  return `var(--text-${v})`;
};

const STYLE_KEYS = new Set<string>([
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
    if (STYLE_KEYS.has(k)) (sp as Record<string, unknown>)[k] = v;
    else rest[k] = v;
  }
  const s: CSSProperties = {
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
