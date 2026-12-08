/**
 * Why: the shared vocabulary of the primitives: the spacing scale, semantic tones and text colours, and `cx`.
 * Deliberately NO style shorthand props (no w/h/maw/pos/m/p…): size and place things with plain `style` or a
 * CSS-module class; space them with a parent Stack/Group `gap` or Card `padding`. Colours are semantic names
 * only (`color="muted"`, `tone="danger"`), never palette hues.
 * Use in: the primitives themselves; app code imports the types/values from `@/ui`.
 */
import type { ComponentPropsWithoutRef, ElementType } from "react";

export type SpacingKey = "xs" | "sm" | "md" | "lg" | "xl";
export type Spacing = SpacingKey | number | string;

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

/** Text colour: an ink level (--text-*) or a tone (--tone-*). Unset = inherited from the parent. */
export type TextColor =
  | "default"
  | "secondary"
  | "muted"
  | "faint"
  | "link"
  | Tone;

const SPACING_KEYS = new Set(["xs", "sm", "md", "lg", "xl"]);
const TONE_SET = new Set<string>(TONES);

export const spacing = (v: Spacing | undefined): string | undefined => {
  if (v === undefined) return undefined;
  if (typeof v === "number") return `${v}px`;
  return SPACING_KEYS.has(v) ? `var(--sp-${v})` : v;
};

export const toneVar = (tone: Tone) => `var(--tone-${tone})`;

/** Resolve a semantic colour name to its token. */
export const color = (v: TextColor | undefined): string | undefined => {
  if (v === undefined) return undefined;
  if (v === "default") return "var(--text)";
  if (TONE_SET.has(v)) return toneVar(v as Tone);
  return `var(--text-${v})`;
};

export const cx = (...names: (string | false | null | undefined)[]) =>
  names.filter(Boolean).join(" ") || undefined;

/**
 * Props of a component that renders as `component` (default element given by the caller): its own props win,
 * the rest are the target element's/component's props. Lets `<ActionCard component={Link} to="…">` typecheck.
 */
export type PolymorphicProps<C extends ElementType, Own> = Own &
  Omit<ComponentPropsWithoutRef<C>, keyof Own | "component"> & {
    component?: C;
  };
