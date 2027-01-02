import { foldText } from "@/lib/fuzzy";
/**
 * Why: the world map as things one can ask about: its land read from worldMapShapes, where a place lies, what is at a
 * point, and search over names.
 * Use in: the map page and its painter (mapPainter, MapEngine). Keep out: React and drawing; the data is in worldMapData.
 */
import { isInside } from "./geometry";
import { SURVEYS, surveyedBorders } from "./survey";
import {
  CONTINENTS,
  PLACES,
  type Place,
  type PlaceKind,
  REGIONS,
  type Region,
} from "./worldMapData";
import { FRAMES, LINES, MAP_SIZE, REGION_SHAPES } from "./worldMapShapes";

export type Point = { x: number; y: number };
export type Box = { left: number; top: number; right: number; bottom: number };
/** x, y, x, y… in map units. */
export type Line = Float32Array;

export type MapRegion = Region & {
  type: "region";
  /** Where its name goes and how wide the land is there. */
  label: Point;
  room: number;
  box: Box;
  /** Closed lines: the outline, islands and holes. */
  rings: Line[];
};
export type MapPlace = Place & Point & { type: "place"; region?: MapRegion };
export type Spot = MapRegion | MapPlace;

// ---------- Land ----------
export function readLine(packed: string): Line {
  const line = Float32Array.from(packed.split(" "), Number);
  for (let i = 2; i < line.length; i++) line[i]! += line[i - 2];
  return line.map((v) => v / 10);
}
const regionIds = Object.keys(REGION_SHAPES);
const lines = surveyedBorders(
  LINES.map(([a, b, packed]) => ({ a, b, line: readLine(packed) })),
  (id) => regionIds.indexOf(id),
);

/** Joins lines end to end into closed rings. */
function joinRings(pieces: readonly Line[]): Line[] {
  const key = (line: Line, end: boolean) =>
    `${Math.round(line.at(end ? -2 : 0)! * 10)},${Math.round(line.at(end ? -1 : 1)! * 10)}`;
  const byEnd = new Map<string, Set<Line>>();
  for (const line of pieces)
    for (const end of [false, true]) {
      const at = key(line, end);
      byEnd.set(at, (byEnd.get(at) ?? new Set()).add(line));
    }
  const left = new Set(pieces);
  const rings: Line[] = [];
  for (const first of pieces) {
    if (!left.delete(first)) continue;
    const start = key(first, false);
    const ring = [...first];
    let at = key(first, true);
    while (at !== start) {
      const next = [...(byEnd.get(at) ?? [])].find((line) => left.has(line));
      if (!next) break;
      left.delete(next);
      const isForward = key(next, false) === at;
      for (let i = 2; i < next.length; i += 2) {
        const from = isForward ? i : next.length - 2 - i;
        ring.push(next[from]!, next[from + 1]!);
      }
      at = key(next, isForward);
    }
    rings.push(Float32Array.from(ring));
  }
  return rings;
}

export const COAST: readonly Line[] = joinRings(
  lines.filter(({ a }) => a < 0).map(({ line }) => line),
);
export const BORDERS: readonly Line[] = lines
  .filter(({ a }) => a >= 0)
  .map(({ line }) => line);

const boxOf = (rings: readonly Line[]): Box => {
  const box = {
    left: Number.POSITIVE_INFINITY,
    top: Number.POSITIVE_INFINITY,
    right: Number.NEGATIVE_INFINITY,
    bottom: Number.NEGATIVE_INFINITY,
  };
  for (const ring of rings)
    for (let i = 0; i < ring.length; i += 2) {
      box.left = Math.min(box.left, ring[i]!);
      box.right = Math.max(box.right, ring[i]!);
      box.top = Math.min(box.top, ring[i + 1]!);
      box.bottom = Math.max(box.bottom, ring[i + 1]!);
    }
  return box;
};
const regionData = new Map(REGIONS.map((region) => [region.id, region]));
/** In the order of REGION_SHAPES, which the numbers in LINES and GROUND use. */
export const MAP_REGIONS: readonly MapRegion[] = Object.entries(
  REGION_SHAPES,
).map(([id, [x, y, room]], index) => {
  const rings = joinRings(
    lines.filter(({ a, b }) => a === index || b === index).map((l) => l.line),
  );
  return {
    ...regionData.get(id)!,
    type: "region",
    label: { x: x!, y: y! },
    room: room!,
    box: boxOf(rings),
    rings,
  };
});

export const regionAt = (point: Point) =>
  MAP_REGIONS.find(
    ({ box, rings }) =>
      point.x >= box.left - 2 &&
      point.x <= box.right + 2 &&
      point.y >= box.top - 2 &&
      point.y <= box.bottom + 2 &&
      isInside(point, rings),
  );

// ---------- Places ----------
/** A port may stand a step into the water: it belongs to the shore beside it. */
function regionNear(point: Point) {
  for (let reach = 0; reach <= 20; reach += 5)
    for (let turn = 0; turn < 8; turn++) {
      const angle = (turn * Math.PI) / 4;
      const region = regionAt({
        x: point.x + Math.cos(angle) * reach,
        y: point.y + Math.sin(angle) * reach,
      });
      if (region) return region;
    }
}
export const MAP_PLACES: readonly MapPlace[] = [
  ...PLACES,
  ...SURVEYS.flatMap(({ places }) => places),
].map((place) => {
  const [frame, north, west] = place.at;
  const { scale, left, top } = FRAMES[frame];
  const at = { x: left - west * scale, y: top - north * scale };
  return { ...place, ...at, type: "place", region: regionNear(at) };
});

// ---------- Names ----------
const PLACE_KIND_LABELS: Record<PlaceKind, string> = {
  farm: "Gospodarstwo",
  grove: "Okolica",
  portal: "Portal",
  cemetery: "Cmentarz",
  tower: "Wieża",
  mine: "Kopalnia",
  lake: "Wody",
  district: "Dzielnica",
  capital: "Stolica",
  town: "Miasto",
  village: "Osada",
  port: "Port",
  fort: "Twierdza",
  ruin: "Ruiny",
  cave: "Podziemia",
  temple: "Świątynia",
  wonder: "Niezwykłe miejsce",
};
const SPOTS: readonly Spot[] = [...MAP_PLACES, ...MAP_REGIONS];
const byId = new Map(SPOTS.map((spot) => [spot.id, spot]));
const continentNames = new Map(CONTINENTS.map(({ id, name }) => [id, name]));

export const getSpot = (id: string | null | undefined) =>
  id ? byId.get(id) : undefined;

/** "Stolica · Durotar", "Kraina · Kalimdor". */
export function spotKicker(spot: Spot): string {
  if (spot.type === "place")
    return `${PLACE_KIND_LABELS[spot.kind]} · ${spot.region?.name ?? "Wielkie Morze"}`;
  const continent = continentNames.get(spot.continent);
  return continent ? `Kraina · ${continent}` : "Kraina";
}

const searched = SPOTS.map((spot) => {
  const name = foldText(spot.name);
  const weight =
    spot.type === "region"
      ? 1
      : spot.kind === "capital"
        ? 0
        : spot.text
          ? 2
          : 3;
  return { spot, name, words: name.split(/[\s-]+/), weight };
});
/** Spots with the query at the start of a word. Names that start with it go first, then the better known ones. */
export function searchSpots(query: string, limit = 8): Spot[] {
  const q = foldText(query);
  if (!q) return [];
  return searched
    .flatMap(({ spot, name, words, weight }) => {
      if (name.startsWith(q)) return { spot, rank: weight };
      if (words.some((word) => word.startsWith(q)))
        return { spot, rank: 4 + weight };
      return [];
    })
    .sort(
      (a, b) => a.rank - b.rank || a.spot.name.localeCompare(b.spot.name, "pl"),
    )
    .slice(0, limit)
    .map(({ spot }) => spot);
}

/** What to bring into view to show a spot among its neighbours. */
export function spotBox(spot: Spot): Box {
  const survey = SURVEYS.find(
    ({ region }) =>
      region === (spot.type === "place" ? spot.region?.id : spot.id),
  );
  const city = survey?.cities.find(({ place }) => place === spot.id);
  const by = spot.type === "region" || city ? 3 : survey ? 20 : 60;
  const { left, top, right, bottom } = city
    ? city.box
    : spot.type === "place"
      ? { left: spot.x, right: spot.x, top: spot.y, bottom: spot.y }
      : survey
        ? // Land beyond the chart is there, but there is nothing to see in it.
          {
            left: Math.max(spot.box.left, survey.box.left),
            right: Math.min(spot.box.right, survey.box.right),
            top: Math.max(spot.box.top, survey.box.top),
            bottom: Math.min(spot.box.bottom, survey.box.bottom),
          }
        : spot.box;
  return {
    left: left - by,
    top: top - by,
    right: right + by,
    bottom: bottom + by,
  };
}

export { MAP_SIZE };
