/**
 * Why: a surveyed city on the land: paved quarters packed with houses, white walls with towers, quays over the water.
 * The painted picture of the city stands in the middle of it (MapEngine).
 * Use in: surveyPainter. Keep out: where houses stand (cities).
 */
import { type CityHouse, housesOf } from "./cities";
import { stampAt } from "./glyphs";
import type { Ink } from "./mapSprites";
import type { City, Roof, Survey } from "./survey";
import { type Line, MAP_PLACES } from "./worldMap";

type Pen = OffscreenCanvasRenderingContext2D;

const ringOf = (line: Line) => {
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

export function paintPaving(c: Pen, ink: Ink, { cities, rivers }: Survey) {
  c.save();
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
  for (const { place, quarters } of cities) {
    const at = MAP_PLACES.find(({ id }) => id === place)!;
    forecourt(c, ink, at.x, at.y + STANDING_FOOT);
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

/** From further off: only where the quarters and the walls lie, for the painted city to stand on. */
export function paintFootprint(c: Pen, ink: Ink, survey: Survey) {
  c.save();
  c.lineJoin = c.lineCap = "round";
  for (const city of survey.cities) {
    const { quarters, walls } = city;
    const ground = new Path2D();
    for (const { ring } of quarters) ground.addPath(ringOf(ring));
    const lines = new Path2D();
    for (const line of walls) lines.addPath(ringOf(line));
    for (const [path, width, color, alpha] of [
      [ground, 1.1, ink.ink, 0.3],
      [ground, 0.8, ink.straw, 0.9],
      [lines, 0.75, ink.ink, 0.75],
      [lines, 0.4, ink.paper, 1],
    ] as const) {
      c.globalAlpha = alpha;
      c.strokeStyle = c.fillStyle = color;
      c.lineWidth = width;
      if (path === ground) c.fill(path);
      c.stroke(path);
      if (color !== ink.straw) continue;
      // Of a house there is but the roof to see from here.
      c.globalAlpha = 1;
      c.lineWidth = 0.14;
      c.strokeStyle = ink.ink;
      for (const { x, y, width, roof } of houses(city, survey)) {
        c.beginPath();
        c.rect(x - width / 2, y - width * 0.6, width, width * 0.6);
        c.fillStyle = ROOFS[roof](ink);
        c.fill();
        c.stroke();
      }
    }
  }
  c.restore();
}

/** How far under the middle of the painted city its foot lies. */
const STANDING_FOOT = 5.5;
/** Rock and paving for the painted city to stand on, with its shadow. */
function forecourt(c: Pen, ink: Ink, x: number, y: number) {
  c.save();
  c.translate(x, y);
  const ground = new Path2D(
    "M-7-1.6Q-7.9-.2-6.9.6Q-6.2 1.5-4.6 1.4Q-3 2.2-1.2 1.9H1.5Q3.4 2.3 4.7 1.5Q6.6 1.5 7 .5Q7.9-.4 6.9-1.7Q4-4.6 0-4.6T-7-1.6Z",
  );
  c.globalAlpha = 1;
  c.fillStyle = ink.straw;
  c.fill(ground);
  c.strokeStyle = ink.ink;
  c.lineWidth = 0.13;
  c.stroke(ground);
  c.globalAlpha = 0.6;
  c.lineWidth = 0.07;
  c.beginPath();
  // Steps of stone under the edge, as at a scarp.
  for (let i = 0; i < 34; i++) {
    const a = 0.12 + (i / 33) * (Math.PI - 0.24);
    const [ux, uy] = [Math.cos(a) * 7.1, 0.25 + Math.sin(a) * 1.75];
    c.moveTo(ux, uy);
    c.lineTo(ux * 1.03, uy + 0.42 + (i % 3) * 0.14);
  }
  c.stroke();
  const shadow = c.createRadialGradient(0, 0, 1, 0, 0, 7);
  shadow.addColorStop(0, ink.ink);
  shadow.addColorStop(0.6, ink.ink);
  shadow.addColorStop(1, "transparent");
  c.scale(1, 0.24);
  c.globalAlpha = 0.42;
  c.fillStyle = shadow;
  c.fillRect(-7.5, -8, 15, 16);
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
  raise(0, 0, 0.62, ink.ink);
  c.restore();
  c.globalAlpha = 1;
  raise(0, 0.64, 0.46, ink.ink);
  raise(0, 0.4, 0.3, ink.straw);
  raise(0.48, 0.64, 0.3, ink.paper);
  c.setLineDash([0.16, 0.22]);
  c.lineCap = "butt";
  raise(0.64, 0.64, 0.12, ink.ink);
  c.setLineDash([]);
  c.lineCap = "round";
}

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
          wallTower(c, ink);
          c.restore();
        },
      })),
    ),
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
