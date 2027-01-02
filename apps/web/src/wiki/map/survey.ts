/**
 * Why: a region in detail. `surveys/*` hold what was read off the game's chart of a zone, in the chart's own pixels;
 * here it becomes map units and takes the place of what the generator guessed there. A new region needs a new file in
 * `surveys`, the chart's corners (UiMapAssignment) and an entry in CHARTS.
 * Use in: worldMap (borders, places), mapPainter and ground. Keep out: drawing.
 */
import duskwood from "./surveys/duskwood";
import type { Line } from "./worldMap";
import type { Place, PlaceKind } from "./worldMapData";
import { FRAMES } from "./worldMapShapes";

export type Mark =
  | "house"
  | "chapel"
  | "tower"
  | "portal"
  | "cave"
  | "tent"
  | "cross"
  | "stone";

export type SurveyChart = {
  region: string;
  /** Edges of the zone's chart in game coordinates and the size of its picture. */
  chart: {
    frame: keyof typeof FRAMES;
    west: number;
    north: number;
    east: number;
    south: number;
    width: number;
    height: number;
  };
  /** Without a place for its name, a name appears later, where it fits. */
  places: readonly (readonly [
    id: string,
    name: string,
    kind: PlaceKind,
    x: number,
    y: number,
    label?: readonly [number, number],
  ])[];
  /** Where names of places from worldMapData go. */
  labels: Record<string, readonly [number, number]>;
  /** What of the generated map goes away. All in map units, except where a junction moves to. */
  replaces: {
    junctions: readonly (readonly [number, number, number, number])[];
    /** Roads that touch these points, rivers that start there. */
    roads: readonly (readonly [number, number])[];
    rivers: readonly (readonly [number, number])[];
    borders: readonly (readonly [string, string])[];
  };
  borders: readonly (readonly [
    string,
    string,
    readonly number[] | { world: readonly number[] },
  ])[];
  rivers: readonly { width: number; points: readonly number[] }[];
  roads: readonly (readonly number[])[];
  trails: readonly (readonly number[])[];
  /** Mountains: x, y and half the width of the range, along its middle. */
  crests: readonly (readonly number[])[];
  /** Edges of scarps. The ground falls to the right of one who walks along. */
  banks: readonly (readonly number[])[];
  marks: Partial<Record<Mark, readonly number[]>>;
  fields: readonly (readonly [number, number, number, number, number])[];
  fences: readonly (readonly number[])[];
  /** Where the woods are thick: x, y and half sizes. Their edge comes out ragged by itself. */
  woods: readonly (readonly [number, number, number, number])[];
};

/** The same in map units. Rounded lines keep every point that was read, so roads still meet. */
export type Survey = {
  region: string;
  places: Place[];
  labels: Map<string, { x: number; y: number }>;
  borders: { between: readonly [string, string]; line: Line }[];
  rivers: { width: number; line: Line }[];
  roads: Line[];
  trails: Line[];
  /** x, y, half width… */
  crests: Line[];
  banks: Line[];
  fences: Line[];
  marks: { kind: Mark; x: number; y: number }[];
  woods: { x: number; y: number; w: number; h: number }[];
  fields: { x: number; y: number; w: number; h: number; turn: number }[];
  replaces: SurveyChart["replaces"];
};

const CHARTS: readonly SurveyChart[] = [duskwood];

/** A smooth line through all the points (Catmull-Rom). */
function rounded(points: ArrayLike<number>, steps = 4): Line {
  const out: number[] = [];
  const last = points.length - 2;
  for (let i = 0; i < last; i += 2)
    for (let s = 0; s < steps; s++) {
      const t = s / steps;
      for (const axis of [0, 1]) {
        const at = (j: number) =>
          points[Math.min(last, Math.max(0, j)) + axis]!;
        const [a, b, c, d] = [at(i - 2), at(i), at(i + 2), at(i + 4)];
        out.push(
          b +
            (t *
              (c -
                a +
                t * (2 * a - 5 * b + 4 * c - d + t * (3 * (b - c) + d - a)))) /
              2,
        );
      }
    }
  out.push(points[last]!, points[last + 1]!);
  return Float32Array.from(out);
}

function read(chart: SurveyChart): Survey {
  const { frame, west, north, east, south, width, height } = chart.chart;
  const { scale, left, top } = FRAMES[frame];
  const [sx, sy] = [
    ((west - east) * scale) / width,
    ((north - south) * scale) / height,
  ];
  const X = (x: number) => left - west * scale + x * sx;
  const Y = (y: number) => top - north * scale + y * sy;
  const line = (points: readonly number[]) =>
    Float32Array.from(points, (v, i) => (i % 2 ? Y(v) : X(v)));
  const pairs = (points: readonly number[]) =>
    Array.from({ length: points.length / 2 }, (_, i) => ({
      x: X(points[i * 2]!),
      y: Y(points[i * 2 + 1]!),
    }));
  const labels = new Map(
    Object.entries(chart.labels).map(([id, [x, y]]) => [
      id,
      { x: X(x), y: Y(y) },
    ]),
  );
  for (const [id, , , , , at] of chart.places)
    if (at) labels.set(id, { x: X(at[0]), y: Y(at[1]) });
  return {
    region: chart.region,
    places: chart.places.map(([id, name, kind, x, y]) => ({
      id,
      name,
      kind,
      at: [frame, (top - Y(y)) / scale, (left - X(x)) / scale],
    })),
    labels,
    borders: chart.borders.map(([a, b, points]) => ({
      between: [a, b],
      line:
        "world" in points
          ? Float32Array.from(points.world)
          : rounded(line(points)),
    })),
    rivers: chart.rivers.map(({ width, points }) => ({
      width,
      line: rounded(line(points)),
    })),
    roads: chart.roads.map((points) => rounded(line(points))),
    trails: chart.trails.map((points) => rounded(line(points))),
    banks: chart.banks.map((points) => rounded(line(points))),
    fences: chart.fences.map((points) => line(points)),
    crests: chart.crests.map((points) =>
      Float32Array.from(points, (v, i) =>
        i % 3 === 0 ? X(v) : i % 3 === 1 ? Y(v) : v * sx,
      ),
    ),
    marks: Object.entries(chart.marks).flatMap(([kind, points]) =>
      pairs(points).map((at) => ({ kind: kind as Mark, ...at })),
    ),
    woods: chart.woods.map(([x, y, w, h]) => ({
      x: X(x),
      y: Y(y),
      w: w * sx,
      h: h * sy,
    })),
    fields: chart.fields.map(([x, y, w, h, turn]) => ({
      x: X(x),
      y: Y(y),
      w: w * sx,
      h: h * sy,
      turn,
    })),
    replaces: {
      ...chart.replaces,
      junctions: chart.replaces.junctions.map(([x, y, toX, toY]) => [
        x,
        y,
        X(toX),
        Y(toY),
      ]),
    },
  };
}
export const SURVEYS: readonly Survey[] = CHARTS.map(read);

// ---------- In place of the generated lines ----------
const isAt = (line: Line, i: number, [x, y]: readonly number[]) =>
  Math.hypot(line.at(i)! - x!, line.at(i + 1)! - y!) < 0.05;

export const surveyedRoads = (generated: Line[]): Line[] => [
  ...generated.filter(
    (line) =>
      !SURVEYS.some(({ replaces }) =>
        replaces.roads.some((at) => isAt(line, 0, at) || isAt(line, -2, at)),
      ),
  ),
  ...SURVEYS.flatMap(({ roads }) => roads),
];

export const keptRivers = (generated: Line[]): Line[] =>
  generated.filter(
    (line) =>
      !SURVEYS.some(({ replaces }) =>
        replaces.rivers.some((at) => isAt(line, 0, at)),
      ),
  );

type Border = { a: number; b: number; line: Line };
/** Regions stay closed: ends of new lines snap to the junctions of the others. */
export function surveyedBorders(
  generated: Border[],
  indexOf: (region: string) => number,
): Border[] {
  let borders = generated;
  for (const survey of SURVEYS) {
    const isPair = ({ a, b }: Border, [c, d]: readonly [string, string]) =>
      (a === indexOf(c) && b === indexOf(d)) ||
      (a === indexOf(d) && b === indexOf(c));
    const gone = [
      ...survey.replaces.borders,
      ...survey.borders.map(({ between }) => between),
    ];
    const kept = borders
      .filter((border) => !gone.some((pair) => isPair(border, pair)))
      .map((border) => {
        const line = border.line.slice();
        for (const end of [0, line.length - 2])
          for (const [x, y, toX, toY] of survey.replaces.junctions)
            if (isAt(line, end, [x, y])) line.set([toX, toY], end);
        return { ...border, line };
      });
    const ends: [number, number][] = kept.flatMap(({ line }) => [
      [line[0]!, line[1]!],
      [line.at(-2)!, line.at(-1)!],
    ]);
    const added = survey.borders.map(({ between, line }) => {
      const snapped = line.slice();
      for (const end of [0, line.length - 2]) {
        const [x, y] = [line[end]!, line[end + 1]!];
        const known = ends.find((at) => Math.hypot(at[0] - x, at[1] - y) < 0.6);
        if (known) snapped.set(known, end);
        else ends.push([x, y]);
      }
      const [a, b] = between.map(indexOf) as [number, number];
      return { a, b, line: snapped };
    });
    borders = [...kept, ...added];
  }
  return borders;
}
