/**
 * Why: decides once what name and sign the map shows at which closeness, and where each stands. Names are printed on
 * the map: a place never depends on where one looks, only on how close, so nothing moves or flickers while panning.
 * Sizes never grow faster than the map, so two names that fit when they appear fit at every closer look too.
 *
 * Steps, from afar: the whole world: continents → regions → capitals → towns → (a region fills the view) its villages,
 * farms, caves and the survey's own names.
 * Use in: MapEngine, which lays out again when its size changes. Keep out: drawing.
 */
import { CLOSEST, type Size, wholeScale } from "./camera";
import { isInside } from "./geometry";
import { LANDMARKS } from "./illustrations";
import { SURVEYS, keptLakes } from "./survey";
import {
  MAP_PLACES,
  MAP_REGIONS,
  MAP_SIZE,
  type MapPlace,
  type Point,
  type Spot,
  readLine,
} from "./worldMap";
import { CONTINENTS, type PlaceKind, WATERS } from "./worldMapData";
import { LAKES } from "./worldMapShapes";

export type NameStyle =
  | "continent"
  | "region"
  | "ocean"
  | "bay"
  | "capital"
  | "town"
  | "small";

/** A size in pixels at closeness k: `at * k^grow`, kept within limits. */
type Growth = { at: number; grow: number; least: number; most: number };
export const sizeAt = ({ at, grow, least, most }: Growth, k: number) =>
  Math.min(most, Math.max(least, at * k ** grow));

export type Label = {
  id: string;
  text: string;
  style: NameStyle;
  font: Growth;
  /** The middle of the name, or the sign it belongs to. */
  at: Point;
  /** Shown from this closeness on, until the other. */
  from: number;
  to: number;
  sign?: Growth;
  /** Of the sign; without one the name lies on `at`. */
  side?: Side;
  /** Of a city with a plan: its painted picture stands until the plan shows, then only its name is left. */
  plan?: "before" | "after";
  spot?: Spot;
};
export type Side = "below" | "above" | "right" | "left";
export type Box = { left: number; right: number; top: number; bottom: number };
/** Width of a text at a font size of one pixel. */
export type Measure = (text: string, style: NameStyle) => number;

const fixed = (size: number): Growth => ({
  at: size,
  grow: 0,
  least: size,
  most: size,
});
const PRINTED: Growth = { at: 1.28, grow: 1, least: 13, most: 30 };
const SIGNS: Partial<Record<PlaceKind, Growth>> = {
  capital: { at: 46, grow: 0.5, least: 46, most: 190 },
  wonder: { at: 22, grow: 0.55, least: 34, most: 130 },
  town: { at: 26, grow: 0.45, least: 40, most: 110 },
  port: { at: 24, grow: 0.45, least: 38, most: 100 },
};
const SMALL_SIGN: Growth = { at: 12, grow: 0.55, least: 22, most: 74 };
const NAMES: Record<"capital" | "town" | "small", Growth> = {
  capital: { at: 15, grow: 0.25, least: 15, most: 27 },
  town: { at: 12, grow: 0.25, least: 14, most: 23 },
  small: { at: 10.5, grow: 0.25, least: 13, most: 21 },
};
const styleOf = (kind: PlaceKind) =>
  kind === "capital"
    ? "capital"
    : kind === "town" || kind === "port" || kind === "wonder"
      ? "town"
      : "small";

/** From how close each step of detail begins on a screen of this size. */
export function steps(frame: Size) {
  const regions = Math.max(0.83, wholeScale(frame, MAP_SIZE) * 1.4);
  /** Where a region as large as Duskwood just fits. */
  const fit = Math.min(frame.width / 107, frame.height / 74);
  const towns = Math.max(2, fit * 0.2);
  const near = Math.max(towns * 1.15, fit * 0.68);
  return {
    regions,
    capitals: regions * 1.45,
    towns,
    near,
    /** A city's own plan, as a sketch, in place of its painted picture: that one is for views from afar only. */
    cities: 2.1,
    /** The sketch fills up to the full plan and quarters get their names, long before the region opens on a large screen. */
    plans: 5.2,
  };
}

/**
 * From where on a surveyed region shows all it has. One much larger than Duskwood fills the view from further away, and
 * would open as bare land if it waited for the step of the others.
 */
export function opensAt(regionId: string, frame: Size) {
  const { near } = steps(frame);
  const box = MAP_REGIONS.find(({ id }) => id === regionId)?.box;
  if (!box) return near;
  const fit = Math.min(
    frame.width / (box.right - box.left),
    frame.height / (box.bottom - box.top),
  );
  return Math.min(near, Math.max(3.6, fit * 0.8));
}

// Keep the names in the clearings south of the lake and the ring of mountains.
const clearings = new Map([
  ["elwynn", { x: 2518, y: 1320 }],
  ["duskwood", { x: 2515, y: 1379 }],
]);
const surveyed = new Map(SURVEYS.map((survey) => [survey.region, survey]));
export const isPrinted = ({ id, region }: MapPlace) =>
  Boolean(region && surveyed.get(region.id)?.labels.has(id));

/** Names with several words of their own line: narrower, so they fit more often. */
export const linesOf = (name: string) =>
  name
    .replace(
      / (Cemetery|Catacombs|Farmstead|Orchard|Ogre Mound|Mistmantle|Pumpkin Patch|Logging Camp)$/,
      "\n$1",
    )
    .replace(/^(Twilight|Brightwood) /, "$1\n")
    .split("\n");

export function boxesOf(label: Label, k: number, measure: Measure) {
  const font = sizeAt(label.font, k);
  const rows = linesOf(label.text);
  const width =
    Math.max(...rows.map((row) => measure(row, label.style))) * font;
  const height = rows.length * font * 1.08;
  const side = label.sign ? sizeAt(label.sign, k) : 0;
  let [x, y] = [label.at.x * k, label.at.y * k];
  const sign: Box | undefined = side
    ? {
        left: x - side / 2,
        right: x + side / 2,
        top: y - side / 2,
        bottom: y + side / 2,
      }
    : undefined;
  if (label.side === "below") y += side / 2 + height / 2;
  if (label.side === "above") y -= side / 2 + height / 2;
  if (label.side === "right") x += side / 2 + width / 2 + 2;
  if (label.side === "left") x -= side / 2 + width / 2 + 2;
  const name = {
    left: x - width / 2,
    right: x + width / 2,
    top: y - height / 2,
    bottom: y + height / 2,
  };
  return { name, sign, font };
}
const cityOf = (place: MapPlace) =>
  surveyed
    .get(place.region?.id ?? "")
    ?.cities.find((city) => city.place === place.id);
/** The painted picture of a city with a plan lies over all of the city and grows with the land, like the plan after it. */
const beforePlan = ({ left, right }: Box, until: number): Growth => {
  const at = (right - left) * 1.2;
  return { at, grow: 1, least: 46, most: Math.ceil(at * until) };
};

/** Where in its region a name may go, the middle first: shares of the region's width and height. */
const REGION_SPOTS = Array.from({ length: 7 * 17 }, (_, i) => [
  ((i % 7) - 3) * 0.06,
  (Math.floor(i / 7) - 8) * 0.0375,
]).sort(
  ([ax, ay], [bx, by]) => Math.hypot(ax!, ay!) - Math.hypot(bx!, by!),
) as [number, number][];
/** Of every lake, a few points to a side: enough to tell whether a name would be printed on water. */
const LAKE_POINTS = [
  ...keptLakes(LAKES.map(readLine)),
  ...SURVEYS.flatMap(({ lakes }) =>
    lakes.filter(({ isCity }) => !isCity).map(({ rings }) => rings[0]!),
  ),
].flatMap((ring) => {
  const points: Point[] = [];
  const xs = ring.filter((_, i) => i % 2 === 0);
  const ys = ring.filter((_, i) => i % 2 === 1);
  for (let y = Math.min(...ys); y <= Math.max(...ys); y += 1)
    for (let x = Math.min(...xs); x <= Math.max(...xs); x += 1)
      if (isInside({ x, y }, [ring])) points.push({ x, y });
  return points;
});
/** How much of the name of a region lies on lakes halfway to where it goes away: from afar a lake is but a dot. */
export function wetness(
  label: Label,
  measure: Measure,
  lakes: readonly Point[] = LAKE_POINTS,
) {
  const k = Math.max(label.from, label.to / 2);
  const { name } = boxesOf(label, k, measure);
  let wet = 0;
  for (const { x, y } of lakes)
    if (
      x * k > name.left &&
      x * k < name.right &&
      y * k > name.top &&
      y * k < name.bottom
    )
      wet++;
  return wet;
}

const isApart = (a: Box, b: Box) =>
  a.left >= b.right ||
  a.right <= b.left ||
  a.top >= b.bottom ||
  a.bottom <= b.top;

const RANK: readonly PlaceKind[] = [
  "capital",
  "wonder",
  "town",
  "port",
  "fort",
  "temple",
  "village",
  "portal",
  "cemetery",
  "farm",
  "tower",
  "lake",
  "cave",
  "mine",
  "ruin",
  "grove",
  "district",
];

/** All labels of the map on a screen of this size, the most important first. */
export function layOut(frame: Size, measure: Measure): Label[] {
  const step = steps(frame);
  const whole = wholeScale(frame, MAP_SIZE);
  const open = new Map(
    SURVEYS.map(({ region }) => [region, opensAt(region, frame)]),
  );
  const nearOf = ({ region }: MapPlace) =>
    open.get(region?.id ?? "") ?? step.near;
  const placed: Label[] = [];
  /** Puts a label at the first closeness, and in the first variant, where it meets nothing. */
  const settle = (variants: Label[], latest = CLOSEST) => {
    for (let { from } = variants[0]!; from < latest; from *= 1.12)
      for (const variant of variants) {
        const label = { ...variant, from };
        const meets = placed.some((other) => {
          if (other.from >= label.to || label.from >= other.to) return false;
          const k = Math.max(other.from, from);
          // Most are far apart: no need to measure them.
          if (
            Math.abs(label.at.x - other.at.x) * k > 420 ||
            Math.abs(label.at.y - other.at.y) * k > 300
          )
            return false;
          // Names grow with the land, signs do not: two may meet only later.
          const end = Math.min(label.to, other.to, k * 2.5);
          for (let at = k; at < end; at *= 1.12) {
            const a = boxesOf(label, at, measure);
            const b = boxesOf(other, at, measure);
            if (
              [a.name, a.sign].some(
                (mine) =>
                  mine &&
                  [b.name, b.sign].some((its) => its && !isApart(mine, its)),
              )
            )
              return true;
          }
          return false;
        });
        if (meets) continue;
        placed.push(label);
        return;
      }
  };

  for (const { id, name, x, y } of CONTINENTS) {
    const font = { at: 64, grow: 1, least: 14, most: 34 };
    const half =
      ((measure(name, "continent") * sizeAt(font, whole)) / 2 + 4) / whole;
    const at = { x: Math.min(MAP_SIZE.width - half, Math.max(half, x)), y };
    const nudged = [0, -45, 55, -90, 100, 150].map((dy) => ({
      id: `continent:${id}`,
      text: name,
      style: "continent" as const,
      font,
      at: { ...at, y: y + dy },
      from: whole * 0.999,
      to: step.regions,
    }));
    settle(nudged, whole);
  }

  const places = [...MAP_PLACES].sort(
    (a, b) =>
      RANK.indexOf(a.kind) - RANK.indexOf(b.kind) ||
      Number(!a.text) - Number(!b.text),
  );
  /** When a region fills much of the view. Large ones may open a little earlier than they quite fit. */
  const opens = (place: MapPlace) => {
    const box = place.region?.box;
    if (!box || surveyed.has(place.region!.id)) return step.near;
    const fit = Math.min(
      frame.width / (box.right - box.left),
      frame.height / (box.bottom - box.top),
    );
    return Math.min(
      step.near,
      Math.max(fit * 0.68, step.near * 0.5, step.towns * 1.15),
    );
  };
  const signed = (
    place: MapPlace,
    from: number,
    to = Number.POSITIVE_INFINITY,
  ) => {
    const style = styleOf(place.kind);
    const sign =
      LANDMARKS.has(place.id) && place.kind !== "capital"
        ? SIGNS.wonder!
        : (SIGNS[place.kind] ?? SMALL_SIGN);
    return (["below", "above", "right", "left"] as const).map(
      (side): Label => ({
        id: `place:${place.id}:${to === Number.POSITIVE_INFINITY ? "" : "far"}`,
        text: place.name,
        style,
        font: NAMES[style],
        at: place,
        from,
        to,
        sign,
        side,
        spot: place,
      }),
    );
  };
  const isMajor = (place: MapPlace) => styleOf(place.kind) !== "small";

  for (const place of places) {
    if (place.kind !== "capital") continue;
    const city = cityOf(place);
    if (!city) {
      settle(signed(place, step.capitals));
      continue;
    }
    const { left, top, right, bottom } = city.box;
    settle(
      signed(place, step.capitals, step.cities)
        .map(
          (label): Label => ({
            ...label,
            at: { x: (left + right) / 2, y: (top + bottom) / 2 },
            sign: beforePlan(city.box, step.cities),
            plan: "before",
          }),
        )
        // Above it, where the name stands on the plan too.
        .sort(
          (a, b) => Number(b.side === "above") - Number(a.side === "above"),
        ),
    );
    placed.push({
      ...signed(place, step.cities)[0]!,
      at: city.label,
      sign: undefined,
      side: undefined,
      plan: "after",
    });
  }

  for (const region of [...MAP_REGIONS].sort((a, b) => b.room - a.room)) {
    const { id, name, room, box } = region;
    const label = clearings.get(id) ?? region.label;
    const width = measure(name, "region");
    // As wide as the land allows, and no wider than reads well.
    const font = {
      at: Math.min(14, (room * 0.84) / width),
      grow: 1,
      least: 1,
      most: 30,
    };
    const from = Math.max(step.regions, 11.5 / font.at);
    const fit = Math.min(
      frame.width / (box.right - box.left),
      frame.height / (box.bottom - box.top),
    );
    const to = open.get(id) ?? Math.max(fit * 1.02, from * 1.5);
    const height = box.bottom - box.top;
    const variants = REGION_SPOTS.map(
      ([dx, dy]): Label => ({
        id: `region:${id}`,
        text: name,
        style: "region",
        font,
        at: {
          x: label.x + dx * (box.right - box.left),
          y: label.y + dy * height,
        },
        from,
        to,
        spot: region,
      }),
    );
    // A dry spot first, then the least wet; of two alike, the one nearer the middle.
    const lakes = LAKE_POINTS.filter(
      ({ x, y }) => Math.hypot(x - label.x, y - label.y) < 90 + room,
    );
    const wet = new Map(variants.map((v) => [v, wetness(v, measure, lakes)]));
    settle(
      variants.sort((a, b) => wet.get(a)! - wet.get(b)!),
      to,
    );
  }
  for (const place of places)
    if (isMajor(place) && place.kind !== "capital")
      settle(
        signed(place, step.towns, isPrinted(place) ? nearOf(place) : undefined),
        isPrinted(place) ? nearOf(place) : CLOSEST,
      );

  const isQuarter = ({ kind }: MapPlace) => kind === "district";
  for (const place of places) {
    if (!isPrinted(place)) continue;
    settle([
      {
        id: `place:${place.id}:`,
        text: place.name,
        style: "small",
        font: PRINTED,
        at: surveyed.get(place.region!.id)!.labels.get(place.id)!,
        from: isQuarter(place) ? step.plans : nearOf(place),
        to: Number.POSITIVE_INFINITY,
        spot: place,
      },
    ]);
  }
  // Quarters first: they are named from further away than what lies around the city.
  for (const place of [
    ...places.filter(isQuarter),
    ...places.filter((place) => !isQuarter(place)),
  ]) {
    if (isMajor(place) || isPrinted(place)) continue;
    if (place.region && surveyed.has(place.region.id))
      // Drawn on the land already; its name can wait until there is plenty of room.
      settle(
        [1.9, -3.4, 2.6, -4].map((dy) => ({
          id: `place:${place.id}:`,
          text: place.name,
          style: "small",
          font: isQuarter(place)
            ? { ...PRINTED, least: 12 }
            : { ...PRINTED, at: 1.05 },
          at: { x: place.x, y: place.y + dy },
          from: isQuarter(place) ? step.plans : nearOf(place) * 1.3,
          to: Number.POSITIVE_INFINITY,
          spot: place,
        })),
      );
    else settle(signed(place, opens(place)));
  }
  for (const { name, x, y, size } of WATERS)
    settle(
      [
        {
          id: `water:${name}`,
          text: name,
          style: size === 1 ? "ocean" : "bay",
          font: fixed(size === 1 ? 25 : 18),
          at: { x, y },
          from: size === 3 ? 0.9 : 0.3,
          to: step.towns * 2,
        },
      ],
      step.towns * 2,
    );
  return placed;
}
