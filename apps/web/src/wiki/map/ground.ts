/**
 * Why: the lie of the land. Height, woods and colour of every point come from one place, so what stands on the land and
 * the tint under it always agree: mountains are ochre, hollows dark, woods darker than the meadows between them.
 * In a surveyed region heights follow its crests and scarps; elsewhere the generator's mountains and noise.
 * Use in: mapPainter (worker). Keep out: lines, buildings and names.
 */
import type { Palette } from "./mapPainter";
import { SURVEYS, type Survey } from "./survey";
import { type Line, MAP_REGIONS, MAP_SIZE, regionAt } from "./worldMap";
import { GROUND } from "./worldMapShapes";

/** A number from 0 to 1 that is always the same for the same spot. */
export const chance = (x: number, y: number, salt: number) => {
  let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263);
  h = Math.imul(h ^ (h >>> 13) ^ Math.imul(salt, 1274126177), 1103515245);
  return ((h ^ (h >>> 16)) >>> 0) / 2 ** 32;
};

/** Smooth noise around 0, about -0.5 to 0.5, with features one unit wide. */
function noise(x: number, y: number, salt: number) {
  const [i, j] = [Math.floor(x), Math.floor(y)];
  const [u, v] = [x - i, y - j];
  const [s, t] = [u * u * (3 - 2 * u), v * v * (3 - 2 * v)];
  const top = chance(i, j, salt) * (1 - s) + chance(i + 1, j, salt) * s;
  const low = chance(i, j + 1, salt) * (1 - s) + chance(i + 1, j + 1, salt) * s;
  return top * (1 - t) + low * t - 0.5;
}
const between = (from: number, to: number, v: number) => {
  const t = Math.min(1, Math.max(0, (v - from) / (to - from)));
  return t * t * (3 - 2 * t);
};

/** Distance from a point to a line's nearest stretch; `side` is 1 on its right, -1 on its left, less past its ends. */
function reach(line: Line, x: number, y: number, step: 2 | 3) {
  let best = Number.POSITIVE_INFINITY;
  let [side, along, index] = [0, 0, 0];
  for (let i = 0; i + step + 1 < line.length; i += step) {
    const [ax, ay] = [line[i]!, line[i + 1]!];
    const [dx, dy] = [line[i + step]! - ax, line[i + step + 1]! - ay];
    const length = dx * dx + dy * dy || 1e-6;
    const t = Math.min(
      1,
      Math.max(0, ((x - ax) * dx + (y - ay) * dy) / length),
    );
    const [px, py] = [x - ax - t * dx, y - ay - t * dy];
    const d = px * px + py * py;
    if (d >= best) continue;
    best = d;
    [along, index] = [t, i];
    side = (dx * (y - ay) - dy * (x - ax)) / Math.sqrt(length * d || 1e-6);
  }
  return { d: Math.sqrt(best), side, along, index };
}

type Grid = {
  left: number;
  top: number;
  columns: number;
  rows: number;
  cell: number;
  data: Float32Array;
};
function sample(
  { left, top, columns, rows, cell, data }: Grid,
  x: number,
  y: number,
) {
  const u = Math.min(columns - 1.001, Math.max(0, (x - left) / cell - 0.5));
  const v = Math.min(rows - 1.001, Math.max(0, (y - top) / cell - 0.5));
  const [i, j] = [Math.floor(u), Math.floor(v)];
  const at = j * columns + i;
  return (
    (data[at]! * (1 - u + i) + data[at + 1]! * (u - i)) * (1 - v + j) +
    (data[at + columns]! * (1 - u + i) + data[at + columns + 1]! * (u - i)) *
      (v - j)
  );
}

type Measured = {
  line: Line;
  width: number;
  box: [number, number, number, number];
};
/** With a box around all that lies within `by` of the line: only there is its distance worth working out. */
function measured(
  line: Line,
  width: number,
  step: 2 | 3,
  by: number,
): Measured {
  const box: Measured["box"] = [
    Number.POSITIVE_INFINITY,
    Number.POSITIVE_INFINITY,
    Number.NEGATIVE_INFINITY,
    Number.NEGATIVE_INFINITY,
  ];
  for (let i = 0; i < line.length; i += step) {
    box[0] = Math.min(box[0], line[i]! - by);
    box[1] = Math.min(box[1], line[i + 1]! - by);
    box[2] = Math.max(box[2], line[i]! + by);
    box[3] = Math.max(box[3], line[i + 1]! + by);
  }
  return { line, width, box };
}
const isNearby = ({ box }: Measured, x: number, y: number) =>
  x > box[0] && y > box[1] && x < box[2] && y < box[3];

/** How far around its region a survey still has a say. */
const EDGE = 8;
/** What a survey says about each spot, worked out once: mountains, the fall of scarps, room kept free of trees. */
type Lie = {
  survey: Survey;
  mountains: Grid;
  scarps: Grid;
  open: Grid;
  woods: Grid;
};
function lieOf(survey: Survey): Lie {
  const { box } = MAP_REGIONS.find(({ id }) => id === survey.region)!;
  const cell = 0.5;
  const [left, top] = [box.left - EDGE, box.top - EDGE];
  const columns = Math.ceil((box.right - left + EDGE) / cell);
  const rows = Math.ceil((box.bottom - top + EDGE) / cell);
  const grid = (): Grid => ({
    left,
    top,
    columns,
    rows,
    cell,
    data: new Float32Array(columns * rows),
  });
  const [mountains, scarps, open, woods] = [grid(), grid(), grid(), grid()];
  const lines: [Line, number][] = [
    ...survey.roads.map((line): [Line, number] => [line, 1.3]),
    ...survey.trails.map((line): [Line, number] => [line, 0.9]),
    ...survey.banks.map((line): [Line, number] => [line, 0.8]),
    ...survey.rivers.map(({ line, width }): [Line, number] => [
      line,
      width * 0.5 + 0.9,
    ]),
  ];
  // In short pieces: a long road has a box that leaves out next to nothing.
  const near = lines.flatMap(([line, width]) =>
    Array.from({ length: Math.ceil((line.length - 2) / 12) }, (_, i) =>
      measured(line.subarray(i * 12, i * 12 + 14), width, 2, width * 1.5),
    ),
  );
  const crests = survey.crests.map((line) =>
    measured(line, 0, 3, 2 * Math.max(...line.filter((_, i) => i % 3 === 2))),
  );
  const banks = survey.banks.map((line) => measured(line, 0, 2, 17));
  const spots: [number, number, number, number][] = [
    ...survey.marks.map(({ kind, x, y }): [number, number, number, number] =>
      kind === "cross" || kind === "stone" ? [x, y, 1.3, 1.3] : [x, y, 2, 1.9],
    ),
    ...survey.fields.map(({ x, y, w, h }): [number, number, number, number] => [
      x,
      y,
      w * 0.8,
      h * 0.85,
    ]),
    // Names are printed on the land: nothing grows through them.
    ...[...survey.labels.values()].map(
      ({ x, y }): [number, number, number, number] => [x, y, 4.2, 1.7],
    ),
  ];
  for (let row = 0; row < rows; row++)
    for (let column = 0; column < columns; column++) {
      const at = row * columns + column;
      const x = left + (column + 0.5) * cell;
      const y = top + (row + 0.5) * cell;
      let room = 0;
      for (const entry of near) {
        if (!isNearby(entry, x, y)) continue;
        const { line, width } = entry;
        const { d } = reach(line, x, y, 2);
        room = Math.max(room, 1.5 - d / width);
      }
      for (const [sx, sy, rx, ry] of spots)
        room = Math.max(room, 1.5 - Math.hypot((x - sx) / rx, (y - sy) / ry));
      open.data[at] = Math.min(1, room * 2);
      let wood = 0;
      for (const { x: u, y: v, w, h } of survey.woods)
        wood = Math.max(wood, 1 - Math.hypot((x - u) / w, (y - v) / h) * 0.7);
      woods.data[at] = wood;
      let height = 0;
      for (const entry of crests) {
        if (!isNearby(entry, x, y)) continue;
        const crest = entry.line;
        const { d, along, index } = reach(crest, x, y, 3);
        const width =
          crest[index + 2]! * (1 - along) + crest[index + 5]! * along;
        height = Math.max(height, 1 - (d / width) * 0.5);
      }
      mountains.data[at] = Math.max(0, height);
      let fall = 0;
      for (const entry of banks) {
        if (!isNearby(entry, x, y)) continue;
        const bank = entry.line;
        const { d, side } = reach(bank, x, y, 2);
        fall -= side * Math.exp(-d / 3.4);
      }
      scarps.data[at] = Math.max(-1, Math.min(1, fall));
    }
  return { survey, mountains, scarps, open, woods };
}

type Shade = [number, number, number];
/** Any CSS colour as numbers. */
function shadeOf(color: string): Shade {
  const c = new OffscreenCanvas(1, 1).getContext("2d", {
    willReadFrequently: true,
  })!;
  c.fillStyle = color;
  c.fillRect(0, 0, 1, 1);
  const [r, g, b] = c.getImageData(0, 0, 1, 1).data;
  return [r!, g!, b!];
}

const SAMPLES = 128;

export class Ground {
  /** Region number * 3 + 1 for mountains, by squares of GROUND.cell. */
  private readonly cells: Uint16Array;
  private readonly ranges: Grid;
  private readonly lies = new Map<Survey, Lie>();
  private readonly areas = SURVEYS.map((survey) => ({
    survey,
    box: MAP_REGIONS.find(({ id }) => id === survey.region)!.box,
  }));
  /** From afar the generator's mountains do: surveys are worked out only when one comes closer. */
  isSurveyed = false;
  private readonly tint: ImageData;
  private readonly rockTint: ImageData;
  private readonly shades: { deep: Shade; light: Shade };

  constructor(palette: Palette) {
    this.cells = readCells();
    const rows = Math.ceil(MAP_SIZE.height / GROUND.cell);
    this.ranges = {
      left: 0,
      top: 0,
      columns: GROUND.columns,
      rows,
      cell: GROUND.cell,
      data: Float32Array.from(this.cells, (cell) => (cell % 3 === 1 ? 1 : 0)),
    };
    this.tint = wash(palette.land, (terrain) => palette.terrain[terrain]);
    const { rock, snow, ash, sand } = palette;
    this.rockTint = wash(rock, (terrain) =>
      terrain === "snow"
        ? snow
        : terrain === "ash"
          ? ash
          : terrain === "mesa" || terrain === "desert"
            ? palette.clay
            : terrain === "savanna"
              ? sand
              : rock,
    );
    this.shades = {
      deep: shadeOf(palette.pine),
      light: shadeOf(palette.straw),
    };
  }

  regionAt(x: number, y: number) {
    const column = Math.floor(x / GROUND.cell);
    if (column < 0 || column >= GROUND.columns || y < 0 || y >= MAP_SIZE.height)
      return;
    const cell =
      this.cells[Math.floor(y / GROUND.cell) * GROUND.columns + column]!;
    return cell ? MAP_REGIONS[Math.floor(cell / 3) - 1] : undefined;
  }
  private lieAt(x: number, y: number) {
    if (!this.isSurveyed) return;
    const area = this.areas.find(
      ({ box }) =>
        x > box.left - EDGE &&
        x < box.right + EDGE &&
        y > box.top - EDGE &&
        y < box.bottom + EDGE,
    );
    if (!area) return;
    let lie = this.lies.get(area.survey);
    if (!lie) {
      lie = lieOf(area.survey);
      this.lies.set(area.survey, lie);
    }
    return lie;
  }
  /** 1 in a surveyed region, 0 away from it, in between around its border. */
  private known(x: number, y: number, { mountains: m }: Lie) {
    const edge = Math.min(
      x - m.left,
      y - m.top,
      m.left + m.columns * m.cell - x,
      m.top + m.rows * m.cell - y,
    );
    return between(1, 7, edge);
  }

  /** How much of a mountain stands here: from about 0.5 up it is rock. */
  mountain(x: number, y: number) {
    const lie = this.lieAt(x, y);
    const wild = sample(this.ranges, x, y);
    if (!lie) return wild;
    const known = this.known(x, y, lie);
    return wild * (1 - known) + sample(lie.mountains, x, y) * known;
  }
  /** Room for what people made, 0 to 1. */
  open(x: number, y: number) {
    const lie = this.lieAt(x, y);
    return lie ? sample(lie.open, x, y) : 0;
  }
  /** Where woods stand, 0 to 1: in clumps, with meadows between them. */
  woods(x: number, y: number, density: number, size = 1) {
    const clumps =
      noise(x / (15 * size), y / (12 * size), 41) * 1.1 +
      noise(x / (5.3 * size), y / (4.6 * size), 42) * 0.75 +
      noise(x / (1.9 * size), y / (1.9 * size), 43) * 0.3;
    const lie = this.lieAt(x, y);
    const known = lie ? sample(lie.woods, x, y) * 0.55 : 0;
    return (
      between(0.34, 0.6, clumps + 0.1 + known + density * 0.72) *
      (1 - this.open(x, y))
    );
  }

  /** Paints the bare land of a tile. */
  paint(
    c: OffscreenCanvasRenderingContext2D,
    left: number,
    top: number,
    side: number,
    density: (x: number, y: number) => number,
  ) {
    const n = SAMPLES + 2;
    const step = side / SAMPLES;
    const heights = new Float32Array((n + 1) * (n + 1));
    const picture = new ImageData(n, n);
    const { tint, rockTint, shades } = this;
    // Noise finer than a sample would only flicker.
    const fine = step < 0.8 ? 1 : 0;
    const clump = Math.max(1, step * 0.9);
    const colors = new Float32Array((n + 1) * (n + 1) * 2);
    for (let row = 0; row <= n; row++)
      for (let column = 0; column <= n; column++) {
        const x = left + (column - 0.5) * step;
        const y = top + (row - 0.5) * step;
        // Everything is looked up a little aside, so that no edge runs straight or round.
        const wx =
          x +
          noise(x / 7, y / 7, 1) * 5 +
          fine * noise(x / 1.7, y / 1.7, 2) * 1.5;
        const wy =
          y +
          noise(x / 7, y / 7, 3) * 5 +
          fine * noise(x / 1.7, y / 1.7, 4) * 1.5;
        const at = row * (n + 1) + column;
        const mountain = this.mountain((x + wx) / 2, (y + wy) / 2);
        const lie = this.lieAt(x, y);
        // Under a scarp the shift would tear the edge from its hatching: only a little of it here.
        const scarp = lie
          ? sample(lie.scarps, x + (wx - x) * 0.25, y + (wy - y) * 0.25)
          : 0;
        const rolling =
          noise(wx / 26, wy / 21, 5) +
          noise(wx / 9, wy / 8, 6) * 0.45 +
          patch(wx, wy) * 0.5;
        const rock = between(0.2, 0.8, mountain) * (1 - this.open(x, y) * 0.5);
        colors[at * 2] = rolling * 0.62 + scarp * 0.42;
        colors[at * 2 + 1] = rock;
        heights[at] =
          rolling * 1.6 +
          scarp * 1.3 +
          rock * 1.7 +
          fine * noise(wx / 1.3, wy / 1.1, 7) * 0.35;
      }
    for (let row = 0; row < n; row++)
      for (let column = 0; column < n; column++) {
        const at = row * (n + 1) + column;
        const x = left + (column - 0.5) * step;
        const y = top + (row - 0.5) * step;
        const shift = noise(x / 9, y / 9, 8) * 9 + noise(x / 3, y / 3, 9) * 3;
        const tone = colors[at * 2]!;
        const rock = colors[at * 2 + 1]!;
        const wood = this.woods(x, y, density(x, y), clump) * (1 - rock);
        // Light from the north west.
        const slope =
          (heights[at]! - heights[at + 1]!) * 0.6 +
          (heights[at]! - heights[at + n + 1]!) * 0.8;
        const light =
          1 -
          Math.max(-0.14, Math.min(0.14, (slope / step) * 0.34)) -
          wood * 0.1;
        const low = between(0.02, 0.62, -tone) * 0.5 + wood * 0.2;
        const high = between(0, 0.62, tone) * 0.34 * (1 - wood);
        const i = (row * n + column) * 4;
        const sx =
          Math.min(
            tint.width - 1,
            Math.max(0, ((x + shift) * tint.width) / MAP_SIZE.width),
          ) | 0;
        const sy =
          Math.min(
            tint.height - 1,
            Math.max(0, ((y - shift) * tint.width) / MAP_SIZE.width),
          ) | 0;
        const source = (sy * tint.width + sx) * 4;
        for (let k = 0; k < 3; k++) {
          let v = tint.data[source + k]!;
          v += (shades.deep[k]! - v) * low;
          v += (shades.light[k]! - v) * high;
          v += (rockTint.data[source + k]! - v) * rock * 0.8;
          picture.data[i + k] = v * light;
        }
        picture.data[i + 3] = 255;
      }
    const canvas = new OffscreenCanvas(n, n);
    canvas
      .getContext("2d", { willReadFrequently: true })!
      .putImageData(picture, 0, 0);
    c.imageSmoothingQuality = "high";
    c.drawImage(canvas, left - step, top - step, step * n, step * n);
  }
}

/** Patches like a Voronoi diagram with soft seams: each has its own tone, -0.5 to 0.5. */
function patch(x: number, y: number) {
  const size = 9;
  const [u, v] = [x / size, y / size];
  const [i, j] = [Math.floor(u), Math.floor(v)];
  let [sum, weight] = [0, 0];
  for (let dy = -1; dy <= 1; dy++)
    for (let dx = -1; dx <= 1; dx++) {
      const [a, b] = [i + dx, j + dy];
      const d =
        (a + chance(a, b, 51) - u) ** 2 + (b + chance(a, b, 52) - v) ** 2;
      const w = Math.exp(-9 * d);
      weight += w;
      sum += w * chance(a, b, 53);
    }
  return sum / weight - 0.5;
}

/** The colours of the regions run into each other like watercolour: painted tiny, then stretched. */
function wash(
  base: string,
  colorOf: (terrain: (typeof MAP_REGIONS)[number]["terrain"]) => string,
) {
  const sheet = (from: CanvasImageSource | null, width: number) => {
    const canvas = new OffscreenCanvas(
      width,
      (width * MAP_SIZE.height) / MAP_SIZE.width,
    );
    const c = canvas.getContext("2d", { willReadFrequently: true })!;
    c.imageSmoothingQuality = "high";
    if (from) c.drawImage(from, 0, 0, canvas.width, canvas.height);
    return { canvas, c };
  };
  const { canvas, c } = sheet(null, 1000);
  c.scale(1000 / MAP_SIZE.width, 1000 / MAP_SIZE.width);
  c.fillStyle = base;
  c.fillRect(0, 0, MAP_SIZE.width, MAP_SIZE.height);
  c.lineWidth = 40;
  // First a wide edge, so that the sea does not wash into the shore.
  for (const isEdge of [true, false])
    for (const { rings, terrain } of MAP_REGIONS) {
      const path = new Path2D();
      for (const ring of rings) {
        for (let i = 0; i < ring.length; i += 2)
          path[i ? "lineTo" : "moveTo"](ring[i]!, ring[i + 1]!);
        path.closePath();
      }
      c.fillStyle = c.strokeStyle = colorOf(terrain);
      if (isEdge) c.stroke(path);
      else c.fill(path, "evenodd");
    }
  const soft = sheet(sheet(canvas, 220).canvas, 1500);
  return soft.c.getImageData(0, 0, 1500, 1000);
}

/** The generator's squares; around a surveyed region they are told apart again, because its borders moved. */
function readCells() {
  const { cell, columns, data } = GROUND;
  const cells = new Uint16Array(columns * Math.ceil(MAP_SIZE.height / cell));
  let at = 0;
  for (const run of data.split(" ")) {
    const [value, count = "1"] = run.split(".");
    const end = at + Number.parseInt(count, 36);
    cells.fill(Number.parseInt(value!, 36), at, end);
    at = end;
  }
  const numbers = new Map(
    MAP_REGIONS.map((region, i) => [region.id, (i + 1) * 3]),
  );
  for (const { region } of SURVEYS) {
    const { box } = MAP_REGIONS.find(({ id }) => id === region)!;
    for (
      let row = Math.floor(box.top / cell) - 2;
      row < box.bottom / cell + 2;
      row++
    )
      for (
        let column = Math.floor(box.left / cell) - 2;
        column < box.right / cell + 2;
        column++
      ) {
        const index = row * columns + column;
        const found = regionAt({
          x: (column + 0.5) * cell,
          y: (row + 0.5) * cell,
        });
        if (found) cells[index] = numbers.get(found.id)! + (cells[index]! % 3);
      }
  }
  return cells;
}
