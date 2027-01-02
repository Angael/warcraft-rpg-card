/** The map data holds together: ids, links to the handbook, and every region and place on its own land. */
import { HANDBOOK_ENTRIES } from "@wrpg/handbook";
import { expect, it } from "vitest";
import { continentBox, getHexMap, getSpot, searchSpots } from "./worldMap";
import { CONTINENTS, MAP_SIZE, PLACES, REGIONS } from "./worldMapData";

const spots = [...REGIONS, ...PLACES];

it("has unique ids", () => {
  expect(new Set(spots.map(({ id }) => id)).size).toBe(spots.length);
});

it("links only to existing handbook entries", () => {
  const known = new Set(HANDBOOK_ENTRIES.map(({ id }) => id));
  const linked = spots.flatMap(({ entries }) => entries ?? []);
  expect(linked.filter((id) => !known.has(id))).toEqual([]);
});

it("gives every region land and every place its region", () => {
  const { shapes, regionAt } = getHexMap();
  expect(REGIONS.filter(({ id }) => !shapes.has(id))).toEqual([]);
  const astray = PLACES.filter(
    (place) => (regionAt(place) ?? null) !== place.region,
  );
  expect(astray.map(({ id }) => id)).toEqual([]);
});

it("closes every outline inside the map", () => {
  for (const { id, path, box } of getHexMap().shapes.values()) {
    const loops = path.split("M").filter(Boolean);
    for (const loop of loops)
      expect(loop.split("L").length, id).toBeGreaterThanOrEqual(6);
    expect(Math.min(box.left, box.top), id).toBeGreaterThan(0);
    expect(box.right, id).toBeLessThan(MAP_SIZE.width);
    expect(box.bottom, id).toBeLessThan(MAP_SIZE.height);
  }
  for (const { id } of CONTINENTS)
    expect(continentBox(id).right, id).toBeGreaterThan(0);
});

it("finds names without diacritics, the start of a name first", () => {
  expect(searchSpots("zelazna")[0]).toBe(getSpot("zelazna_kuznia"));
  expect(searchSpots("gilneas").map(({ id }) => id)).toEqual([
    "gilneas",
    "miasto_gilneas",
  ]);
  expect(searchSpots("xyz")).toEqual([]);
});
