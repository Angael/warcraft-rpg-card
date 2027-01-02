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
import { LANDMARKS } from "./illustrations";
import { SURVEYS } from "./survey";
import {
  MAP_PLACES,
  MAP_REGIONS,
  MAP_SIZE,
  type MapPlace,
  type Point,
  type Spot,
} from "./worldMap";
import { CONTINENTS, type PlaceKind, WATERS } from "./worldMapData";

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
  return {
    regions,
    capitals: regions * 1.45,
    towns,
    near: Math.max(towns * 1.15, fit * 0.68),
  };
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
      / (Cemetery|Catacombs|Farmstead|Orchard|Ogre Mound|Mistmantle)$/,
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
  "cave",
  "ruin",
  "grove",
];

/** All labels of the map on a screen of this size, the most important first. */
export function layOut(frame: Size, measure: Measure): Label[] {
  const step = steps(frame);
  const whole = wholeScale(frame, MAP_SIZE);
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
          const [a, b] = [
            boxesOf(label, k, measure),
            boxesOf(other, k, measure),
          ];
          return [a.name, a.sign].some(
            (mine) =>
              mine &&
              [b.name, b.sign].some((its) => its && !isApart(mine, its)),
          );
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

  for (const place of places)
    if (place.kind === "capital") settle(signed(place, step.capitals));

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
    const to = surveyed.has(id) ? step.near : Math.max(fit * 1.02, from * 1.5);
    const height = box.bottom - box.top;
    settle(
      [
        [0, 0],
        [0, 0.1],
        [0, -0.1],
        [0.14, 0],
        [-0.14, 0],
        [0.14, 0.1],
        [-0.14, 0.1],
        [0.14, -0.1],
        [-0.14, -0.1],
        [0, 0.18],
        [0, -0.18],
      ].map(([dx, dy]) => ({
        id: `region:${id}`,
        text: name,
        style: "region",
        font,
        at: {
          x: label.x + dx! * (box.right - box.left),
          y: label.y + dy! * height,
        },
        from,
        to,
        spot: region,
      })),
      to,
    );
  }
  for (const place of places)
    if (isMajor(place) && place.kind !== "capital")
      settle(
        signed(place, step.towns, isPrinted(place) ? step.near : undefined),
        isPrinted(place) ? step.near : CLOSEST,
      );

  for (const place of places) {
    if (!isPrinted(place)) continue;
    settle([
      {
        id: `place:${place.id}:`,
        text: place.name,
        style: "small",
        font: PRINTED,
        at: surveyed.get(place.region!.id)!.labels.get(place.id)!,
        from: step.near,
        to: Number.POSITIVE_INFINITY,
        spot: place,
      },
    ]);
  }
  for (const place of places) {
    if (isMajor(place) || isPrinted(place)) continue;
    if (place.region && surveyed.has(place.region.id))
      // Drawn on the land already; its name can wait until there is plenty of room.
      settle(
        [1.9, -3.4, 2.6, -4].map((dy) => ({
          id: `place:${place.id}:`,
          text: place.name,
          style: "small",
          font: { ...PRINTED, at: 1.05 },
          at: { x: place.x, y: place.y + dy },
          from: step.near * 1.3,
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
