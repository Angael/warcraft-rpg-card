/**
 * Why: the plan of a surveyed city: cobbled ground with lawns, quarters packed with houses, white walls with towers,
 * quays over the water. It takes the place of the city's painted picture (cityPlans), first as a sketch, so it has to
 * look like a town on its own.
 * Use in: surveyPainter. Keep out: where houses stand (cities).
 */
import { type CityHouse, housesOf, plantsOf, sketchOf } from "./cities";
import { putTree, stampAt } from "./glyphs";
import { chance } from "./ground";
import type { Ink } from "./mapSprites";
import { MARKS } from "./marks";
import type { City, Roof, Survey } from "./survey";
import type { Line } from "./worldMap";

type Pen = OffscreenCanvasRenderingContext2D;

export const ringOf = (line: Line) => {
  const path = new Path2D();
  for (let i = 0; i < line.length; i += 2) path.lineTo(line[i]!, line[i + 1]!);
  return path;
};

const built = new WeakMap<City, CityHouse[]>();
function houses(city: City, survey: Survey) {
  let all = built.get(city);
  if (!all) {
    all = housesOf(city, survey);
    built.set(city, all);
  }
  return all;
}

type Edges = readonly [number, number, number, number];
/** Courses of cobbles all over the city, most of them worn away: enough to tell a town from a meadow. */
function cobbles(
  c: Pen,
  ink: Ink,
  ground: Path2D,
  box: City["box"],
  view: Edges,
) {
  c.save();
  c.clip(ground);
  const [wide, high] = [0.62, 0.34];
  const stones = new Path2D();
  const slabs = new Path2D();
  const first = Math.floor(Math.max(box.left, view[0]) / wide) - 1;
  const last = Math.min(box.right, view[2]) / wide;
  const end = Math.min(box.bottom, view[3]) / high;
  for (
    let row = Math.floor(Math.max(box.top, view[1]) / high);
    row < end;
    row++
  )
    for (let column = first; column < last; column++) {
      const luck = chance(column, row, 61);
      const x = (column + (row % 2) / 2) * wide;
      const y = row * high;
      if (luck > 0.52) stones.roundRect(x, y, wide * 0.86, high * 0.8, 0.09);
      if (luck < 0.16) slabs.rect(x, y, wide, high);
    }
  c.globalAlpha = 0.1;
  c.fillStyle = ink.ink;
  c.fill(slabs);
  c.globalAlpha = 0.26;
  c.strokeStyle = ink.ink;
  c.lineWidth = 0.05;
  c.stroke(stones);
  c.restore();
}

/** `view` is the part of the map on this sheet. */
export function paintPaving(
  c: Pen,
  ink: Ink,
  { cities, rivers }: Survey,
  view: Edges,
  isSketch = false,
) {
  c.save();
  c.lineJoin = "round";
  for (const { ground, gardens, box } of cities) {
    const all = ringOf(ground);
    // Trodden earth around it, then the city's own floor, opaque: no meadow shows through.
    c.strokeStyle = ink.umber;
    for (const [width, alpha] of [
      [2.4, 0.1],
      [1.3, 0.16],
    ] as const) {
      c.globalAlpha = alpha;
      c.lineWidth = width;
      c.stroke(all);
    }
    c.globalAlpha = 1;
    c.fillStyle = ink.sand;
    c.fill(all);
    c.globalAlpha = 0.34;
    c.fillStyle = ink.rock;
    c.fill(all);
    if (!isSketch) cobbles(c, ink, all, box, view);
    for (const garden of gardens) {
      const lawn = ringOf(garden);
      c.globalAlpha = 1;
      c.fillStyle = ink.fresh;
      c.fill(lawn);
      c.globalAlpha = 0.3;
      c.fillStyle = ink.leaf;
      c.fill(lawn);
      c.globalAlpha = 0.8;
      c.strokeStyle = ink.ink;
      c.lineWidth = 0.1;
      c.stroke(lawn);
    }
  }
  // Canals run between stone banks.
  c.lineCap = c.lineJoin = "round";
  for (const [by, color] of [
    [0.95, ink.ink],
    [0.72, ink.straw],
  ] as const)
    for (const { line, width, isCity } of rivers) {
      if (!isCity) continue;
      c.strokeStyle = color;
      c.lineWidth = width + by;
      c.stroke(ringOf(line));
    }
  for (const { quarters } of cities) {
    for (const { ring, squares } of quarters) {
      const ground = ringOf(ring);
      c.globalAlpha = 0.2;
      c.strokeStyle = ink.ink;
      c.lineWidth = 0.9;
      c.stroke(ground);
      c.globalAlpha = 0.86;
      c.fillStyle = c.strokeStyle = ink.straw;
      c.lineWidth = 0.55;
      c.fill(ground);
      c.stroke(ground);
      c.globalAlpha = 0.5;
      c.fillStyle = ink.paper;
      for (const { x, y, r } of squares) {
        c.beginPath();
        c.arc(x, y, r, 0, 7);
        c.fill();
      }
    }
  }
  c.restore();
}

/** A wall is its foot line, raised: stroked from the ground up, so that it looks right whichever way it runs. */
function wall(c: Pen, ink: Ink, line: Line) {
  const path = ringOf(line);
  const raise = (from: number, to: number, width: number, color: string) => {
    c.strokeStyle = color;
    c.lineWidth = width;
    for (let z = from; z <= to + 1e-6; z += 0.08) {
      c.save();
      c.translate(0, -z);
      c.stroke(path);
      c.restore();
    }
  };
  c.lineJoin = c.lineCap = "round";
  c.globalAlpha = 0.2;
  c.save();
  c.translate(0.18, 0.12);
  raise(0, 0, 0.95, ink.ink);
  c.restore();
  c.globalAlpha = 1;
  raise(0, 0.9, 0.66, ink.ink);
  raise(0, 0.56, 0.46, ink.straw);
  raise(0.66, 0.9, 0.46, ink.paper);
  c.setLineDash([0.22, 0.28]);
  c.lineCap = "butt";
  raise(0.9, 0.9, 0.2, ink.ink);
  c.setLineDash([]);
  c.lineCap = "round";
}

/** How much larger than drawn: towers have to stand out over the roofs. */
const TOWER = 1.35;
function wallTower(c: Pen, ink: Ink) {
  c.lineWidth = 0.085;
  c.strokeStyle = ink.ink;
  c.fillStyle = ink.paper;
  const body = new Path2D("M-.36.06V-1.02H.36V.06Q0 .2-.36.06Z");
  c.fill(body);
  c.globalAlpha = 0.24;
  c.fillStyle = ink.ink;
  c.fill(new Path2D("M.06.13V-1.02H.36V.06Q.2.13.06.13Z"));
  c.globalAlpha = 1;
  c.stroke(body);
  const roof = new Path2D("M-.48-1L0-1.78L.48-1Q0-.86-.48-1Z");
  c.fillStyle = ink.slate;
  c.fill(roof);
  c.globalAlpha = 0.25;
  c.fillStyle = ink.ink;
  c.fill(new Path2D("M0-1.78L.48-1Q.3-.93.1-.92Z"));
  c.globalAlpha = 1;
  c.stroke(roof);
  c.fillStyle = ink.ink;
  c.fillRect(-0.06, -0.72, 0.12, 0.26);
}

const ROOFS: Record<Roof, (ink: Ink) => string> = {
  slate: (ink) => ink.slate,
  clay: (ink) => ink.clay,
  violet: (ink) => ink.plum,
  umber: (ink) => ink.umber,
};
const SHAPES = 5;
/** One wide, on its foot at (0, 0): white walls under a roof seen from its long side or its gable. */
function townHouse(c: Pen, ink: Ink, cover: string, variant: number) {
  const tall = 0.34 + (variant % 3) * 0.07;
  c.strokeStyle = ink.ink;
  c.lineWidth = 0.07;
  const isGable = variant % 2 === 1;
  const walls = new Path2D(
    isGable
      ? `M-.36 0V${-tall}L0 ${-tall - 0.4}L.36 ${-tall}V0Z`
      : `M-.42 0V${-tall}H.42V0Z`,
  );
  c.fillStyle = ink.paper;
  c.fill(walls);
  c.globalAlpha = 0.2;
  c.fillStyle = ink.ink;
  c.fill(new Path2D(`M.08 0V${-tall}H${isGable ? 0.36 : 0.42}V0Z`));
  c.globalAlpha = 1;
  c.stroke(walls);
  const top = -tall - 0.42;
  const roof = new Path2D(
    isGable
      ? `M-.47 ${-tall + 0.06}L0 ${top - 0.1}L.47 ${-tall + 0.06}L.34 ${-tall + 0.08}L0 ${top + 0.12}L-.34 ${-tall + 0.08}Z`
      : `M-.5 ${-tall + 0.03}L-.32 ${top}H.32L.5 ${-tall + 0.03}Z`,
  );
  c.fillStyle = cover;
  c.fill(roof);
  c.stroke(roof);
  c.fillStyle = ink.ink;
  c.fillRect(-0.08, -0.2, 0.15, 0.2);
  if (variant === 2 || variant === 4) {
    c.fillStyle = ink.paper;
    c.fillRect(0.14, top - 0.14, 0.13, 0.24);
    c.strokeRect(0.14, top - 0.14, 0.13, 0.24);
  }
}

/** Walls first: a house keeps far enough from them never to stand behind one. */
export function paintCityWalls(c: Pen, ink: Ink, { cities }: Survey) {
  for (const { walls } of cities) for (const line of walls) wall(c, ink, line);
}
/** What stands in a city, for the survey's own marks to be sorted among. `pixels` is device pixels per map unit. */
export function cityStamps(c: Pen, ink: Ink, survey: Survey, pixels: number) {
  return survey.cities.flatMap((city) => [
    ...city.walls.flatMap((line) =>
      Array.from({ length: line.length / 2 }, (_, i) => ({
        x: line[i * 2]!,
        y: line[i * 2 + 1]! + 0.25,
        draw: () => {
          c.save();
          c.translate(line[i * 2]!, line[i * 2 + 1]! + 0.14);
          c.scale(TOWER, TOWER);
          wallTower(c, ink);
          c.restore();
        },
      })),
    ),
    ...plantsOf(city, survey).map(({ x, y, width, luck }) => ({
      x,
      y,
      draw: () => putTree(c, ink, "linden", x, y, width, pixels, luck),
    })),
    ...houses(city, survey).map(({ x, y, width, roof, luck }) => ({
      x,
      y,
      draw: () => {
        const variant = Math.floor(luck * SHAPES);
        stampAt(c, `town-${roof}${variant}`, x, y, width, pixels, (pen) =>
          townHouse(pen, ink, ROOFS[roof](ink), variant),
        );
      },
    })),
  ]);
}

type Sketch = ReturnType<typeof sketchOf>;
const sketched = {
  fine: new WeakMap<City, Sketch>(),
  coarse: new WeakMap<City, Sketch>(),
};
/**
 * The same city from further away, as map makers generalise: everything keeps its place, but there is less of it and
 * what is left is drawn larger. So coming closer adds detail to the city and never swaps it for another.
 */
export function paintCitySketch(
  c: Pen,
  ink: Ink,
  survey: Survey,
  pixels: number,
  isCoarse: boolean,
) {
  const known = sketched[isCoarse ? "coarse" : "fine"];
  if (!survey.cities.length) return;
  paintQuays(c, ink, survey);
  paintCityWalls(c, ink, survey);
  const stamps = survey.cities.flatMap((city) => {
    const sketch = known.get(city) ?? sketchOf(city, survey, isCoarse);
    known.set(city, sketch);
    const { houses, towers, great } = sketch;
    return [
      ...towers.map(({ x, y }) => ({
        y: y + 0.25,
        draw: () => {
          c.translate(x, y + 0.2);
          c.scale(isCoarse ? 2.6 : 2, isCoarse ? 2.6 : 2);
          wallTower(c, ink);
        },
      })),
      ...great.map(({ kind, x, y }) => ({
        y,
        draw: () => {
          c.translate(x, y + 0.5);
          const size = (kind === "gate" ? 1.25 : 1.7) * (isCoarse ? 1.25 : 1);
          c.scale(size, size);
          c.strokeStyle = ink.ink;
          c.lineWidth = 0.1;
          MARKS[kind](c, ink);
        },
      })),
      ...houses.map(({ x, y, width, roof, luck }) => ({
        y,
        draw: () => {
          const variant = Math.floor(luck * SHAPES);
          stampAt(c, `town-${roof}${variant}`, x, y, width, pixels, (pen) =>
            townHouse(pen, ink, ROOFS[roof](ink), variant),
          );
        },
      })),
    ];
  });
  for (const { draw } of stamps.sort((a, b) => a.y - b.y)) {
    c.save();
    c.lineJoin = c.lineCap = "round";
    draw();
    c.restore();
  }
}

/** Planks over the water, past the edge of the land. */
export function paintQuays(c: Pen, ink: Ink, { cities }: Survey) {
  c.save();
  c.lineCap = "butt";
  for (const { quays } of cities) {
    const all = (width: (w: number) => number, color: string, alpha = 1) => {
      c.globalAlpha = alpha;
      c.strokeStyle = color;
      for (const { line, width: w } of quays) {
        c.lineWidth = width(w);
        c.stroke(ringOf(line));
      }
    };
    c.save();
    c.translate(0.14, 0.2);
    all((w) => w, ink.ink, 0.3);
    c.restore();
    c.lineCap = "square";
    all((w) => w * 0.86 + 0.16, ink.ink);
    all((w) => w * 0.86, ink.straw);
    c.lineCap = "butt";
    c.setLineDash([0.07, 0.25]);
    all((w) => w * 0.86, ink.ink, 0.55);
    c.setLineDash([]);
  }
  c.restore();
}
