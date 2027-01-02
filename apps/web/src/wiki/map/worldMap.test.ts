/** The map holds together: ids, links to the handbook, every region on its land and every place on its shore. */
import { HANDBOOK_ENTRIES } from "@wrpg/handbook";
import { expect, it } from "vitest";
import { flight, keepInside, project, unproject, viewOf } from "./camera";
import { housesOf, plantsOf, sketchOf } from "./cities";
import {
  CITY_BOXES,
  type TileAt,
  hasCity,
  isPlanned,
  plansShown,
} from "./cityPlans";
import { isInside, reach } from "./geometry";
import { EDGE, lieOf } from "./ground";
import { clearOfWays, plotAt, plotCell } from "./growth";
import { LANDMARKS } from "./illustrations";
import {
  LATEST,
  STEP_OF,
  type Step,
  boxesOf,
  layOut,
  steps,
  wetness,
} from "./labels";
import { type Mark, SURVEYS, type Survey, surveyedRoads } from "./survey";
import { bridgesOf } from "./surveyPainter";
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

it("gives every border to one survey, or it would be drawn by whichever comes last", () => {
  const owners = new Map<string, string[]>();
  for (const { region, borders } of SURVEYS)
    for (const pair of new Set(
      borders.map(({ between }) => [...between].sort().join("|")),
    ))
      if (!pair.includes("sea"))
        owners.set(pair, [...(owners.get(pair) ?? []), region]);
  expect([...owners].filter(([, by]) => by.length > 1)).toEqual([]);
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

/** About as wide as the map's own type. */
const measure = (text: string, style: string) =>
  text.length * (style === "capital" || style === "continent" ? 0.56 : 0.48);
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
    expect(afar).toContain("place:orgrimmar:");
    // A phone goes from region to its places almost at once.
    if (frame.width > 1000) expect(afar).toContain("place:darkshire:far");
    expect(afar).not.toContain("place:twilight_grove:");
    const close = at(Math.max(step.near * 1.6, step.plans));
    expect(close).toContain("place:twilight_grove:");
    expect(close).toContain("place:darkshire:");
    expect(close).toContain("place:stormwind:");
    expect(close).not.toContain("place:stormwind:far");
    // Its own name stays until the land fills a laptop's view.
    expect(at(10)).not.toContain("region:duskwood");
  }
});

// ---------- The same detail everywhere at the same closeness ----------
const ALL_SCREENS = [
  ...SCREENS,
  { width: 2560, height: 1300 },
  { width: 3440, height: 1300 },
  { width: 3840, height: 2000 },
];
/**
 * Places and regions that may be named later than others of their kind, and by when. Only for a name that has no room
 * of its own; first try another place for the name, a shorter one, or the right kind.
 */
const LATE: Partial<Record<string, { by: number; why: string }>> = {
  "place:tradewinds": { by: 14, why: "stands under the picture of Boralus" },
  "place:kharanos": { by: 3.5, why: "stands at the gates of Ironforge" },
  "place:shrine_remulos": { by: 5.4, why: "stands next to Nighthaven" },
  "place:moonglade_nighthaven": {
    by: 8,
    why: "on a phone the name of its tiny region has nowhere else to go",
  },
  "region:deadwind": { by: 6, why: "a long name on a narrow strip of land" },
};
/** Names appear in strides of 1.12: one stride to make way for a neighbour is fine. */
const STRIDE = 1.13;

it("opens the land on every screen no later than the plans of its cities", () => {
  expect(LATEST.capitals).toBeLessThan(LATEST.towns);
  expect(LATEST.towns).toBeLessThan(LATEST.near);
  expect(LATEST.near).toBeLessThan(LATEST.details);
  // Or a finished city stands in bare land, as Stormwind once did beside Duskwood.
  expect(LATEST.near).toBeLessThanOrEqual(LATEST.plans);
  expect(LATEST.details).toBeLessThanOrEqual(LATEST.plans * 1.2);
  for (const frame of ALL_SCREENS) {
    const step = steps(frame);
    for (const name of Object.keys(LATEST) as Step[])
      expect(step[name], `${name} on ${frame.width}`).toBeLessThanOrEqual(
        LATEST[name],
      );
  }
});

it("names every place and region with the others of its kind, on every screen", () => {
  const first = new Map<string, { from: number; usual: number }>();
  for (const spot of spots) {
    const usual =
      spot.type === "region" ? LATEST.towns : LATEST[STEP_OF[spot.kind]];
    first.set(`${spot.type}:${spot.id}`, { from: 0, usual });
  }
  for (const frame of ALL_SCREENS) {
    const here = new Map<string, number>();
    for (const { spot, from } of layOut(frame, measure)) {
      if (!spot) continue;
      const id = `${spot.type}:${spot.id}`;
      here.set(id, Math.min(from, here.get(id) ?? Number.POSITIVE_INFINITY));
    }
    // The latest of all screens; a name that never shows is late as well.
    for (const [id, name] of first)
      name.from = Math.max(name.from, here.get(id) ?? Number.POSITIVE_INFINITY);
  }
  const late = [...first].flatMap(([id, { from, usual }]) =>
    from > (LATE[id]?.by ?? usual * STRIDE)
      ? `${id} is named from ${from.toFixed(1)}, its kind from ${usual}. Move its name or its neighbour's (the last pair of numbers in surveys/*.ts), check its kind, or add it to LATE with the reason.`
      : [],
  );
  expect(late).toEqual([]);
  const needless = Object.keys(LATE).filter((id) => {
    const name = first.get(id);
    return !name || name.from <= name.usual * STRIDE;
  });
  expect(needless, "no longer late: take them out of LATE").toEqual([]);
});

it("calls only parts of a city a district: they are named with its plan", () => {
  const cities = SURVEYS.flatMap(({ cities }) => cities);
  const astray = MAP_PLACES.filter(
    ({ kind, x, y }) =>
      kind === "district" &&
      !cities.some(
        ({ box }) =>
          x > box.left - 5 &&
          x < box.right + 5 &&
          y > box.top - 5 &&
          y < box.bottom + 5,
      ),
  );
  expect(astray.map(({ id }) => id)).toEqual([]);
});

it("shows a capital by its picture until its plan takes over, and never neither", () => {
  const planned = new Set(
    SURVEYS.flatMap(({ cities }) => cities.map(({ place }) => place)),
  );
  const capitals = MAP_PLACES.filter(({ kind }) => kind === "capital");
  for (const frame of [...SCREENS, { width: 3200, height: 1440 }]) {
    const labels = layOut(frame, measure);
    const step = steps(frame);
    expect(step.cities).toBeLessThan(step.plans);
    for (const { id } of capitals) {
      const own = labels.filter(({ spot }) => spot?.id === id);
      const start = Math.min(...own.map(({ from }) => from));
      for (let k = start; k <= 24; k *= 1.03) {
        const shown = own.filter(({ from, to }) => k >= from && k < to);
        expect(shown.length, `${id} at ${k}`).toBe(1);
        const isPicture = Boolean(shown[0]!.sign);
        expect(isPicture, `${id} at ${k}`).toBe(
          !planned.has(id) || k < step.cities,
        );
      }
    }
    // Parts of a city are named on its plan only.
    for (const { from, spot } of labels)
      if (spot?.type === "place" && spot.kind === "district")
        expect(from, spot.id).toBeGreaterThanOrEqual(step.plans);
    // The great ones while the whole city is still in view.
    for (const id of ["cathedral_square", "trade_district", "mage_quarter"]) {
      const own = labels.find(({ spot }) => spot?.id === id);
      expect(own?.from, `${id} on ${frame.width}`).toBeLessThan(9);
    }
  }
});

it("changes a city's picture for its plan while the picture covers the city", () => {
  for (const frame of SCREENS) {
    const k = steps(frame).cities;
    for (const { spot, sign, to } of layOut(frame, measure)) {
      const city = SURVEYS.flatMap(({ cities }) => cities).find(
        ({ place }) => place === spot?.id,
      );
      if (!city || !sign || to !== k) continue;
      const picture = Math.min(sign.most, Math.max(sign.least, sign.at * k));
      const plan = (city.box.right - city.box.left) * k;
      expect(plan / picture, city.place).toBeLessThan(1);
      expect(plan / picture, city.place).toBeGreaterThan(0.7);
    }
  }
});

it("keeps every quarter and great building of a city in its sketch", () => {
  for (const survey of SURVEYS)
    for (const city of survey.cities) {
      const { houses, towers, great } = sketchOf(city, survey);
      const all = housesOf(city, survey);
      for (const { roof } of all)
        expect(houses.some((house) => house.roof === roof)).toBe(true);
      expect(houses.length).toBeLessThan(all.length / 2);
      expect(towers.length).toBeGreaterThan(5);
      expect(great.length).toBeGreaterThan(1);
    }
});

it("covers all quarters and gardens of a city with its ground", () => {
  for (const { cities } of SURVEYS)
    for (const { ground, quarters, gardens, place } of cities)
      for (const ring of [...quarters.map(({ ring }) => ring), ...gardens])
        for (let i = 0; i < ring.length; i += 2) {
          const at = { x: ring[i]!, y: ring[i + 1]! };
          const isCovered =
            isInside(at, [ground]) || reach(ground, at.x, at.y).d < 0.7;
          expect(isCovered, `${place} ${at.x}, ${at.y}`).toBe(true);
        }
});

it("changes a city's picture for its plan only when all its tiles are painted, both ways", () => {
  const sideOf = (level: number) => 2048 / 2 ** level;
  const city = CITY_BOXES[0]!;
  const level = 6;
  const side = sideOf(level);
  const tiles: TileAt[] = [];
  for (
    let row = Math.floor(city.top / side);
    row <= Math.floor(city.bottom / side);
    row++
  )
    for (
      let column = Math.floor(city.left / side);
      column <= Math.floor(city.right / side);
      column++
    )
      tiles.push({ level, column, row });
  expect(tiles.length).toBeGreaterThan(1);
  expect(tiles.every((tile) => hasCity(tile, sideOf))).toBe(true);
  const painted = new Set<string>();
  const key = (tile: object) => JSON.stringify(Object.values(tile));
  const isPainted = (tile: object) => painted.has(key(tile));
  const isCovered = (tile: (typeof tiles)[number]) =>
    isPlanned(tile, isPainted, (at) => hasCity(at, sideOf));
  const closer = (isShown: boolean) =>
    plansShown(isShown, true, tiles, isPainted, isCovered);

  for (const tile of tiles) {
    expect(closer(false)).toBe(false);
    painted.add(key(tile));
  }
  expect(closer(false)).toBe(true);
  expect(closer(true)).toBe(true);
  // Away again: the plan stays until the land without it is painted.
  const away = (isReady: boolean) =>
    plansShown(true, false, tiles, () => isReady, isCovered);
  expect(away(false)).toBe(true);
  expect(away(true)).toBe(false);
  // Without a plan to show, the picture is back at once.
  painted.delete(key(tiles[0]!));
  expect(closer(true)).toBe(false);
  // A larger tile with the plan will do, and so will all the smaller ones with the city.
  const [{ column, row }] = tiles as [(typeof tiles)[number]];
  painted.add(key({ level: 5, column: column >> 1, row: row >> 1 }));
  expect(closer(true)).toBe(true);
  // Out of sight there is nothing to wait for.
  expect(plansShown(false, true, [], isPainted, isCovered)).toBe(true);
});

it("bridges a neighbour's river where a road crosses it", () => {
  const owner = SURVEYS.find(({ region }) => region === "duskwood")!;
  const guest = SURVEYS.find(({ region }) => region === "westfall")!;
  const { line } = owner.rivers[0]!;
  const [x, y] = [line[20]!, line[21]!];
  const roads = [Float32Array.from([x - 3, y - 3, x + 3, y + 3.1])];
  const trails: Float32Array[] = [];
  expect(bridgesOf({ ...guest, roads, trails, box: owner.box })).not.toEqual(
    [],
  );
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

it("prints no region's name on a lake", () => {
  // On a phone a name is as wide as its region: there it takes the driest spot there is.
  const wet = SCREENS.slice(0, 2).flatMap((frame) =>
    layOut(frame, measure)
      .filter(({ style }) => style === "region")
      .filter((label) => wetness(label, measure) > 0)
      .map(({ text }) => text),
  );
  expect([...new Set(wet)]).toEqual([]);
});

// ---------- Nothing lies on anything else, in any survey ----------
type Spot = { x: number; y: number };
/** Half the width of a sign where it stands. Others are about as wide as a house. */
const FOOT: Partial<Record<Mark, number>> = {
  cross: 0.2,
  stone: 0.25,
  menhir: 0.3,
  stump: 0.25,
  tent: 0.5,
  abbey: 1.6,
  cathedral: 1.3,
  garrison: 1.5,
  gate: 1.1,
  keep: 2.3,
  inn: 0.8,
  sawmill: 1.1,
};
const footOf = (kind: Mark) => FOOT[kind] ?? 0.5;
/** Belong to the water, or stand where a road leads through. */
const ON_WATER = new Set<Mark>(["boat", "ship", "falls"]);
const ON_ROAD = new Set<Mark>([
  "gate",
  "statue",
  "portal",
  "cave",
  "mine",
  "keep",
]);
const watersOf = ({ lakes, rivers }: Survey) => ({
  lakes: lakes.map(({ rings }) => rings),
  rivers,
});
/** How deep a spot lies in the water; below 0 on land. */
function depth(survey: Survey, at: Spot) {
  const { lakes, rivers } = watersOf(survey);
  return Math.max(
    Number.NEGATIVE_INFINITY,
    ...rivers.map(({ line, width }) => width / 2 - reach(line, at.x, at.y).d),
    ...lakes.map(
      (rings) =>
        Math.min(...rings.map((ring) => reach(ring, at.x, at.y).d)) *
        (isInside(at, rings) ? 1 : -1),
    ),
  );
}
it("lays timber decks over water with at least one end on land", () => {
  for (const survey of SURVEYS)
    for (const deck of survey.decks) {
      const { x, y, length, angle } = deck;
      const dx = (Math.cos(angle) * length) / 2;
      const dy = (Math.sin(angle) * length) / 2;
      expect(depth(survey, deck)).toBeGreaterThan(0);
      expect(
        Math.min(
          depth(survey, { x: x - dx, y: y - dy }),
          depth(survey, { x: x + dx, y: y + dy }),
        ),
      ).toBeLessThan(0);
    }
});

const way = (lines: readonly Float32Array[], at: Spot) =>
  Math.min(...lines.map((line) => reach(line, at.x, at.y).d));
it("joins every pier and bridge over the sea to the land", () => {
  const adrift = SURVEYS.flatMap(({ piers }) => piers)
    .filter(
      ({ line: [x, y, toX, toY] }) =>
        !regionAt({ x: x!, y: y! }) && !regionAt({ x: toX!, y: toY! }),
    )
    .map(({ line }) => [...line]);
  expect(adrift).toEqual([]);
});
const around = (at: Spot, r: number): Spot[] =>
  [0, 1, 2, 3].map((i) => ({
    x: at.x + r * Math.cos((i * Math.PI) / 2),
    y: at.y + r * 0.5 * Math.sin((i * Math.PI) / 2),
  }));
/** A grid of points over a field, edges included. */
const over = ({ x, y, w, h, turn }: Survey["fields"][number]) =>
  Array.from({ length: 49 }, (_, i): Spot => {
    const [u, v] = [((i % 7) / 6 - 0.5) * w, (Math.floor(i / 7) / 6 - 0.5) * h];
    return {
      x: x + u * Math.cos(turn) - v * Math.sin(turn),
      y: y + u * Math.sin(turn) + v * Math.cos(turn),
    };
  });
const covers = (field: Survey["fields"][number], at: Spot) => {
  const [dx, dy] = [at.x - field.x, at.y - field.y];
  const u = dx * Math.cos(field.turn) + dy * Math.sin(field.turn);
  const v = dy * Math.cos(field.turn) - dx * Math.sin(field.turn);
  return Math.abs(u) < field.w / 2 - 0.05 && Math.abs(v) < field.h / 2 - 0.05;
};

it.each(SURVEYS.map((survey) => [survey.region, survey] as const))(
  "keeps fields and signs of %s off each other, roads and water",
  (_, survey) => {
    const { fields, marks, roads, trails } = survey;
    const found: string[] = [];
    const place = ({ x, y }: Spot) => `${x.toFixed(1)}, ${y.toFixed(1)}`;
    for (const [i, field] of fields.entries()) {
      const points = over(field);
      const name = `field at ${place(field)}`;
      if (
        fields
          .slice(i + 1)
          .some((other) => points.some((p) => covers(other, p)))
      )
        found.push(`${name}: on a field`);
      if (points.some((p) => way(roads, p) < 0.4)) found.push(`${name}: road`);
      if (points.some((p) => depth(survey, p) > 0))
        found.push(`${name}: water`);
    }
    for (const [i, mark] of marks.entries()) {
      const r = footOf(mark.kind);
      const points = [mark, ...around(mark, r)];
      const name = `${mark.kind} at ${place(mark)}`;
      if (!ON_WATER.has(mark.kind)) {
        if (points.some((p) => depth(survey, p) > 0))
          found.push(`${name}: water`);
        if (fields.some((field) => points.some((p) => covers(field, p))))
          found.push(`${name}: field`);
        if (!ON_ROAD.has(mark.kind) && way(roads, mark) < 0.28 + r * 0.8)
          found.push(`${name}: road`);
        if (way(survey.ruins, mark) < 0.2 + r * 0.8)
          found.push(`${name}: wall`);
        if (!regionAt(mark)) found.push(`${name}: sea`);
      }
      for (const other of marks.slice(i + 1)) {
        const gap = (r + footOf(other.kind)) * 0.9;
        if (
          Math.abs(mark.x - other.x) < gap &&
          Math.abs(mark.y - other.y) < 0.55
        )
          found.push(`${name}: ${other.kind}`);
      }
    }
    for (const city of survey.cities)
      for (const plant of plantsOf(city, survey)) {
        if (depth(survey, plant) > -0.2)
          found.push(`tree ${place(plant)}: water`);
        if (way([...roads, ...trails, ...city.walls], plant) < 0.5)
          found.push(`tree ${place(plant)}: street or wall`);
      }
    for (const city of survey.cities)
      for (const house of housesOf(city, survey)) {
        if (depth(survey, house) > -0.2)
          found.push(`town house at ${place(house)}: water`);
        if (way([...roads, ...trails], house) < 0.4)
          found.push(`town house at ${place(house)}: street`);
        if (way(city.walls, house) < 0.4)
          found.push(`town house at ${place(house)}: wall`);
      }
    expect(found).toEqual([]);
  },
);

it.each(SURVEYS.map((survey) => [survey.region, survey] as const))(
  "lets nothing grow on the water, roads, fields and signs of %s",
  (_, survey) => {
    const { region, open } = lieOf(survey);
    const roomAt = ({ x, y }: Spot) => {
      const column = Math.round((x - open.left) / open.cell - 0.5);
      const row = Math.round((y - open.top) / open.cell - 0.5);
      const isHere =
        column >= 0 && row >= 0 && column < open.columns && row < open.rows;
      return isHere ? open.data[row * open.columns + column]! : 1;
    };
    const { box } = region;
    const grown: Spot[] = [];
    for (let y = box.top - EDGE; y < box.bottom + EDGE; y += 0.7)
      for (let x = box.left - EDGE; x < box.right + EDGE; x += 0.7)
        if (depth(survey, { x, y }) > 0.1 && roomAt({ x, y }) < 0.36)
          grown.push({ x, y });
    for (const line of survey.roads)
      for (let i = 0; i < line.length; i += 2)
        grown.push(
          ...[{ x: line[i]!, y: line[i + 1]! }].filter(
            (at) => roomAt(at) < 0.36,
          ),
        );
    for (const at of [...survey.fields.flatMap(over), ...survey.marks])
      if (roomAt(at) < 0.36) grown.push(at);
    expect(grown).toEqual([]);
  },
);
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
  const mask = new Uint8Array(32 * 32);
  const clear = () => clearOfWays(mask, 32, 16, 20, 8);
  expect(clear()).toBe(true);
  for (const [x, y] of [
    [8, 10],
    [6, 6],
    [10, 7],
  ] as const) {
    mask.fill(0);
    mask[2 * y * 32 + 2 * x] = 255;
    expect(clear()).toBe(false);
  }
});
