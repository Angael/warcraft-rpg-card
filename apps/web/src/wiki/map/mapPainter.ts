/**
 * Why: paints the land of the world map in square tiles, one set for every level of closeness: the closer, the more
 * trees, roads and villages. A painted tile is a picture, so moving the map costs no drawing at all.
 * Use in: mapPainter.worker (away from the page's thread). Keep out: names and signs of places (they keep their size on the screen: MapEngine draws them) and
 * anything that moves.
 */
import { surveyedRoads, trails } from "./duskwood";
import { paintHamlets, paintValley } from "./duskwoodRelief";
import { Illustrations, TERRAIN_ART } from "./illustrations";
import { type DrawingName, type Ink, drawingOf } from "./mapSprites";
import { ridge } from "./relief";
import {
  BORDERS,
  COAST,
  type Line,
  MAP_REGIONS,
  MAP_SIZE,
  readLine,
} from "./worldMap";
import type { Terrain } from "./worldMapData";
import { GROUND, LAKES, RIVERS, ROADS, SHIPS } from "./worldMapShapes";

/** The side of a tile in CSS pixels at its own level. */
export const TILE = 512;
export const LEVELS = 7;
/** Pixels per map unit at a level. */
export const levelScale = (level: number) => 0.25 * 2 ** level;

export type Palette = Ink &
  Record<
    | "sea"
    | "shoal"
    | "shallows"
    | "shore"
    | "land"
    | "water"
    | "border"
    | "road",
    string
  > & {
    terrain: Record<Terrain, string>;
  };

// ---------- Shapes, once ----------
export function pathOf(lines: readonly Line[], isClosed = false): Path2D {
  const path = new Path2D();
  for (const line of lines) {
    path.moveTo(line[0]!, line[1]!);
    for (let i = 2; i < line.length; i += 2)
      path.lineTo(line[i]!, line[i + 1]!);
    if (isClosed) path.closePath();
  }
  return path;
}
type Piece = { path: Path2D; box: [number, number, number, number] };
const pieceOf =
  (isClosed = false) =>
  (line: Line): Piece => {
    const box: Piece["box"] = [
      Number.POSITIVE_INFINITY,
      Number.POSITIVE_INFINITY,
      Number.NEGATIVE_INFINITY,
      Number.NEGATIVE_INFINITY,
    ];
    for (let i = 0; i < line.length; i += 2) {
      box[0] = Math.min(box[0], line[i]!);
      box[1] = Math.min(box[1], line[i + 1]!);
      box[2] = Math.max(box[2], line[i]!);
      box[3] = Math.max(box[3], line[i + 1]!);
    }
    return { path: pathOf([line], isClosed), box };
  };

/** Lines cut short, so that a tile strokes only what runs through it. */
function shorten(lines: readonly Line[], points = 24): Line[] {
  const cuts: Line[] = [];
  for (const line of lines)
    for (let i = 0; i < line.length - 2; i += points * 2)
      cuts.push(line.subarray(i, i + points * 2 + 2));
  return cuts;
}

function readGround() {
  const cells = new Uint16Array(
    GROUND.columns * Math.ceil(MAP_SIZE.height / GROUND.cell),
  );
  let at = 0;
  for (const run of GROUND.data.split(" ")) {
    const [value, count = "1"] = run.split(".");
    const end = at + Number.parseInt(count, 36);
    cells.fill(Number.parseInt(value!, 36), at, end);
    at = end;
  }
  return cells;
}

/** A number from 0 to 1 that is always the same for the same spot. */
const chance = (x: number, y: number, salt: number) => {
  let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263);
  h = Math.imul(h ^ (h >>> 13) ^ Math.imul(salt, 1274126177), 1103515245);
  return ((h ^ (h >>> 16)) >>> 0) / 2 ** 32;
};

/** What stands on each kind of land: how much of it, and what. */
const GROWTH: Record<Terrain, [density: number, ...DrawingName[]]> = {
  forest: [0.72, "tree", "tree", "tree", "pine"],
  pines: [0.62, "pine", "pine", "pine", "tree"],
  jungle: [0.72, "palm", "tree", "palm", "tree"],
  swamp: [0.45, "reeds", "deadTree", "reeds", "tree"],
  plains: [0.22, "tuft", "tuft", "tree", "tuft"],
  fields: [0.32, "field", "field", "tree"],
  savanna: [0.24, "tuft"],
  hills: [0.36, "hill", "pine", "hill"],
  mesa: [0.3, "mesa", "cactus", "mesa"],
  desert: [0.3, "dune", "dune", "cactus", "dune"],
  snow: [0.27, "snowPine"],
  ash: [0.2, "deadTree"],
  blight: [0.45, "deadTree", "deadTree", "pine", "deadTree"],
  autumn: [0.62, "gold", "gold", "tree", "gold"],
  magic: [0.6, "violet", "violet", "tree", "violet"],
};
const PEAKS: Partial<Record<Terrain, DrawingName[]>> = {
  snow: ["snowPeak"],
  ash: ["ashPeak"],
  mesa: ["redPeak"],
  desert: ["redPeak"],
  savanna: ["redPeak"],
};
/** Sizes on the screen, by level. */
const PLANT = [7, 11, 20, 30, 40, 48, 56];
const PEAK = [12, 19, 34, 52, 70, 88, 98];

type Found = { x: number; y: number; cell: number } | null;

export class MapPainter {
  private readonly coast = COAST.map(pieceOf(true));
  private readonly shore = shorten(COAST).map(pieceOf());
  private readonly borders = shorten(BORDERS).map(pieceOf());
  private readonly lakes = LAKES.map(readLine).map(pieceOf(true));
  private readonly rivers = RIVERS.map(readLine).map(pieceOf());
  private readonly roads = surveyedRoads(ROADS.map(readLine)).map(pieceOf());
  private readonly paths = trails.map(pieceOf());
  private readonly ships = SHIPS.map(readLine).map(pieceOf());
  private readonly valley = pathOf(
    MAP_REGIONS.find((r) => r.id === "duskwood")!.rings,
    true,
  );
  private readonly ground = readGround();
  private readonly spots = new Map<string, Found>();
  private readonly wash: OffscreenCanvas;
  private readonly palette: Palette;
  private readonly density: number;

  private readonly art?: Illustrations;
  private readonly grain = paperGrain();
  constructor(palette: Palette, density: number, sheet?: ImageBitmap) {
    if (sheet) this.art = new Illustrations(sheet);
    this.palette = palette;
    this.density = density;
    this.wash = this.paintWash();
  }

  /** The colours of the regions run into each other like watercolour: painted tiny, then stretched. */
  private paintWash() {
    const shrink = (from: CanvasImageSource | null, width: number) => {
      const canvas = new OffscreenCanvas(
        width,
        (width * MAP_SIZE.height) / MAP_SIZE.width,
      );
      const c = canvas.getContext("2d")!;
      c.imageSmoothingQuality = "high";
      if (from) c.drawImage(from, 0, 0, canvas.width, canvas.height);
      return { canvas, c };
    };
    const { canvas, c } = shrink(null, 1000);
    c.scale(1000 / MAP_SIZE.width, 1000 / MAP_SIZE.width);
    c.fillStyle = this.palette.land;
    c.fillRect(0, 0, MAP_SIZE.width, MAP_SIZE.height);
    c.lineWidth = 40;
    // First a wide edge, so that the sea does not wash into the shore.
    for (const isEdge of [true, false])
      for (const { rings, terrain } of MAP_REGIONS) {
        const path = pathOf(rings, true);
        c.fillStyle = c.strokeStyle = this.palette.terrain[terrain];
        if (isEdge) c.stroke(path);
        else c.fill(path, "evenodd");
      }
    return shrink(shrink(canvas, 250).canvas, 1000).canvas;
  }

  paint(level: number, column: number, row: number): OffscreenCanvas {
    const { palette } = this;
    const k = levelScale(level);
    const side = TILE / k;
    const [left, top] = [column * side, row * side];
    const edge = Math.round(TILE * this.density);
    const canvas = new OffscreenCanvas(edge, edge);
    const c = canvas.getContext("2d", { alpha: false })!;
    c.scale(canvas.width / side, canvas.width / side);
    c.translate(-left, -top);
    c.lineJoin = c.lineCap = "round";
    /** A length on the screen in map units. */
    const px = (length: number) => length / k;
    const near = (pieces: readonly Piece[], by: number) =>
      pieces.filter(
        ({ box }) =>
          box[2] > left - by &&
          box[0] < left + side + by &&
          box[3] > top - by &&
          box[1] < top + side + by,
      );
    /** All in one line, or see-through ends would show where they overlap. */
    const stroke = (pieces: readonly Piece[], width: number, color: string) => {
      if (!pieces.length) return;
      const line = new Path2D();
      for (const { path } of pieces) line.addPath(path);
      c.strokeStyle = color;
      c.lineWidth = width;
      c.stroke(line);
    };

    c.fillStyle = palette.sea;
    c.fillRect(left, top, side, side);
    this.paintRose(c, k);
    const shore = near(this.shore, px(44));
    // Shallows, with the lines engravers put around a shore, fainter the further out. Each line is the edge that is
    // left when the next, slightly narrower water covers it.
    stroke(shore, px(80), palette.shoal);
    stroke(shore, px(52), palette.shallows);
    for (const [reach, strength, inside] of [
      [20, 0.16, palette.shallows],
      [13, 0.26, palette.shore],
      [7, 0.4, palette.shore],
    ] as const) {
      c.globalAlpha = strength;
      stroke(shore, px(reach * 2 + 1), palette.ink);
      c.globalAlpha = 1;
      stroke(shore, px(reach * 2 - 1), inside);
    }
    if (level >= 3) {
      c.setLineDash([px(7), px(7)]);
      c.globalAlpha = 0.38;
      stroke(near(this.ships, 1), px(1.3), palette.ink);
      c.globalAlpha = 1;
      c.setLineDash([]);
    }

    const coast = near(this.coast, 0);
    if (coast.length) {
      const land = new Path2D();
      for (const { path } of coast) land.addPath(path);
      c.save();
      c.clip(land);
      c.imageSmoothingQuality = "high";
      c.drawImage(this.wash, 0, 0, MAP_SIZE.width, MAP_SIZE.height);
      c.globalAlpha = 0.1;
      for (const width of [22, 13, 6]) stroke(shore, px(width), palette.ink);
      c.globalAlpha = 1;
      this.paintGrowth(c, level, left, top, side);
      const local =
        level >= 2 &&
        left < 2585 &&
        left + side > 2480 &&
        top < 1400 &&
        top + side > 1340;
      if (local) {
        c.save();
        c.clip(this.valley, "evenodd");
        c.globalAlpha = 0.46;
        c.fillStyle = palette.leaf;
        c.fillRect(left, top, side, side);
        paintValley(c, palette, k);
        c.restore();
      }
      this.paintInland(c, level, near, stroke, px);
      if (local && level >= 4) paintHamlets(c, palette);
      c.restore();
      stroke(shore, px(level < 2 ? 1.5 : 2), palette.ink);
    }
    c.save();
    c.globalCompositeOperation = "overlay";
    c.globalAlpha = 0.43;
    c.drawImage(this.grain, left, top, side, side);
    c.restore();
    return canvas;
  }

  private paintInland(
    c: OffscreenCanvasRenderingContext2D,
    level: number,
    near: (pieces: readonly Piece[], by: number) => Piece[],
    stroke: (pieces: readonly Piece[], width: number, color: string) => void,
    px: (length: number) => number,
  ) {
    const { palette } = this;
    const rivers = near(this.rivers, 4);
    if (level > 0) {
      stroke(rivers, px([0, 1.6, 2.6, 4, 6, 9, 15][level]!), palette.ink);
      stroke(
        rivers,
        px([0, 0.9, 1.5, 2.6, 4.4, 7, 12]![level]!),
        palette.water,
      );
    }
    for (const { path } of near(this.lakes, 4)) {
      c.fillStyle = palette.water;
      c.fill(path);
      c.strokeStyle = palette.ink;
      c.lineWidth = px(1.2);
      c.stroke(path);
    }
    const borders = near(this.borders, 4);
    c.globalAlpha = 0.24;
    stroke(borders, px([3, 5, 7, 9, 11, 13, 15][level]!), palette.border);
    c.globalAlpha = 0.95;
    c.setLineDash(level < 2 ? [px(2.5), px(3)] : [px(7), px(4), px(1), px(4)]);
    stroke(borders, px([1, 1.4, 2, 2.5, 3, 3.4, 3.8][level]!), palette.border);
    c.setLineDash([]);
    c.globalAlpha = 1;
    if (level < 3) return;
    const roads = near(this.roads, 4);
    const width = [0, 0, 3.2, 4.4, 5.2, 6.8, 9][level]!;
    if (level >= 4) {
      const paths = near(this.paths, 2);
      c.globalAlpha = 0.57;
      stroke(paths, px(width * 0.68), palette.ink);
      c.globalAlpha = 0.86;
      stroke(paths, px(width * 0.45), palette.road);
    }
    c.globalAlpha = 0.19;
    stroke(roads, px(width * 1.85), palette.ink);
    c.globalAlpha = 0.75;
    stroke(roads, px(width), palette.ink);
    c.globalAlpha = 0.9;
    stroke(roads, px(width - 1.75), palette.road);
    c.globalAlpha = 1;
  }

  // ---------- What grows ----------
  private cellAt(x: number, y: number) {
    const column = Math.floor(x / GROUND.cell);
    if (column < 0 || column >= GROUND.columns || y < 0) return 0;
    return this.ground[Math.floor(y / GROUND.cell) * GROUND.columns + column]!;
  }

  /**
   * The one spot of a square of the grid where something may stand. The squares of the next level are quarters of these
   * and keep their spots: what one sees from afar stays there as more appears around it.
   */
  private spotIn(
    isPeak: boolean,
    level: number,
    column: number,
    row: number,
  ): Found {
    const key = `${isPeak ? "p" : ""}${level},${column},${row}`;
    const known = this.spots.get(key);
    if (known !== undefined) return known;
    const size = (isPeak ? 39 : 28) / levelScale(level);
    let found: Found = null;
    if (level > 0) {
      const from = this.spotIn(isPeak, level - 1, column >> 1, row >> 1);
      if (
        from &&
        Math.floor(from.x / size) === column &&
        Math.floor(from.y / size) === row
      )
        found = from;
    }
    // Ranges are narrow: seen from afar, a square needs a few tries to hit one.
    for (let i = 0; !found && i < (isPeak ? 7 : 1); i++) {
      const x = (column + chance(column, row, i * 2 + level * 31 + 1)) * size;
      const y = (row + chance(column, row, i * 2 + level * 31 + 2)) * size;
      const cell = this.cellAt(x, y);
      if (cell && cell % 3 === (isPeak ? 1 : 0)) found = { x, y, cell };
    }
    if (this.spots.size > 400_000) this.spots.clear();
    this.spots.set(key, found);
    return found;
  }

  private paintGrowth(
    c: OffscreenCanvasRenderingContext2D,
    level: number,
    left: number,
    top: number,
    side: number,
  ) {
    const k = levelScale(level);
    const stamps: { x: number; y: number; size: number; name: DrawingName }[] =
      [];
    for (const isPeak of [false, true]) {
      const cell = (isPeak ? 39 : 28) / k;
      const reach = (PEAK[level]! * 1.6) / k;
      const [fromColumn, toColumn, fromRow, toRow] = [
        left - reach,
        left + side + reach,
        top - reach,
        top + side + reach,
      ].map((v) => Math.floor(v / cell)) as [number, number, number, number];
      for (let row = fromRow; row <= toRow; row++)
        for (let column = fromColumn; column <= toColumn; column++) {
          if (row < 0 || column < 0) continue;
          const spot = this.spotIn(isPeak, level, column, row);
          if (!spot) continue;
          const { x, y } = spot;
          const { terrain, id } = MAP_REGIONS[Math.floor(spot.cell / 3) - 1]!;
          if (id === "duskwood" && level >= 2) continue;
          const [luck, pick, grow] = [7, 8, 9].map((salt) =>
            chance(x * 16, y * 16, salt),
          ) as [number, number, number];
          const size = (isPeak ? PEAK : PLANT)[level]! * (0.66 + grow * 0.61);
          const [density, ...plants] = GROWTH[terrain];
          if (!isPeak && luck > density) continue;
          const names = isPeak
            ? (PEAKS[terrain] ?? (["peak", "peakLeft"] as const))
            : plants;
          const name = names[Math.floor(pick * names.length)]!;
          const isLow = name === "field" || name === "hill" || name === "mesa";
          stamps.push({ x, y, size: isLow ? size * 1.35 : size, name });
        }
    }
    stamps.sort((a, b) => a.y - b.y);
    for (const { x, y, size, name } of stamps) {
      // A few sizes of each picture are enough.
      const drawn = Math.round((size * this.density) / 2) * 2;
      if (
        name === "peak" ||
        name === "peakLeft" ||
        name === "redPeak" ||
        name === "snowPeak" ||
        name === "ashPeak"
      ) {
        c.globalAlpha = 1;
        ridge(
          c,
          this.palette,
          x,
          y,
          size / k,
          chance(x * 16, y * 16, 22),
          name === "snowPeak",
        );
        continue;
      }
      const cell = TERRAIN_ART[name];
      const art =
        cell !== undefined && this.art
          ? this.art.stamp(cell, drawn)
          : undefined;
      const width = art ? size : size * 1.2;
      const flip = art && chance(x * 16, y * 16, 11) < 0.5;
      if (flip) c.scale(-1, 1);
      c.globalAlpha = 1;
      c.drawImage(
        art ?? drawingOf(name, drawn, this.palette),
        (flip ? -x : x) - width / 2 / k,
        y - (size * 0.87) / k,
        width / k,
        width / k,
      );
      if (flip) c.scale(-1, 1);
    }
    c.globalAlpha = 1;
  }

  // ---------- The open sea ----------
  private paintRose(c: OffscreenCanvasRenderingContext2D, k: number) {
    const { ink, paper } = this.palette;
    c.save();
    c.strokeStyle = c.fillStyle = ink;
    // The Maelstrom: arms of a closing spiral, heavier towards the eye.
    c.translate(MAELSTROM.x, MAELSTROM.y);
    c.globalAlpha = 0.5;
    for (let arm = 0; arm < 9; arm++) {
      c.beginPath();
      for (let t = 0; t <= 1; t += 0.04) {
        const r = 5 + (58 - (arm % 3) * 9) * t ** 1.25;
        const angle = (arm * 2 * Math.PI) / 9 + 4.1 * (1 - t) ** 1.15;
        c.lineTo(Math.cos(angle) * r, Math.sin(angle) * r * 0.9);
      }
      c.lineWidth = Math.max(1 / k, 0.9);
      c.stroke();
    }
    c.translate(ROSE.x - MAELSTROM.x, ROSE.y - MAELSTROM.y);
    const compassScale = Math.max(1, Math.min(1.65, 0.75 / k));
    c.scale(compassScale, compassScale);
    c.lineWidth = Math.max(0.8 / k, 0.6);
    c.globalAlpha = 0.1;
    for (let wind = 0; wind < 32; wind++) {
      const angle = ((wind + 0.5) * Math.PI) / 16;
      c.beginPath();
      c.moveTo(Math.cos(angle) * 84, Math.sin(angle) * 84);
      c.lineTo(Math.cos(angle) * 4000, Math.sin(angle) * 4000);
      c.stroke();
    }
    c.globalAlpha = 0.6;
    for (const r of [34, 50, 54]) {
      c.beginPath();
      c.arc(0, 0, r, 0, 7);
      c.stroke();
    }
    for (let i = 0; i < 64; i++) {
      const a = (i * Math.PI) / 32;
      const r = i % 4 === 0 ? 43 : 47;
      c.beginPath();
      c.moveTo(r * Math.cos(a), r * Math.sin(a));
      c.lineTo(50 * Math.cos(a), 50 * Math.sin(a));
      c.stroke();
    }
    for (const [turn, count, length, half] of [
      [Math.PI / 8, 8, 34, 4],
      [Math.PI / 4, 4, 50, 7],
      [0, 4, 76, 9],
    ] as const)
      for (let i = 0; i < count; i++) {
        const angle = turn + (i * 2 * Math.PI) / count;
        for (const sideways of [-1, 1]) {
          c.beginPath();
          for (const [along, across] of [
            [0, 0],
            [half * 1.5, half * sideways],
            [length, 0],
          ] as const)
            c.lineTo(
              Math.cos(angle) * along - Math.sin(angle) * across,
              Math.sin(angle) * along + Math.cos(angle) * across,
            );
          c.closePath();
          c.fillStyle = sideways < 0 ? ink : paper;
          c.fill();
          c.stroke();
        }
      }
    c.restore();
  }
}

/** Open water the decorations lie on; the whirlpool is also a place on the map. */
const MAELSTROM = { x: 1380, y: 1060 };
const ROSE = { x: 980, y: 1330 };

/** A repeatable paper texture in tile space, from broad washes down to fibres.
 * The samples wrap at the edges so neighbouring tiles share the same shade. */
function paperGrain() {
  const tile = new OffscreenCanvas(TILE, TILE);
  const c = tile.getContext("2d")!;
  const pixels = c.createImageData(TILE, TILE);
  const layers = [8, 32, 128, 512].map((n) => {
    const samples = Float32Array.from(
      { length: n * n },
      (_, i) => chance(i, n, 17) - 0.5,
    );
    return (x: number, y: number) => {
      const u = (x * n) / TILE;
      const v = (y * n) / TILE;
      const i = Math.floor(u);
      const j = Math.floor(v);
      const row = (r: number) =>
        samples[r * n + i]! * (1 - u + i) +
        samples[r * n + ((i + 1) % n)]! * (u - i);
      return row(j) * (1 - v + j) + row((j + 1) % n) * (v - j);
    };
  });
  for (let i = 0; i < TILE * TILE; i++) {
    let grey = 128;
    for (const sample of layers)
      grey += sample(i % TILE, Math.floor(i / TILE)) * 54;
    pixels.data[i * 4] = pixels.data[i * 4 + 1] = pixels.data[i * 4 + 2] = grey;
    pixels.data[i * 4 + 3] = 255;
  }
  c.putImageData(pixels, 0, 0);
  return tile;
}
