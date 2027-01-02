/**
 * Why: a city with a chart of its own is shown either by its painted picture or by its plan on the land, never by both
 * and never by neither. Tiles are painted in another thread and come one by one, so the closeness alone cannot decide:
 * the picture stays until every tile the city lies on has the plan, and the plan until every such tile is without it.
 * The plan has two forms, a sketch and the full one; as either shows the same city, any of them covers a tile.
 * Use in: MapEngine (which tiles to ask for and to show). Keep out: drawing, and what the plan looks like (cityPainter).
 */
import { SURVEYS } from "./survey";
import type { Box } from "./worldMap";

/** One tile among those of its level; its side is a power of two of the others'. */
export type TileAt = { level: number; column: number; row: number };
/** Side of a tile in map units. */
export type SideOf = (level: number) => number;

/** Of each city, with room for its towers and ships. */
export const CITY_BOXES: readonly Box[] = SURVEYS.flatMap(({ cities }) =>
  cities.map(({ box }) => ({
    left: box.left - 9,
    top: box.top - 5,
    right: box.right + 4,
    bottom: box.bottom + 5,
  })),
);

const meets = (a: Box, b: Box) =>
  a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;

/** Whether the tile looks different with plans; `view` leaves out cities one does not see. */
export function hasCity(
  { level, column, row }: TileAt,
  sideOf: SideOf,
  view?: Box,
  cities = CITY_BOXES,
) {
  const side = sideOf(level);
  const tile = {
    left: column * side,
    top: row * side,
    right: (column + 1) * side,
    bottom: (row + 1) * side,
  };
  return cities.some(
    (city) => meets(city, tile) && (!view || meets(city, view)),
  );
}

/** Whether there is a picture of the plan for all of the city on a tile: its own, a part of a larger one, or smaller ones. */
export function isPlanned(
  tile: TileAt,
  isPainted: (tile: TileAt) => boolean,
  isCity: (tile: TileAt) => boolean,
): boolean {
  const { level, column, row } = tile;
  for (let up = 0; up <= level; up++)
    if (isPainted({ level: level - up, column: column >> up, row: row >> up }))
      return true;
  return [0, 1, 2, 3]
    .map((i) => ({
      level: level + 1,
      column: column * 2 + (i % 2),
      row: row * 2 + (i >> 1),
    }))
    .every((child) => !isCity(child) || isPainted(child));
}

/**
 * Whether plans are to be seen now. `cityTiles` are those in view that a city lies on; `isReady` tells whether the
 * wanted version of one is painted, `isCovered` whether the plan can be shown there at all.
 */
export function plansShown<T>(
  isShown: boolean,
  isWanted: boolean,
  cityTiles: readonly T[],
  isReady: (tile: T) => boolean,
  isCovered: (tile: T) => boolean,
) {
  if (!cityTiles.length) return isWanted;
  if (isShown !== isWanted && cityTiles.every(isReady)) return isWanted;
  return isShown && cityTiles.every(isCovered);
}
