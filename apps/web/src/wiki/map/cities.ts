/**
 * Why: where the houses and the planted trees of a surveyed city stand. A chart gives its quarters; the houses are packed in rows within them,
 * clear of streets, squares, water, walls and great buildings, always the same ones.
 * Use in: surveyPainter and the tests. Keep out: drawing.
 */
import { isInside, reach } from "./geometry";
import { chance } from "./ground";
import type { City, Roof, Survey } from "./survey";

export type CityHouse = {
  x: number;
  y: number;
  width: number;
  roof: Roof;
  /** 0 to 1: which shape. */
  luck: number;
};
const COLUMN = 0.74;
const ROW = 0.56;
const GREAT = new Set([
  "cathedral",
  "spire",
  "gate",
  "keep",
  "abbey",
  "garrison",
]);

/** Lines within the city and how far to keep from each: streets, water and walls. */
function keepOff({ box, walls }: City, survey: Survey) {
  const isHere = ({ line }: { line: ArrayLike<number> }) =>
    line[0]! > box.left - 5 &&
    line[0]! < box.right + 5 &&
    line[1]! > box.top - 5 &&
    line[1]! < box.bottom + 5;
  return [
    ...[...survey.trails, ...survey.roads].map((line) => ({ line, by: 0.52 })),
    ...survey.rivers.map(({ line, width }) => ({ line, by: width / 2 + 0.5 })),
    ...survey.lakes.flatMap(({ rings }) =>
      rings.map((line) => ({ line, by: 0.5 })),
    ),
    ...walls.map((line) => ({ line, by: 0.72 })),
  ].filter(isHere);
}

/** Trees of the gardens, in loose rows with gaps between them. */
export function plantsOf(city: City, survey: Survey) {
  const lines = keepOff(city, survey);
  const waters = survey.lakes.map(({ rings }) => rings);
  const gap = 1.7;
  return city.gardens.flatMap((garden, index) => {
    const plants: Omit<CityHouse, "roof">[] = [];
    const xs = garden.filter((_, i) => i % 2 === 0);
    const ys = garden.filter((_, i) => i % 2 === 1);
    for (let row = 0, y = Math.min(...ys); y < Math.max(...ys); y += gap, row++)
      for (
        let column = 0, left = Math.min(...xs);
        left < Math.max(...xs);
        left += gap, column++
      ) {
        const x = left + (row % 2) * gap * 0.5;
        const luck = (salt: number) => chance(column, row, salt + index * 13);
        if (
          luck(5) < 0.25 ||
          !isInside({ x, y }, [garden]) ||
          reach(garden, x, y).d < 0.45 ||
          waters.some((rings) => isInside({ x, y }, rings)) ||
          lines.some(({ line, by }) => reach(line, x, y).d < by + 0.3)
        )
          continue;
        plants.push({ x, y, width: 1.15 + luck(6) * 0.35, luck: luck(7) });
      }
    return plants;
  });
}

export function housesOf(city: City, survey: Survey): CityHouse[] {
  const { quarters } = city;
  const lines = keepOff(city, survey);
  const great = survey.marks.filter(({ kind }) => GREAT.has(kind));
  const houses: CityHouse[] = [];
  for (const [index, { ring, roof, squares }] of quarters.entries()) {
    const xs = ring.filter((_, i) => i % 2 === 0);
    const ys = ring.filter((_, i) => i % 2 === 1);
    const [left, top] = [Math.min(...xs), Math.min(...ys)];
    for (let row = 0; top + row * ROW < Math.max(...ys); row++)
      for (let column = 0; left + column * COLUMN < Math.max(...xs); column++) {
        const luck = (salt: number) => chance(column, row, salt + index * 11);
        const x =
          left + (column + (row % 2) / 2 + (luck(1) - 0.5) * 0.3) * COLUMN;
        const y = top + (row + (luck(2) - 0.5) * 0.3) * ROW;
        if (luck(3) < 0.07 || !isInside({ x, y }, [ring])) continue;
        if (squares.some((s) => Math.hypot(s.x - x, s.y - y) < s.r + 0.3))
          continue;
        // A great building is tall: nothing hides its front.
        if (
          great.some(
            (mark) =>
              Math.abs(mark.x - x) < 1.9 &&
              y - mark.y > -2.2 &&
              y - mark.y < 1.5,
          )
        )
          continue;
        if (lines.some(({ line, by }) => reach(line, x, y).d < by)) continue;
        houses.push({
          x,
          y,
          width: 0.74 + luck(4) * 0.26,
          roof,
          luck: luck(5),
        });
      }
  }
  return houses;
}
