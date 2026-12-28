/**
 * Why: what the GM draws over a picture (lines, arrows, pen strokes, labels) and what makes a picture a map (its scale
 * and a travel speed), with the checks an edit must pass and the lengths a map turns lines into.
 * Shapes are vectors in the picture's own pixels, so they follow the picture wherever it is zoomed or turned.
 * Use in: notes.ts (the edits that carry them) and the web app's drawing layer. Keep out: rendering and storage.
 */
export const MAX_SHAPES = 300;
/** Points of one shape. */
export const MAX_SHAPE_POINTS = 1000;
/** Points of a whole drawing. */
export const MAX_DRAWING_POINTS = 8000;
export const MAX_LABEL = 200;
const MAX_COORDINATE = 100_000;

export const DRAW_TONES = [
  "danger",
  "warning",
  "success",
  "info",
  "magic",
  "neutral",
] as const;
export type DrawTone = (typeof DRAW_TONES)[number];

export const SHAPE_KINDS = ["line", "arrow", "pen", "text", "pin"] as const;
export type ShapeKind = (typeof SHAPE_KINDS)[number];

export interface Shape {
  /** Made by the drawer; unique within the drawing. */
  id: string;
  kind: ShapeKind;
  tone: DrawTone;
  /** x, y, x, y… in picture pixels. A pin or label has one point (where it starts), the others two or more. */
  points: number[];
  /** Labels only. */
  text?: string;
}

export const MAP_UNITS = ["km", "mi", "m"] as const;
export type MapUnit = (typeof MAP_UNITS)[number];
export const DEFAULT_PER_DAY = 30;
export const MAX_PER_DAY = 10_000;

export interface NoteMap {
  /** How many `unit`s one picture pixel is; null = no scale yet. */
  perPx: number | null;
  unit: MapUnit;
  /** How far one gets in a day, in `unit`s; lengths show as travel time. */
  perDay: number;
}

export const newMap = (): NoteMap => ({
  perPx: null,
  unit: "km",
  perDay: DEFAULT_PER_DAY,
});

const SHAPE_ID = /^[\w-]{1,40}$/;
const isOneOf = <T extends string>(
  list: readonly T[],
  value: unknown,
): value is T => (list as readonly unknown[]).includes(value);
const isPositive = (value: unknown, max: number): value is number =>
  typeof value === "number" &&
  Number.isFinite(value) &&
  value > 0 &&
  value <= max;

const parseShape = (input: unknown): Shape | null => {
  if (!input || typeof input !== "object") return null;
  const { id, kind, tone, points, text } = input as Record<string, unknown>;
  if (
    typeof id !== "string" ||
    !SHAPE_ID.test(id) ||
    !isOneOf(SHAPE_KINDS, kind) ||
    !isOneOf(DRAW_TONES, tone) ||
    !Array.isArray(points) ||
    points.length % 2 !== 0 ||
    points.length > MAX_SHAPE_POINTS * 2 ||
    !points.every(
      (value) =>
        typeof value === "number" &&
        Number.isFinite(value) &&
        Math.abs(value) <= MAX_COORDINATE,
    )
  )
    return null;
  const rounded = points.map((value) => Math.round(value * 10) / 10);
  if (kind === "pin")
    return rounded.length === 2 && text === undefined
      ? { id, kind, tone, points: rounded }
      : null;
  if (kind === "text")
    return rounded.length === 2 &&
      typeof text === "string" &&
      text.trim() &&
      text.length <= MAX_LABEL
      ? { id, kind, tone, points: rounded, text }
      : null;
  return rounded.length >= 4 && text === undefined
    ? { id, kind, tone, points: rounded }
    : null;
};

/** A whole drawing from an edit; null when anything in it is wrong. */
export const parseDrawing = (input: unknown): Shape[] | null => {
  if (!Array.isArray(input) || input.length > MAX_SHAPES) return null;
  const shapes = input.map(parseShape);
  if (shapes.some((shape) => !shape)) return null;
  const valid = shapes as Shape[];
  const total = valid.reduce((sum, { points }) => sum + points.length / 2, 0);
  const ids = new Set(valid.map(({ id }) => id));
  return total <= MAX_DRAWING_POINTS && ids.size === valid.length
    ? valid
    : null;
};

export const parseMap = (input: unknown): NoteMap | null => {
  if (!input || typeof input !== "object") return null;
  const { perPx, unit, perDay } = input as Record<string, unknown>;
  return (perPx === null || isPositive(perPx, MAX_COORDINATE)) &&
    isOneOf(MAP_UNITS, unit) &&
    isPositive(perDay, MAX_PER_DAY)
    ? { perPx, unit, perDay }
    : null;
};

/** Length in picture pixels, summed over the segments. */
export const pixelLength = (points: readonly number[]) => {
  let sum = 0;
  for (let i = 2; i + 1 < points.length; i += 2)
    sum += Math.hypot(
      (points[i] as number) - (points[i - 2] as number),
      (points[i + 1] as number) - (points[i - 1] as number),
    );
  return sum;
};

/** The scale that makes a segment this many pixels long `length` units long. */
export const scaleFrom = (pixels: number, length: number) =>
  pixels > 0 && length > 0 ? length / pixels : null;

const number = (value: number, digits: number) =>
  value.toLocaleString("pl-PL", { maximumFractionDigits: digits });

/** "42 km", "1,2 km", "350 m". */
export const formatDistance = (value: number, unit: MapUnit) =>
  `${number(value, value < 10 ? 1 : 0)} ${unit}`;

/** Travel days, to the half: "<½ dnia", "~½ dnia", "~1 dzień", "~1,5 dnia", "~4 dni". */
export const formatDays = (days: number) => {
  if (days < 0.25) return "<½ dnia";
  const halves = Math.max(1, Math.round(days * 2));
  if (halves === 1) return "~½ dnia";
  if (halves === 2) return "~1 dzień";
  const value = halves / 2;
  return `~${number(value, 1)} ${halves % 2 ? "dnia" : "dni"}`;
};

/** "42 km · ~1,5 dnia" for a line on a map with a scale; null without one. */
export const mapLengthLabel = (
  map: NoteMap | undefined,
  points: readonly number[],
): string | null => {
  if (!map?.perPx) return null;
  const length = pixelLength(points) * map.perPx;
  return `${formatDistance(length, map.unit)} · ${formatDays(length / map.perDay)}`;
};
