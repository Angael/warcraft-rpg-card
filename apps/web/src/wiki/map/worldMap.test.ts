/** The map holds together: ids, links to the handbook, every region on its land and every place on its shore. */
import { HANDBOOK_ENTRIES } from "@wrpg/handbook";
import { expect, it } from "vitest";
import { flight, keepInside, project, unproject, viewOf } from "./camera";
import { clearOfWays, plotAt, plotCell } from "./growth";
import { LANDMARKS } from "./illustrations";
import { boxesOf, layOut, steps } from "./labels";
import { SURVEYS, surveyedRoads } from "./survey";
import {
  COAST,
  MAP_PLACES,
  MAP_REGIONS,
  MAP_SIZE,
  getSpot,
  readLine,
  regionAt,
  searchSpots,
  spotBox,
} from "./worldMap";
import { REGIONS } from "./worldMapData";
import { ROADS } from "./worldMapShapes";

const spots = [...MAP_REGIONS, ...MAP_PLACES];

it("has unique ids", () => {
  expect(new Set(spots.map(({ id }) => id)).size).toBe(spots.length);
});

it("links only to existing handbook entries", () => {
  const known = new Set(HANDBOOK_ENTRIES.map(({ id }) => id));
  const linked = spots.flatMap(({ entries }) => entries ?? []);
  expect(linked.filter((id) => !known.has(id))).toEqual([]);
});

it("gives every region closed land with its name on it", () => {
  expect(MAP_REGIONS.map(({ id }) => id).sort()).toEqual(
    REGIONS.map(({ id }) => id).sort(),
  );
  for (const region of MAP_REGIONS) {
    expect(regionAt(region.label)?.id).toBe(region.id);
    for (const ring of [...region.rings, ...COAST])
      expect([...ring.slice(0, 2)], region.id).toEqual([...ring.slice(-2)]);
  }
});

it("puts places in the regions they belong to", () => {
  const atSea = MAP_PLACES.filter(({ region }) => !region);
  expect(atSea.map(({ id }) => id)).toEqual(["maelstrom"]);
  const regionOf = (id: string) => {
    const spot = getSpot(id);
    return spot?.type === "place" ? spot.region?.id : undefined;
  };
  expect({
    stormwind: regionOf("stormwind"),
    orgrimmar: regionOf("orgrimmar"),
    silvermoon: regionOf("silvermoon"),
    exodar: regionOf("exodar"),
    dalaran: regionOf("dalaran"),
    boralus: regionOf("boralus"),
  }).toEqual({
    stormwind: "elwynn",
    orgrimmar: "durotar",
    silvermoon: "quelthalas",
    exodar: "azuremyst",
    dalaran: "crystalsong",
    boralus: "tiragarde",
  });
});

it("finds names without diacritics, the best known first", () => {
  expect(searchSpots("zelazna")[0]).toBe(getSpot("zelazna_kuznia"));
  expect(searchSpots("storm")[0]).toBe(getSpot("stormwind"));
  expect(searchSpots("gilneas").map(({ id }) => id)).toEqual([
    "gilneas",
    "miasto_gilneas",
  ]);
  expect(searchSpots("xyz")).toEqual([]);
});

it("flies from view to view and never looks past the edge of the world", () => {
  const frame = { width: 1200, height: 700 };
  const [from, to] = ["darnassus", "stormwind"].map((id) =>
    viewOf(spotBox(getSpot(id)!), frame, MAP_SIZE),
  ) as [ReturnType<typeof viewOf>, ReturnType<typeof viewOf>];
  const path = flight(from, to, frame);
  expect(path.at(0).x).toBeCloseTo(from.x, 3);
  expect(path.at(0).k).toBeCloseTo(from.k, 3);
  expect(path.at(1)).toEqual(to);
  expect(path.at(0.999).x).toBeCloseTo(to.x, 0);
  // A long way is flown high.
  expect(path.at(0.5).k).toBeLessThan(from.k / 2);
  const corner = keepInside({ x: -500, y: 9999, k: 2 }, frame, MAP_SIZE);
  expect(corner).toEqual({ x: 300, y: MAP_SIZE.height - 175, k: 2 });
});

it("assigns distinct illustrations to all capitals and only to known landmarks", () => {
  for (const id of LANDMARKS.keys())
    expect(getSpot(id)?.type, id).toBe("place");
  const capitals = MAP_PLACES.filter((place) => place.kind === "capital");
  const cells = capitals.map((place) => LANDMARKS.get(place.id));
  expect(cells).not.toContain(undefined);
  expect(new Set(cells).size).toBe(capitals.length);
});

it("keeps places of a survey searchable and in their region", () => {
  for (const { region, places } of SURVEYS)
    for (const { id, name } of places) {
      expect(searchSpots(name)[0]?.id).toBe(id);
      expect(MAP_PLACES.find((place) => place.id === id)?.region?.id, id).toBe(
        region,
      );
    }
});

it("joins every road and path of a survey to the roads around it", () => {
  const generated = ROADS.map(readLine);
  const own = new Set(
    SURVEYS.flatMap(({ roads, trails }) => [...roads, ...trails]),
  );
  const key = (line: ArrayLike<number>, i: number) =>
    `${line[i]!.toFixed(1)},${line[i + 1]!.toFixed(1)}`;
  const nodes = new Set<string>();
  for (const line of surveyedRoads(generated))
    if (!own.has(line))
      for (let i = 0; i < line.length; i += 2) nodes.add(key(line, i));
  // Read off a chart, so the ends that lead out meet the old roads to within a step.
  const meets = (line: ArrayLike<number>, i: number) =>
    nodes.has(key(line, i)) ||
    [...nodes].some((node) => {
      const [x, y] = node.split(",").map(Number) as [number, number];
      return Math.hypot(x - line[i]!, y - line[i + 1]!) < 0.4;
    });
  for (let size = -1; size !== own.size; ) {
    size = own.size;
    for (const line of own) {
      const points = Array.from({ length: line.length / 2 }, (_, i) => i * 2);
      if (!points.some((i) => meets(line, i))) continue;
      for (const i of points) nodes.add(key(line, i));
      own.delete(line);
    }
  }
  expect([...own].map((line) => [line[0], line[1]])).toEqual([]);
});

const measure = (text: string, style: string) =>
  text.length * (style === "capital" || style === "continent" ? 0.56 : 0.5);
const SCREENS = [
  { width: 1400, height: 900 },
  { width: 1920, height: 950 },
  { width: 400, height: 850 },
];

it("prints names that never meet, at any closeness", () => {
  const meeting: string[] = [];
  for (const frame of SCREENS) {
    const labels = layOut(frame, measure);
    for (let k = 0.14; k <= 24; k *= 1.17) {
      const shown = labels
        .filter(({ from, to }) => k >= from && k < to)
        .map((label) => ({ id: label.id, ...boxesOf(label, k, measure) }));
      for (const [i, a] of shown.entries())
        for (const b of shown.slice(i + 1)) {
          if (
            a.name.left < b.name.right - 0.5 &&
            a.name.right > b.name.left + 0.5 &&
            a.name.top < b.name.bottom - 0.5 &&
            a.name.bottom > b.name.top + 0.5
          )
            meeting.push(`${a.id} and ${b.id} at ${k.toFixed(2)}`);
        }
    }
  }
  expect(meeting).toEqual([]);
});

it("shows more only step by step: continents, regions, cities, then a region's own places", () => {
  for (const frame of SCREENS) {
    const labels = layOut(frame, measure);
    const step = steps(frame);
    const at = (k: number) =>
      labels.filter(({ from, to }) => k >= from && k < to).map(({ id }) => id);
    const kinds = (k: number) =>
      new Set(
        at(k)
          .filter((id) => !id.startsWith("water"))
          .map((id) => id.split(":")[0]),
      );
    expect([...kinds(step.regions * 0.99)]).toEqual(["continent"]);
    expect(kinds(step.regions * 1.3).has("continent")).toBe(false);
    expect(kinds(step.regions * 1.3).has("region")).toBe(true);
    const afar = at(step.near * 0.98);
    expect(afar).toContain("place:stormwind:");
    // A phone goes from region to its places almost at once.
    if (frame.width > 1000) expect(afar).toContain("place:darkshire:far");
    expect(afar).not.toContain("place:twilight_grove:");
    const close = at(step.near * 1.6);
    expect(close).toContain("place:twilight_grove:");
    expect(close).toContain("place:darkshire:");
    expect(close).not.toContain("region:duskwood");
  }
});

it("has a name on the map for every place, if one comes close enough", () => {
  const ids = layOut(SCREENS[0]!, measure).map(({ spot }) => spot?.id);
  expect(spots.map(({ id }) => id).filter((id) => !ids.includes(id))).toEqual(
    [],
  );
});

it("keeps world coordinates when a pin moves between screens and zoom levels", () => {
  for (const frame of [
    { width: 400, height: 850 },
    { width: 1400, height: 900 },
  ]) {
    const view = viewOf(spotBox(getSpot("duskwood")!), frame, MAP_SIZE);
    const pixel = project(view, frame, 2529.7, 1359);
    const point = unproject(view, frame, pixel.x, pixel.y);
    expect(point.x).toBeCloseTo(2529.7, 6);
    expect(point.y).toBeCloseTo(1359, 6);
  }
});

it("keeps rotated plots inside separate cells across tile boundaries", () => {
  for (let row = 180; row < 210; row++)
    for (let col = 340; col < 380; col++) {
      const { x, y, width } = plotAt(col, row);
      const radius = Math.hypot(0.46 + 0.0225, 0.36 + 0.0225) * width;
      expect(
        Math.min(
          x - col * plotCell,
          (col + 1) * plotCell - x,
          y - row * plotCell,
          (row + 1) * plotCell - y,
        ),
      ).toBeGreaterThan(radius);
    }
});

it("rejects a tree whose crown or foot touches a river or lake", () => {
  const mask = new Uint8ClampedArray(16 * 16 * 4);
  const clear = () => clearOfWays(mask, 16, 16, 20, 8);
  expect(clear()).toBe(true);
  for (const [x, y] of [
    [8, 10],
    [6, 6],
    [10, 7],
  ] as const) {
    mask.fill(0);
    mask[(y * 16 + x) * 4 + 3] = 255;
    expect(clear()).toBe(false);
  }
});
