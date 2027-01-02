/**
 * Why: where the houses of a surveyed city stand. A chart gives its quarters; the houses are packed in rows within them,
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
const GREAT = new Set(["cathedral", "spire", "gate", "abbey", "garrison"]);

export function housesOf(city: City, survey: Survey): CityHouse[] {
  const { box, walls, quarters } = city;
  const isHere = ({ line }: { line: ArrayLike<number> }) =>
    line[0]! > box.left - 5 &&
    line[0]! < box.right + 5 &&
    line[1]! > box.top - 5 &&
    line[1]! < box.bottom + 5;
  const lines = [
    ...[...survey.trails, ...survey.roads].map((line) => ({ line, by: 0.52 })),
    ...survey.rivers.map(({ line, width }) => ({ line, by: width / 2 + 0.5 })),
    ...survey.lakes.flatMap(({ rings }) =>
      rings.map((line) => ({ line, by: 0.5 })),
    ),
    ...walls.map((line) => ({ line, by: 0.62 })),
  ].filter(isHere);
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
