/**
 * Why: a region in detail. `surveys/*` hold what was read off the game's chart of a zone, in the chart's own pixels;
 * here it becomes map units and takes the place of what the generator guessed there. A new region is a new file in
 * `surveys` and nothing else; cities with a chart of their own are in `surveys/cities`.
 * Use in: worldMap (borders, places), mapPainter and ground. Keep out: drawing.
 */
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
  | "stone"
  | "menhir"
  | "abbey"
  | "cathedral"
  | "spire"
  | "garrison"
  | "gate"
  | "keep"
  | "inn"
  | "sawmill"
  | "logs"
  | "stump"
  | "mine"
  | "falls"
  | "well"
  | "statue"
  | "boat"
  | "ship"
  | "ruin"
  | "ziggurat"
  | "pyramid"
  | "serpent"
  | "bones"
  | "wagon";

/** Edges of a chart in game coordinates and the size of its picture. */
type Corners = {
  frame: keyof typeof FRAMES;
  west: number;
  north: number;
  east: number;
  south: number;
  width: number;
  height: number;
};
/** A closed shore, with the islands in it. */
type LakeChart = {
  points: readonly number[];
  islands?: readonly (readonly number[])[];
};
export type Crop = "grain" | "vines" | "pumpkins";
export type Roof = "slate" | "clay" | "violet" | "umber";

/** A walled city, read off its own chart. Seen only from near: until then its painted picture stands for it. */
export type CityChart = {
  /** The place whose painted picture gives way to the plan, and where its name goes on the plan. */
  place: string;
  label: readonly [number, number];
  chart: Corners;
  /** All the land the city covers, edge to edge: paved, and nothing wild grows on it. Keep it within the walls. */
  ground: readonly number[];
  /** Lawns with planted trees on that ground. */
  gardens?: readonly (readonly number[])[];
  /** Paved ground packed with houses, but for squares (x, y, radius), streets and water. */
  quarters: readonly {
    roof: Roof;
    points: readonly number[];
    squares?: readonly (readonly [number, number, number])[];
  }[];
  /** With a tower at every point. */
  walls: readonly (readonly number[])[];
  /** Over water: from x, y to x, y, and how wide. */
  quays: readonly (readonly [number, number, number, number, number])[];
  streets: readonly (readonly number[])[];
  canals: readonly { width: number; points: readonly number[] }[];
  /** `isOutside`: seen without the plan too, where a river of the land runs into it. */
  lakes: readonly (LakeChart & { isOutside?: boolean })[];
  marks: Partial<Record<Mark, readonly number[]>>;
};

export type SurveyChart = {
  region: string;
  chart: Corners;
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
    /** Lakes whose shore starts there. */
    lakes?: readonly (readonly [number, number])[];
  };
  /** With "sea" as the first of the two, a coast; the whole of it, islands too. */
  borders: readonly (readonly [
    string,
    string,
    readonly number[] | { world: readonly number[] },
  ])[];
  rivers: readonly { width: number; points: readonly number[] }[];
  lakes?: readonly LakeChart[];
  /** Wooden decks and piers over lakes: endpoints and width in chart pixels. */
  decks?: readonly (readonly [number, number, number, number, number])[];
  roads: readonly (readonly number[])[];
  trails: readonly (readonly number[])[];
  /** Mountains: x, y and half the width of the range, along its middle. */
  crests: readonly (readonly number[])[];
  /** Edges of scarps. The ground falls to the right of one who walks along. */
  banks: readonly (readonly number[])[];
  marks: Partial<Record<Mark, readonly number[]>>;
  /** The middle, width, height and turn. */
  fields: readonly (readonly [
    x: number,
    y: number,
    width: number,
    height: number,
    turn: number,
    crop?: Crop,
  ])[];
  fences: readonly (readonly number[])[];
  cities?: readonly CityChart[];
  /** Where the woods are thick: x, y and half sizes. Their edge comes out ragged by itself. */
  woods: readonly (readonly [number, number, number, number])[];
  /** Green places in a dry land, where palms grow instead: x, y and half sizes. */
  oases?: readonly (readonly [number, number, number, number])[];
  /** Salt and dried mud, shore to shore: pale, cracked and bare. */
  flats?: readonly (readonly number[])[];
  /** Crests of great dunes. The steep side is to the right of one who walks along, as with `banks`. */
  dunes?: readonly (readonly number[])[];
  /** Stone platforms and roofless blocks of old cities, seen from above, corner by corner. */
  terraces?: readonly (readonly number[])[];
  /** What is left of stone walls. */
  ruins?: readonly (readonly number[])[];
  /** Piers in the sea and bridges over its narrows: from x, y to x, y, how wide, and stone unless it says wood. */
  piers?: readonly (readonly [
    x: number,
    y: number,
    toX: number,
    toY: number,
    width: number,
    isWood?: "wood",
  ])[];
};

/** The shore first, then islands. What belongs to a city shows only near. */
export type Lake = { rings: Line[]; isCity: boolean };
export type River = { width: number; line: Line; isCity: boolean };
export type City = {
  place: string;
  label: { x: number; y: number };
  quarters: {
    roof: Roof;
    ring: Line;
    squares: { x: number; y: number; r: number }[];
  }[];
  ground: Line;
  gardens: Line[];
  streets: Line[];
  walls: Line[];
  quays: { line: Line; width: number }[];
  box: { left: number; top: number; right: number; bottom: number };
};
type Patch = { x: number; y: number; w: number; h: number };
/** The same in map units. Rounded lines keep every point that was read, so roads still meet. */
export type Survey = {
  region: string;
  /** The land the chart shows: what to bring into view. */
  box: City["box"];
  cities: City[];
  lakes: Lake[];
  places: Place[];
  labels: Map<string, { x: number; y: number }>;
  borders: { between: readonly [string, string]; line: Line }[];
  rivers: River[];
  decks: {
    x: number;
    y: number;
    angle: number;
    width: number;
    length: number;
  }[];
  roads: Line[];
  trails: Line[];
  /** x, y, half width… */
  crests: Line[];
  banks: Line[];
  fences: Line[];
  marks: { kind: Mark; x: number; y: number; isCity: boolean }[];
  woods: Patch[];
  oases: Patch[];
  flats: Line[];
  dunes: Line[];
  terraces: Line[];
  ruins: Line[];
  piers: { line: Line; width: number; isWood: boolean }[];
  fields: {
    x: number;
    y: number;
    w: number;
    h: number;
    turn: number;
    crop: Crop;
  }[];
  replaces: SurveyChart["replaces"];
};

/** Every file in `surveys` is a region: several are drawn at once, and a list here would be a conflict each time. */
const CHARTS = Object.values(
  import.meta.glob<SurveyChart>("./surveys/*.ts", {
    eager: true,
    import: "default",
  }),
);

/** A smooth line through all the points (Catmull-Rom). A ring, whose last point is its first, is smooth there too. */
function rounded(
  points: ArrayLike<number>,
  steps = 4,
  isRing = points[0] === points[points.length - 2] &&
    points[1] === points[points.length - 1],
): Line {
  const out: number[] = [];
  const last = points.length - 2;
  for (let i = 0; i < last; i += 2)
    for (let s = 0; s < steps; s++) {
      const t = s / steps;
      for (const axis of [0, 1]) {
        const at = (j: number) =>
          points[
            (isRing ? (j + last) % last : Math.min(last, Math.max(0, j))) + axis
          ]!;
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

/** From pixels of a chart to the map. */
function readerOf(chart: Corners) {
  const { frame, west, north, east, south, width, height } = chart;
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
  const marksOf = (marks: SurveyChart["marks"], isCity = false) =>
    Object.entries(marks).flatMap(([kind, points]) =>
      pairs(points).map((at) => ({ kind: kind as Mark, isCity, ...at })),
    );
  const closed = (points: readonly number[]) =>
    rounded(line([...points, points[0]!, points[1]!]));
  const box = {
    left: X(0),
    top: Y(0),
    right: X(width),
    bottom: Y(height),
  };
  return { X, Y, sx, sy, scale, left, top, line, marksOf, closed, box };
}

function readCity(city: CityChart) {
  const { X, Y, sx, line, marksOf, closed } = readerOf(city.chart);
  const walls = city.walls.map(line);
  const isCity = true;
  const ring = (points: readonly number[]) =>
    line([...points, points[0]!, points[1]!]);
  const ground = ring(city.ground);
  const streets = city.streets.map((points) => rounded(line(points)));
  const box = { left: 1e9, top: 1e9, right: -1e9, bottom: -1e9 };
  for (const edge of [ground, ...walls])
    for (let i = 0; i < edge.length; i += 2) {
      box.left = Math.min(box.left, edge[i]!);
      box.right = Math.max(box.right, edge[i]!);
      box.top = Math.min(box.top, edge[i + 1]!);
      box.bottom = Math.max(box.bottom, edge[i + 1]!);
    }
  return {
    city: {
      place: city.place,
      label: { x: X(city.label[0]), y: Y(city.label[1]) },
      quarters: city.quarters.map(({ roof, points, squares = [] }) => ({
        roof,
        ring: ring(points),
        squares: squares.map(([x, y, r]) => ({ x: X(x), y: Y(y), r: r * sx })),
      })),
      ground,
      gardens: (city.gardens ?? []).map(closed),
      streets,
      walls,
      quays: city.quays.map(([x, y, toX, toY, wide]) => ({
        line: line([x, y, toX, toY]),
        width: wide * sx,
      })),
      box,
    } satisfies City,
    streets,
    canals: city.canals.map(
      ({ width, points }): River => ({
        width,
        line: rounded(line(points)),
        isCity,
      }),
    ),
    lakes: city.lakes.map(
      ({ points, islands = [], isOutside }): Lake => ({
        rings: [points, ...islands].map(closed),
        isCity: !isOutside,
      }),
    ),
    marks: marksOf(city.marks, isCity),
  };
}

function read(chart: SurveyChart): Survey {
  const { frame } = chart.chart;
  const { X, Y, sx, sy, scale, left, top, line, marksOf, closed, box } =
    readerOf(chart.chart);
  const cities = (chart.cities ?? []).map(readCity);
  const patches = (all: SurveyChart["oases"] = []) =>
    all.map(([x, y, w, h]) => ({ x: X(x), y: Y(y), w: w * sx, h: h * sy }));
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
    box,
    cities: cities.map(({ city }) => city),
    lakes: [
      ...(chart.lakes ?? []).map(
        ({ points, islands = [] }): Lake => ({
          rings: [points, ...islands].map(closed),
          isCity: false,
        }),
      ),
      ...cities.flatMap(({ lakes }) => lakes),
    ],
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
    rivers: [
      ...chart.rivers.map(
        ({ width, points }): River => ({
          width,
          line: rounded(line(points)),
          isCity: false,
        }),
      ),
      ...cities.flatMap(({ canals }) => canals),
    ],
    decks: (chart.decks ?? []).map(([a, b, c, d, width]) => ({
      x: X((a + c) / 2),
      y: Y((b + d) / 2),
      angle: Math.atan2((d - b) * sy, (c - a) * sx),
      width: width * sx,
      length: Math.hypot((d - b) * sy, (c - a) * sx),
    })),
    roads: chart.roads.map((points) => rounded(line(points))),
    trails: [
      ...chart.trails.map((points) => rounded(line(points))),
      ...cities.flatMap(({ streets }) => streets),
    ],
    banks: chart.banks.map((points) => rounded(line(points))),
    fences: chart.fences.map((points) => line(points)),
    crests: chart.crests.map((points) =>
      Float32Array.from(points, (v, i) =>
        i % 3 === 0 ? X(v) : i % 3 === 1 ? Y(v) : v * sx,
      ),
    ),
    marks: [...marksOf(chart.marks), ...cities.flatMap(({ marks }) => marks)],
    woods: patches(chart.woods),
    oases: patches(chart.oases),
    flats: (chart.flats ?? []).map(closed),
    dunes: (chart.dunes ?? []).map((points) => rounded(line(points))),
    terraces: (chart.terraces ?? []).map((points) =>
      line([...points, points[0]!, points[1]!]),
    ),
    ruins: (chart.ruins ?? []).map(line),
    piers: (chart.piers ?? []).map(([x, y, toX, toY, width, kind]) => ({
      line: line([x, y, toX, toY]),
      width: width * sx,
      isWood: kind === "wood",
    })),
    fields: chart.fields.map(([x, y, w, h, turn, crop = "grain"]) => ({
      x: X(x),
      y: Y(y),
      w: w * sx,
      h: h * sy,
      turn,
      crop,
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

export const keptLakes = (generated: Line[]): Line[] =>
  generated.filter(
    (line) =>
      !SURVEYS.some(({ replaces }) =>
        replaces.lakes?.some((at) => isAt(line, 0, at)),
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
