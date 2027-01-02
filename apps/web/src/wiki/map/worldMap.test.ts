/** The map holds together: ids, links to the handbook, every region on its land and every place on its shore. */
import { HANDBOOK_ENTRIES } from "@wrpg/handbook";
import { expect, it } from "vitest";
import { flight, keepInside, project, unproject, viewOf } from "./camera";
import { DUSKWOOD_PLACES, highway, surveyedRoads, trails } from "./duskwood";
import { LANDMARKS } from "./illustrations";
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

it("keeps local places searchable in Duskwood", () => {
  for (const [id, name] of DUSKWOOD_PLACES) {
    expect(searchSpots(name)[0]?.id).toBe(id);
    expect(MAP_PLACES.find((place) => place.id === id)?.region?.id, id).toBe(
      "duskwood",
    );
  }
});

it("connects the southern highway, both towns and every local branch", () => {
  const generated = ROADS.map(readLine);
  expect(surveyedRoads(generated)).toHaveLength(
    generated.length - 4 + highway.length,
  );
  const remaining = new Set([...highway, ...trails]);
  const nodes = new Set(["2497.5,1372.5"]);
  for (let size = Number.POSITIVE_INFINITY; size > remaining.size; ) {
    size = remaining.size;
    for (const line of remaining) {
      const points = [];
      for (let i = 0; i < line.length; i += 2)
        points.push(line.slice(i, i + 2).join(","));
      if (points.some((p) => nodes.has(p))) {
        for (const point of points) nodes.add(point);
        remaining.delete(line);
      }
    }
  }
  expect(remaining.size).toBe(0);
  expect(nodes.has("2557.5,1366.5")).toBe(true);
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
