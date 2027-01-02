/**
 * Why: one way to look up and search what is on the map, whether it is a region or a place, and the hex map itself,
 * built once and only when a map is shown.
 * Use in: the map page, its list, the teaser. Keep out: React; the data is in worldMapData.
 */
import { foldText } from "@/lib/fuzzy";
import { type HexMap, buildHexMap } from "./hexMap";
import {
  CONTINENTS,
  MAP_SIZE,
  PLACES,
  type Place,
  type PlaceKind,
  REGIONS,
  type Region,
} from "./worldMapData";

export type Spot = ({ type: "region" } & Region) | ({ type: "place" } & Place);

const PLACE_KIND_LABELS: Record<PlaceKind, string> = {
  capital: "Stolica",
  town: "Miasto",
  site: "Miejsce",
};

const SPOTS: readonly Spot[] = [
  ...PLACES.map((place) => ({ type: "place" as const, ...place })),
  ...REGIONS.map((region) => ({ type: "region" as const, ...region })),
];
const byId = new Map(SPOTS.map((spot) => [spot.id, spot]));
const continentNames = new Map(CONTINENTS.map(({ id, name }) => [id, name]));

export const getSpot = (id: string | null | undefined) =>
  id ? byId.get(id) : undefined;

/** "Stolica · Durotar", "Kraina · Kalimdor". */
export function spotKicker(spot: Spot): string {
  if (spot.type === "region")
    return `Kraina · ${continentNames.get(spot.continent)}`;
  const region = getSpot(spot.region);
  return `${PLACE_KIND_LABELS[spot.kind]} · ${region?.name ?? "Wielkie Morze"}`;
}

/** Spots with the query at the start of a word; those whose name starts with it go first. */
export function searchSpots(query: string): Spot[] {
  const q = foldText(query);
  if (!q) return [];
  const rank = ({ name }: Spot) => {
    const folded = foldText(name);
    if (folded.startsWith(q)) return 0;
    return folded.split(/[\s-]+/).some((word) => word.startsWith(q)) ? 1 : 2;
  };
  return SPOTS.filter((spot) => rank(spot) < 2).sort(
    (a, b) => rank(a) - rank(b) || a.name.localeCompare(b.name, "pl"),
  );
}

let hexMap: HexMap | undefined;
export const getHexMap = (): HexMap => {
  hexMap ??= buildHexMap(REGIONS, MAP_SIZE);
  return hexMap;
};

export type Box = { left: number; top: number; right: number; bottom: number };

const padded = (box: Box, by: number): Box => ({
  left: box.left - by,
  top: box.top - by,
  right: box.right + by,
  bottom: box.bottom + by,
});

/** What to bring into view to show a spot among its neighbours. */
export function spotBox(spot: Spot): Box {
  if (spot.type === "place") {
    const { x, y } = spot;
    return padded({ left: x, right: x, top: y, bottom: y }, 130);
  }
  const shape = getHexMap().shapes.get(spot.id);
  return padded(
    shape?.box ?? { left: 0, top: 0, right: MAP_SIZE.width, bottom: 0 },
    90,
  );
}

export function continentBox(id: string): Box {
  const boxes = REGIONS.filter((region) => region.continent === id).flatMap(
    (region) => getHexMap().shapes.get(region.id)?.box ?? [],
  );
  return padded(
    {
      left: Math.min(...boxes.map((box) => box.left)),
      top: Math.min(...boxes.map((box) => box.top)),
      right: Math.max(...boxes.map((box) => box.right)),
      bottom: Math.max(...boxes.map((box) => box.bottom)),
    },
    24,
  );
}
