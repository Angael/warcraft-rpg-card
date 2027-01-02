/**
 * Why: paints the land of the world map in square tiles, one set for every level of closeness: the closer, the more
 * trees, roads and villages. A painted tile is a picture, so moving the map costs no drawing at all.
 * Use in: mapPainter.worker (away from the page's thread). Keep out: names and signs of places (they keep their size on the screen: MapEngine draws them) and
 * anything that moves.
 */
import { type Rock, type Tree, putPlot, putRock, putTree } from "./glyphs";
import { Ground, chance } from "./ground";
import { clearOfWays, plotAt, plotCell } from "./growth";
import { type DrawingName, type Ink, drawingOf } from "./mapSprites";
import {
  SURVEYS,
  type Survey,
  keptLakes,
  keptRivers,
  surveyedRoads,
} from "./survey";
import {
  paintAfloat,
  paintBridges,
  paintCitySketch,
  paintDunes,
  paintFlats,
  paintGrounds,
  paintMasonry,
  paintScarps,
  paintSettlements,
} from "./surveyPainter";
import { BORDERS, COAST, type Line, MAP_SIZE, readLine } from "./worldMap";
import type { Terrain } from "./worldMapData";
import { LAKES, RIVERS, ROADS, SHIPS } from "./worldMapShapes";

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
/** Water of a city shows only with its plan. */
type WaterPiece = Piece & { isCity: boolean };
type Pen = OffscreenCanvasRenderingContext2D;
type Near = (pieces: readonly Piece[], by: number) => Piece[];
type Stroke = (pieces: readonly Piece[], width: number, color: string) => void;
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

/** What stands on each kind of land: how much of it, and what. */
const GROWTH: Record<
  Terrain,
  [density: number, ...(Tree | DrawingName | "field")[]]
> = {
  forest: [0.62, "oak", "oak", "oak", "pine"],
  pines: [0.68, "pine", "pine", "oak", "pine", "dead"],
  jungle: [0.72, "palm", "oak", "palm", "oak"],
  swamp: [0.42, "reeds", "dead", "reeds", "oak"],
  plains: [0.2, "oak", "tuft", "oak"],
  fields: [0.24, "oak", "field", "oak"],
  savanna: [0.2, "tuft", "oak", "tuft"],
  hills: [0.34, "pine", "hill", "pine"],
  mesa: [0.24, "mesa", "cactus", "cactus"],
  desert: [0.2, "dune", "cactus", "dune"],
  snow: [0.34, "snowPine"],
  ash: [0.16, "dead"],
  blight: [0.42, "dead", "dead", "pine", "dead"],
  autumn: [0.62, "gold", "gold", "oak", "gold"],
  magic: [0.6, "violet", "violet", "oak", "violet"],
  meadows: [0.5, "linden", "oak", "linden", "linden", "pine", "linden"],
};
const TREES = new Set<string>([
  "oak",
  "pine",
  "dead",
  "palm",
  "gold",
  "violet",
  "linden",
  "snowPine",
] satisfies Tree[]);
const ROCKS: Partial<Record<Terrain, Rock>> = {
  snow: "snow",
  ash: "ash",
  mesa: "red",
  desert: "red",
  savanna: "red",
};
/** From afar sizes are in screen pixels, by level; near, things have a size of their own in map units. */
const PLANT = [4, 5, 7, 10, 13, 16, 20];
const PEAK = [10, 14, 19, 27, 36, 50, 70];
const NEAR_PLANT = 1.75;
const NEAR_PEAK = 6.4;
/** How wide a field of the generated lands is, and the square each has to itself. */

export class MapPainter {
  private readonly coast = COAST.map(pieceOf(true));
  private readonly shore = shorten(COAST).map(pieceOf());
  private readonly borders = shorten(BORDERS).map(pieceOf());
  private readonly lakes: WaterPiece[] = [
    ...keptLakes(LAKES.map(readLine)).map((line) => ({
      ...pieceOf(true)(line),
      isCity: false,
    })),
    ...SURVEYS.flatMap(({ lakes }) => lakes).map(({ rings, isCity }) => ({
      box: pieceOf()(rings[0]!).box,
      path: pathOf(rings, true),
      isCity,
    })),
  ];
  private readonly rivers = keptRivers(RIVERS.map(readLine)).map(pieceOf());
  private readonly broadRivers: (WaterPiece & { width: number })[] =
    SURVEYS.flatMap(({ rivers }) => rivers).map(({ line, ...river }) => ({
      ...river,
      ...pieceOf()(line),
    }));
  private readonly roads = surveyedRoads(ROADS.map(readLine)).map(pieceOf());
  private readonly streets = SURVEYS.flatMap(({ cities }) =>
    cities.flatMap(({ streets }) => streets),
  ).map(pieceOf());
  private readonly paths = new Map(
    SURVEYS.map((survey) => {
      const streets = new Set(survey.cities.flatMap((city) => city.streets));
      const own = survey.trails.filter((line) => !streets.has(line));
      return [survey, own.map(pieceOf())];
    }),
  );
  private readonly ships = SHIPS.map(readLine).map(pieceOf());
  private readonly ground: Ground;
  private readonly palette: Palette;
  private readonly density: number;
  private readonly grain = paperGrain();
  private readonly ways: Uint8Array;
  /** What each survey draws, and where. */
  private readonly surveys = SURVEYS.map((survey) => ({
    survey,
    box: boxAround(survey),
  }));

  constructor(palette: Palette, density: number) {
    this.palette = palette;
    this.density = density;
    this.ground = new Ground(palette);
    this.ways = this.markWays();
  }

  /** 1 for roads, 2 for water and shores, a unit to a pixel. */
  private markWays() {
    const c = new OffscreenCanvas(MAP_SIZE.width, MAP_SIZE.height).getContext(
      "2d",
      { willReadFrequently: true },
    )!;
    c.lineJoin = c.lineCap = "round";
    c.lineWidth = 2.4;
    c.strokeStyle = "red";
    for (const { path } of this.roads) c.stroke(path);
    c.strokeStyle = c.fillStyle = "blue";
    for (const { path } of this.rivers) c.stroke(path);
    for (const { path, width } of this.broadRivers) {
      c.lineWidth = width + 1;
      c.stroke(path);
    }
    c.lineWidth = 1.6;
    for (const { path } of this.coast) c.stroke(path);
    for (const { path } of this.lakes) {
      c.fill(path, "evenodd");
      c.stroke(path);
    }
    const { data } = c.getImageData(0, 0, c.canvas.width, c.canvas.height);
    const ways = new Uint8Array(data.length / 4);
    for (let i = 0; i < ways.length; i++)
      if (data[i * 4 + 3]! > 110)
        ways[i] = data[i * 4 + 2]! > data[i * 4]! ? 2 : 1;
    return ways;
  }
  /** Whether a road or water runs here, so that nothing grows on it. */
  private isWay(x: number, y: number) {
    return this.ways[(y | 0) * MAP_SIZE.width + (x | 0)]! > 0;
  }

  private isWater(x: number, y: number) {
    return this.ways[(y | 0) * MAP_SIZE.width + (x | 0)] === 2;
  }

  /** `isNear` brings out what belongs to one region: paths, houses, single trees, `opened` only in these; `hasPlan` the insides of cities, `isSketch` in few, large strokes. */
  paint(
    level: number,
    column: number,
    row: number,
    isNear: boolean,
    hasPlan = false,
    isSketch = false,
    opened: readonly string[] = [],
  ): OffscreenCanvas {
    const shownIn = ({ region }: Survey) => ({
      land: isNear || opened.includes(region),
      city: hasPlan && !isSketch,
    });
    const { palette } = this;
    this.ground.isSurveyed = level >= 3;
    const k = levelScale(level);
    const side = TILE / k;
    const [left, top] = [column * side, row * side];
    const edge = Math.round(TILE * this.density);
    const canvas = new OffscreenCanvas(edge, edge);
    // Worker canvases otherwise share the compositor GPU queue. Keep rasterisation
    // and its source stamps CPU-backed and transfer only the finished tile.
    const c = canvas.getContext("2d", {
      alpha: false,
      willReadFrequently: true,
    })!;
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
    // Current lines share world coordinates, including where they cross a tile edge.
    c.save();
    c.scale(1 / k, 1 / k);
    c.strokeStyle = palette.paper;
    c.globalAlpha = 0.16;
    c.lineWidth = 1.25;
    for (
      let row = Math.floor((top * k) / 52) - 1;
      row <= Math.floor((top * k) / 52) + 1 + TILE / 52;
      row++
    ) {
      for (
        let col = Math.floor((left * k) / 156) - 1;
        col <= Math.floor((left * k) / 156) + 1 + TILE / 156;
        col++
      ) {
        const x = col * 156 + chance(col, row, 3) * 88;
        const y = row * 52 + chance(col, row, 4) * 32;
        const bend = chance(col, row, 5) * 24 - 12;
        c.beginPath();
        c.moveTo(x, y);
        c.bezierCurveTo(x + 32, y - bend, x + 56, y + bend, x + 98, y);
        c.moveTo(x + 18, y + 5);
        c.quadraticCurveTo(x + 28, y + 3 - bend / 2, x + 48, y + 5);
        c.stroke();
      }
    }
    c.restore();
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
      this.ground.paint(c, left, top, side, this.densityAt);
      c.globalAlpha = 0.1;
      for (const width of [22, 13, 6]) stroke(shore, px(width), palette.ink);
      c.globalAlpha = 1;
      this.paintBorders(c, level, near, stroke, px);
      const view = [left, top, left + side, top + side] as const;
      const here =
        level >= 3
          ? this.surveys
              .filter(
                ({ box }) =>
                  box[0] < view[2] &&
                  box[1] < view[3] &&
                  box[2] > view[0] &&
                  box[3] > view[1],
              )
              .map(({ survey }) => survey)
          : [];
      const close = here.filter((survey) => shownIn(survey).land);
      if (hasPlan)
        for (const survey of here)
          paintGrounds(c, palette, survey, view, isSketch);
      for (const survey of here) paintFlats(c, palette, survey);
      this.paintWater(c, level, hasPlan, near, stroke, px);
      for (const survey of close) {
        paintDunes(c, palette, survey);
        paintScarps(c, palette, survey);
        paintMasonry(c, palette, survey);
      }
      this.paintRoads(c, level, isNear, hasPlan, close, near, stroke, px);
      for (const survey of here)
        paintBridges(c, palette, survey, shownIn(survey));
      c.restore();
      stroke(shore, px(level < 2 ? 1.5 : 2), palette.ink);
      // Past the edge of the land too: trees and peaks on a shore stand higher than it, quays lead out.
      for (const survey of here)
        paintAfloat(c, palette, survey, shownIn(survey));
      for (const survey of here)
        paintSettlements(
          c,
          palette,
          survey,
          view,
          k * this.density,
          shownIn(survey),
        );
      if (isSketch)
        for (const survey of here)
          paintCitySketch(c, palette, survey, k * this.density, level < 4);
      const isOpen = (id: string) => opened.includes(id);
      this.paintGrowth(c, level, left, top, side, isNear, (id) => !isOpen(id));
      if (opened.length)
        this.paintGrowth(c, level, left, top, side, true, isOpen);
    }
    c.save();
    c.globalCompositeOperation = "overlay";
    c.globalAlpha = 0.06;
    c.drawImage(this.grain, left, top, side, side);
    c.restore();
    return canvas;
  }

  private paintBorders(
    c: Pen,
    level: number,
    near: Near,
    stroke: Stroke,
    px: (length: number) => number,
  ) {
    const { border } = this.palette;
    const borders = near(this.borders, 4);
    c.globalAlpha = 0.24;
    stroke(borders, px([3, 5, 7, 9, 11, 13, 15][level]!), border);
    c.globalAlpha = 0.95;
    c.setLineDash(level < 2 ? [px(2.5), px(3)] : [px(7), px(4), px(1), px(4)]);
    stroke(borders, px([1, 1.4, 2, 2.5, 3, 3.4, 3.8][level]!), border);
    c.setLineDash([]);
    c.globalAlpha = 1;
  }

  private paintWater(
    c: Pen,
    level: number,
    hasPlan: boolean,
    near: Near,
    stroke: Stroke,
    px: (length: number) => number,
  ) {
    const { palette } = this;
    const edge = px(Math.min(3, 0.8 + level * 0.4));
    if (level > 0) {
      const rivers = near(this.rivers, 4);
      const width = px([0, 0.9, 1.5, 2.6, 4.4, 7, 12][level]!);
      stroke(rivers, width + edge, palette.ink);
      stroke(rivers, width, palette.water);
      const broad = (
        near(this.broadRivers, 4) as typeof this.broadRivers
      ).filter(({ isCity }) => hasPlan || !isCity);
      const wide = (river: { width: number }) =>
        Math.max(width, river.width * Math.min(1, 0.4 + level * 0.12));
      for (const river of broad)
        stroke([river], wide(river) + edge * 1.3, palette.ink);
      for (const river of broad) stroke([river], wide(river), palette.water);
      // The current, lighter in the middle.
      c.globalAlpha = 0.09;
      for (const share of [0.8, 0.62, 0.44, 0.26])
        for (const river of broad)
          stroke([river], wide(river) * share, palette.paper);
      c.globalAlpha = 1;
    }
    for (const { path, isCity } of near(this.lakes, 4) as WaterPiece[]) {
      if (isCity && !hasPlan) continue;
      c.fillStyle = palette.water;
      c.fill(path, "evenodd");
      c.strokeStyle = palette.ink;
      c.lineWidth = edge * 0.7;
      c.stroke(path);
    }
  }

  private paintRoads(
    c: Pen,
    level: number,
    isNear: boolean,
    hasPlan: boolean,
    close: readonly Survey[],
    near: Near,
    stroke: Stroke,
    px: (length: number) => number,
  ) {
    if (level < 3) return;
    const { palette } = this;
    const draw = (pieces: readonly Piece[], width: number, edge: number) => {
      c.globalAlpha = 0.16;
      stroke(pieces, width + edge * 4, palette.ink);
      c.globalAlpha = 0.8;
      stroke(pieces, width + edge * 2, palette.ink);
      c.globalAlpha = 1;
      stroke(pieces, width, palette.road);
    };
    const paths = close.flatMap((survey) => this.paths.get(survey)!);
    draw(near(paths, 2), 0.3, 0.08);
    if (hasPlan) draw(near(this.streets, 2), 0.3, 0.08);
    draw(
      near(this.roads, 4),
      isNear ? 0.56 : px([0, 0, 0, 1.8, 2.6, 3.4, 5][level]!),
      isNear ? 0.11 : px(0.9),
    );
  }

  // ---------- What grows ----------
  private readonly densityAt = (x: number, y: number) => {
    const region = this.ground.regionAt(x, y);
    return region ? GROWTH[region.terrain][0] : 0.2;
  };

  /**
   * Mountains where the ground is high, trees where it is wooded, on a jittered grid. Near, the grid is the same at
   * every level, so each tree keeps its place as one comes closer.
   */
  private paintGrowth(
    c: Pen,
    level: number,
    left: number,
    top: number,
    side: number,
    isNear: boolean,
    /** Of two looks, one for the regions that are open already, one for the rest. */
    isMine: (region: string) => boolean,
  ) {
    const { ground, palette } = this;
    const k = levelScale(level);
    const pixels = k * this.density;
    const grid = isNear ? 1 : level + 2;
    const stamps: { y: number; draw: () => void }[] = [];
    const scatter = (
      width: number,
      height: number,
      reach: number,
      salt: number,
      place: (x: number, y: number, luck: (salt: number) => number) => void,
    ) => {
      const lastRow = Math.floor((top + side + reach) / height);
      const lastColumn = Math.floor((left + side + reach) / width);
      for (let row = Math.floor((top - reach) / height); row <= lastRow; row++)
        for (
          let column = Math.floor((left - reach) / width);
          column <= lastColumn;
          column++
        ) {
          const luck = (n: number) => chance(column, row, salt + n * 7 + grid);
          place((column + luck(1)) * width, (row + luck(2)) * height, luck);
        }
    };

    if (level > 0) {
      const peak = isNear ? NEAR_PEAK : PEAK[level]! / k;
      scatter(peak * 0.44, peak * 0.31, peak * 1.3, 100, (x, y, luck) => {
        const height = ground.mountain(x, y);
        if (height < 0.52 || this.isWay(x, y)) return;
        const region = ground.regionAt(x, y);
        if (!region || !isMine(region.id)) return;
        // Roads go between mountains, not under them.
        const foot = peak * 0.3;
        if ([-foot, 0, foot].some((by) => ground.open(x + by, y) > 0.3)) return;
        // The lines at their foot run out wider still, and not over water.
        if (
          isNear &&
          [-2.2, -1.2, 1.2, 2.2].some((by) => this.isWater(x + by * foot, y))
        )
          return;
        const size =
          peak * (0.52 + Math.min(1, height) * 0.42 + luck(3) * 0.34);
        const kind = ROCKS[region.terrain] ?? "rock";
        const shape = luck(4);
        stamps.push({
          y,
          draw: () => putRock(c, palette, kind, x, y, size, pixels, shape),
        });
      });
    }

    if (level > 1) {
      const plant = isNear ? NEAR_PLANT : PLANT[level]! / k;
      const gap = plant * (isNear ? 0.82 : 0.9);
      const clump = isNear ? 1 : Math.max(1, 1.1 / k);
      scatter(gap, gap * 0.8, plant * 3, 200, (x, y, luck) => {
        const region = ground.regionAt(x, y);
        if (!region || !isMine(region.id)) return;
        const [density, ...kinds] = GROWTH[region.terrain];
        if (
          luck(3) >
          ground.woods(x, y, density, clump) * 0.9 + (isNear ? 0.07 : 0)
        )
          return;
        if (
          ground.mountain(x, y) > 0.32 ||
          ground.open(x, y) > 0.35 ||
          this.isWay(x, y) ||
          (isNear && this.isOnPlot(x, y))
        )
          return;
        const kind =
          luck(8) < ground.oasis(x, y) * 1.4
            ? "palm"
            : kinds[Math.floor(luck(4) * kinds.length)]!;
        const size = plant * (0.72 + luck(5) * 0.5);
        if (TREES.has(kind)) {
          if (!clearOfWays(this.ways, MAP_SIZE.width, x, y, size)) return;
          const shape = luck(6);
          stamps.push({
            y,
            draw: () =>
              putTree(c, palette, kind as Tree, x, y, size, pixels, shape),
          });
          return;
        }
        // Fields are laid out on their own, or they would lie on each other.
        if (kind === "field") return;
        // Dunes and the like are wider than a tree and stand apart.
        const isWide = kind === "hill" || kind === "mesa" || kind === "dune";
        if (isWide && luck(7) > (kind === "dune" ? 0.16 : 0.3)) return;
        const width = size * (isWide ? 2.1 : 1);
        // On a narrow shore its ends would lie in the water.
        if (
          isWide &&
          [-0.8, 0.8].some((side) => this.isWater(x + side * width, y))
        )
          return;
        const picture = drawingOf(
          kind as DrawingName,
          Math.max(6, Math.round((width * pixels) / 4) * 4),
          palette,
        );
        // Dunes lie with the wind but for a few, and no two are as long.
        const turn = kind === "dune" && luck(9) < 0.35 ? -1 : 1;
        const long = kind === "dune" ? 0.8 + luck(10) * 0.9 : 1;
        stamps.push({
          y,
          draw: () => {
            c.save();
            c.translate(x, y);
            c.scale(turn * long, 1);
            c.drawImage(picture, -width / 2, -width * 0.87, width, width);
            c.restore();
          },
        });
      });
    }
    if (isNear) {
      for (
        let row = Math.floor(top / plotCell);
        row <= Math.floor((top + side) / plotCell);
        row++
      )
        for (
          let col = Math.floor(left / plotCell);
          col <= Math.floor((left + side) / plotCell);
          col++
        ) {
          const plot = this.plotIn(col, row);
          if (!plot || !isMine(ground.regionAt(plot.x, plot.y)!.id)) continue;
          const { x, y, width, shape } = plot;
          stamps.push({
            y,
            draw: () =>
              putPlot(c, palette, x, y + width * 0.3, width, pixels, shape),
          });
        }
    }
    stamps.sort((a, b) => a.y - b.y);
    for (const { draw } of stamps) draw();
  }

  /** The field of one square, if there is one: it never reaches past the square. */
  private readonly plotIn = (column: number, row: number) => {
    const { ground } = this;
    const plot = plotAt(column, row);
    const { x, y, width, roll } = plot;
    if (
      ground.regionAt(x, y)?.terrain !== "fields" ||
      roll > ground.woods(x, y, GROWTH.fields[0], 1) * 3 ||
      ground.mountain(x, y) > 0.32 ||
      ground.open(x, y) > 0.35 ||
      !clearOfWays(this.ways, MAP_SIZE.width, x, y + width * 0.3, width)
    )
      return;
    return plot;
  };
  private isOnPlot(x: number, y: number) {
    const plot = this.plotIn(
      Math.floor(x / plotCell),
      Math.floor(y / plotCell),
    );
    return Boolean(
      plot &&
        Math.abs(plot.x - x) < plot.width * 0.62 &&
        plot.y - y < plot.width * 0.5 &&
        y - plot.y < plot.width * 0.75,
    );
  }

  // ---------- The open sea ----------
  private paintRose(c: Pen, k: number) {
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

/** Everything a survey draws, with room for its tallest sign. */
function boxAround(survey: Survey): Piece["box"] {
  const box: Piece["box"] = [1e9, 1e9, -1e9, -1e9];
  const add = (x: number, y: number) => {
    box[0] = Math.min(box[0], x - 8);
    box[1] = Math.min(box[1], y - 8);
    box[2] = Math.max(box[2], x + 8);
    box[3] = Math.max(box[3], y + 15);
  };
  const { banks, trails, roads, fences, cities, marks, fields } = survey;
  for (const line of [
    ...banks,
    ...survey.flats,
    ...survey.dunes,
    ...survey.terraces,
    ...survey.ruins,
    ...survey.piers.map(({ line }) => line),
    ...trails,
    ...roads,
    ...fences,
    ...cities.flatMap(({ walls, quays, ground }) => [
      ground,
      ...walls,
      ...quays.map(({ line }) => line),
    ]),
  ])
    for (let i = 0; i < line.length; i += 2) add(line[i]!, line[i + 1]!);
  for (const { x, y } of [...marks, ...fields]) add(x, y);
  return box;
}

/** Open water the decorations lie on; the whirlpool is also a place on the map. */
const MAELSTROM = { x: 1380, y: 1060 };
const ROSE = { x: 980, y: 1330 };

/** A repeatable paper texture in tile space, from broad washes down to fibres.
 * The samples wrap at the edges so neighbouring tiles share the same shade. */
function paperGrain() {
  const tile = new OffscreenCanvas(TILE, TILE);
  const c = tile.getContext("2d", { willReadFrequently: true })!;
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
