/**
 * Why: runs the world map on one canvas, outside React: gestures move the camera, a frame puts painted tiles
 * (mapPainter, in its own thread) in place and writes names and signs over them. React hears only what is picked, so moving
 * the map renders nothing. When nothing moves, no frame runs.
 * Use in: WorldMap. Keep out: what is picked (the page's address), the card and the buttons (React).
 */
import sheetUrl from "@/assets/world-atlas.webp";
import {
  CLOSEST,
  type Size,
  type View,
  flight,
  keepInside,
  project,
  unproject,
  viewOf,
  wholeScale,
} from "./camera";
import { Illustrations, LANDMARKS, illustrationFor } from "./illustrations";
import { LEVELS, type Palette, TILE, levelScale, pathOf } from "./mapPainter";
import type { PaintOrder, PaintedTile } from "./mapPainter.worker";
import { forgetStamps, signOf } from "./mapSprites";
import { overview } from "./overview";
import {
  MAP_PLACES,
  MAP_REGIONS,
  MAP_SIZE,
  type MapPlace,
  type Point,
  type Spot,
  regionAt,
  spotBox,
} from "./worldMap";
import { CONTINENTS, type PlaceKind, WATERS } from "./worldMapData";

type Tile = { picture: ImageBitmap; born: number; used: number };
type Rect = { left: number; top: number; right: number; bottom: number };
type Move =
  | { kind: "fly"; path: ReturnType<typeof flight>; from: number; ms: number }
  /** Towards a closeness, with the map under `at` (from the middle of the frame) staying there. */
  | { kind: "zoom"; k: number; at: Point }
  | { kind: "glide"; vx: number; vy: number };
type NameStyle =
  | "continent"
  | "farContinent"
  | "region"
  | "ocean"
  | "bay"
  | "capital"
  | "town"
  | "small";

const FADE_MS = 170;
const TILE_FADE_MS = 200;
const TAP_TRAVEL = 6;
/** From how close a place shows up (pixels per unit), how big its sign is and how its name is written. */
const PLACE_LOOK: Record<
  PlaceKind,
  { from: number; size: number; style: NameStyle }
> = {
  portal: { from: 2.5, size: 23, style: "town" },
  cemetery: { from: 5, size: 19, style: "small" },
  grove: { from: 5, size: 16, style: "small" },
  farm: { from: 5, size: 17, style: "small" },
  capital: { from: 0, size: 32, style: "capital" },
  wonder: { from: 0.7, size: 24, style: "town" },
  town: { from: 0.95, size: 27, style: "town" },
  port: { from: 1.15, size: 23, style: "town" },
  fort: { from: 1.35, size: 25, style: "small" },
  temple: { from: 1.35, size: 25, style: "small" },
  ruin: { from: 1.5, size: 23, style: "small" },
  cave: { from: 1.6, size: 22, style: "small" },
  village: { from: 1.8, size: 26, style: "small" },
};
/** Well-known places come first: they show up earlier and their names win. */
const PLACES_BY_RANK = MAP_PLACES.map((place) => {
  const look = PLACE_LOOK[place.kind];
  const local =
    place.region?.id === "duskwood" &&
    (place.kind === "ruin" || place.kind === "cave");
  return {
    place,
    ...look,
    size: local ? 16 : look.size,
    from: local ? 5.5 : place.text ? look.from * 0.75 : look.from,
  };
}).sort((a, b) => a.from - b.from);

type TileSpot = { level: number; column: number; row: number };
const keyOf = ({ level, column, row }: TileSpot) => `${level}/${column}/${row}`;
/** Always at hand, to stand in for what is not painted yet. */
const WHOLE_WORLD: TileSpot[] = [0, 1, 2].flatMap((column) =>
  [0, 1].map((row) => ({ level: 1, column, row })),
);

/** The tiles a view looks at, from the middle out. */
function tilesIn(view: View, frame: Size): TileSpot[] {
  const closeness = Math.log2(view.k / levelScale(0)) - 0.35;
  const limit = view.k <= wholeScale(frame, MAP_SIZE) * 1.4 ? 2 : LEVELS - 1;
  const level = Math.max(0, Math.min(limit, Math.ceil(closeness)));
  const side = TILE / levelScale(level);
  const [halfWidth, halfHeight] = [
    frame.width / 2 / view.k,
    frame.height / 2 / view.k,
  ];
  const spots: TileSpot[] = [];
  const last = Math.floor((view.y + halfHeight) / side);
  for (let row = Math.floor((view.y - halfHeight) / side); row <= last; row++)
    for (
      let column = Math.floor((view.x - halfWidth) / side);
      column <= Math.floor((view.x + halfWidth) / side);
      column++
    )
      spots.push({ level, column, row });
  const far = ({ column, row }: TileSpot) =>
    Math.hypot((column + 0.5) * side - view.x, (row + 0.5) * side - view.y);
  return spots.sort((a, b) => far(a) - far(b));
}

/** Optional live layer over the cached terrain, below labels. The pen already
 * uses world coordinates. Divide by scale for strokes of constant CSS width.
 * Data, permissions and persistence belong to the caller. */
export type MapOverlay = (pen: CanvasRenderingContext2D, scale: number) => void;

export class MapEngine {
  private overlay?: MapOverlay;
  setOverlay(overlay?: MapOverlay) {
    this.overlay = overlay;
    this.wake();
  }

  onPick?: (spot: Spot | undefined) => void;

  private readonly canvas: HTMLCanvasElement;
  private readonly c: CanvasRenderingContext2D;
  private readonly density = Math.min(2, window.devicePixelRatio || 1);
  private readonly isCalm = matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  private readonly palette: Palette;
  private readonly names: {
    font: Record<NameStyle, string>;
    color: Record<NameStyle, string>;
    halo: Record<NameStyle, string>;
    accent: string;
    fade: string;
  };
  private readonly painters: Worker[] = [];
  /** What each painter is at work on. */
  private readonly ordered = new Map<Worker, string>();
  private readonly shapes = new Map<string, Path2D>();
  private readonly tiles = new Map<string, Tile>();
  private readonly written = new Map<string, HTMLCanvasElement>();
  private readonly shown = new Map<string, number>();
  private readonly sides = new Map<string, number>();
  private readonly stop = new AbortController();
  private readonly resizing: ResizeObserver;

  private frame: Size = { width: 0, height: 0 };
  private view: View = { x: MAP_SIZE.width / 2, y: MAP_SIZE.height / 2, k: 0 };
  private move?: Move;
  private frameId = 0;
  private lastTime = 0;
  private isChanging = false;
  private isComplete = false;
  /** Names wait for the first picture, or they would float over an empty sea. */
  private hasLand = false;
  /** Tiles worth painting, the most needed first. */
  private wanted: TileSpot[] = [];
  /** Since the last frame, for fading. */
  private elapsed = 0;
  private drawnAt = 0;

  private pointers = new Map<number, Point>();
  private pressed?: { at: Point; spot?: Spot; hasMoved: boolean };
  private speed = { x: 0, y: 0, time: 0 };
  private cursor?: Point;
  private pointed?: Spot;
  private picked?: Spot;

  private waiting?: { spot: Spot; isJump: boolean };

  private art?: Illustrations;
  private readonly drawOverview: ReturnType<typeof overview>;
  constructor(canvas: HTMLCanvasElement, inset: HTMLCanvasElement) {
    this.canvas = canvas;
    const c = canvas.getContext("2d", { alpha: false });
    if (!c) throw new Error("no 2d canvas");
    this.c = c;
    const color = colorReader(canvas);
    const style = getComputedStyle(canvas);
    const display = style.getPropertyValue("--font-display");

    this.palette = {
      ink: color("ink"),
      paper: color("paper"),
      sea: color("sea"),
      shoal: color("shoal"),
      shallows: color("shallows"),
      shore: color("shore"),
      land: color("land"),
      water: color("water"),
      border: color("border"),
      road: color("road"),
      leaf: color("leaf"),
      pine: color("pine"),
      palm: color("palm"),
      straw: color("straw"),
      sand: color("sand"),
      rock: color("rock"),
      snow: color("snow"),
      ash: color("ash"),
      ember: color("ember"),
      autumn: color("autumn"),
      magic: color("magic"),
      roof: color("roof"),
      terrain: {
        forest: color("on-forest"),
        pines: color("on-pines"),
        jungle: color("on-jungle"),
        swamp: color("on-swamp"),
        plains: color("on-plains"),
        fields: color("on-fields"),
        savanna: color("on-savanna"),
        hills: color("on-hills"),
        mesa: color("on-mesa"),
        desert: color("on-desert"),
        snow: color("on-snow"),
        ash: color("on-ash"),
        blight: color("on-blight"),
        autumn: color("on-autumn"),
        magic: color("on-magic"),
      },
    };
    const [text, sea, onSea] = ["name", "name-sea", "halo-sea"].map(color) as [
      string,
      string,
      string,
    ];
    const paper = color("halo");
    this.names = {
      font: {
        continent: `800 30px ${display}`,
        farContinent: `800 15px ${display}`,
        region: `italic 700 20px ${display}`,
        ocean: `italic 500 25px ${display}`,
        bay: `italic 500 18px ${display}`,
        capital: `800 20px ${display}`,
        town: `700 16px ${display}`,
        small: `600 16px ${display}`,
      },
      color: {
        continent: text,
        farContinent: text,
        region: color("name-region"),
        ocean: sea,
        bay: sea,
        capital: text,
        town: text,
        small: text,
      },
      halo: {
        continent: paper,
        farContinent: paper,
        region: paper,
        ocean: onSea,
        bay: onSea,
        capital: paper,
        town: paper,
        small: paper,
      },
      accent: color("accent"),
      fade: color("fade"),
    };
    this.drawOverview = overview(inset, this.palette);
    forgetStamps();
    // Decode once. The existing ink symbols also work offline if the sheet fails.
    const start = (sheet?: ImageBitmap) => {
      if (this.stop.signal.aborted) {
        sheet?.close();
        return;
      }
      if (sheet) this.art = new Illustrations(sheet);
      const hands = (navigator.hardwareConcurrency || 2) > 4 ? 2 : 1;
      for (let i = 0; i < hands; i++) this.painters.push(this.hire(sheet));
      this.order();
    };
    fetch(sheetUrl, { signal: this.stop.signal })
      .then((response) => response.blob())
      .then((blob) => createImageBitmap(blob))
      .then(start, () => start());
    this.listen();
    this.resizing = new ResizeObserver(() => this.resize());
    this.resizing.observe(canvas);
    // Names written before the typeface arrived are written again.
    document.fonts
      ?.load(this.names.font.capital)
      .then(() => {
        this.written.clear();
        this.wake();
      })
      .catch(() => {});
  }

  destroy() {
    this.canvas.replaceChildren();
    cancelAnimationFrame(this.frameId);
    this.stop.abort();
    this.art?.close();
    this.resizing.disconnect();
    for (const painter of this.painters) painter.terminate();
    for (const { picture } of this.tiles.values()) picture.close();
    this.tiles.clear();
  }

  private hire(sheet?: ImageBitmap): Worker {
    const painter = new Worker(
      new URL("./mapPainter.worker.ts", import.meta.url),
      { type: "module" },
    );
    const { palette, density } = this;
    painter.postMessage({ palette, density, sheet } satisfies PaintOrder);
    painter.onmessage = ({ data }: MessageEvent<PaintedTile>) => {
      const now = performance.now();
      const key = keyOf(data);
      this.ordered.delete(painter);
      this.tiles.get(key)?.picture.close();
      const born = this.isCalm ? Number.NEGATIVE_INFINITY : now;
      this.tiles.set(key, { picture: data.picture, born, used: now });
      this.order();
      this.wake();
    };
    return painter;
  }
  /** Gives every idle painter the next tile that is missing. */
  private order() {
    for (const painter of this.painters) {
      if (this.ordered.has(painter)) continue;
      const busy = new Set(this.ordered.values());
      const next = this.wanted.find((spot) => {
        const key = keyOf(spot);
        return !this.tiles.has(key) && !busy.has(key);
      });
      if (!next) return;
      this.ordered.set(painter, keyOf(next));
      painter.postMessage(next satisfies PaintOrder);
    }
  }

  // ---------- What the page asks for ----------
  pick(spot: Spot | undefined) {
    this.picked = spot;
    this.wake();
  }
  /** Travels to a spot, or opens on it at once. */
  show(spot: Spot, isJump = false) {
    if (!this.frame.width) {
      this.waiting = { spot, isJump };
      return;
    }
    const to = viewOf(spotBox(spot), this.frame, MAP_SIZE);
    this.travel(to, isJump);
  }
  locate(u: number, v: number) {
    if (this.picked) this.onPick?.(undefined);
    this.travel({
      x: u * MAP_SIZE.width,
      y: v * MAP_SIZE.height,
      k: this.view.k,
    });
  }
  showWhole() {
    if (this.picked) this.onPick?.(undefined);
    this.travel({ ...this.view, k: 0 });
  }
  zoomBy(factor: number, at: Point = { x: 0, y: 0 }) {
    if (this.picked) this.onPick?.(undefined);
    const from = this.move?.kind === "zoom" ? this.move.k : this.view.k;
    const least = wholeScale(this.frame, MAP_SIZE);
    const k = Math.min(CLOSEST, Math.max(least, from * factor));
    if (this.isCalm) {
      this.zoomTo(k, at);
      this.move = undefined;
    } else this.move = { kind: "zoom", k, at };
    this.wake();
  }
  /** Keys of a map: arrows, plus, minus, zero. True when it was one. */
  onKey(key: string): boolean {
    const step = {
      ArrowLeft: [-1, 0],
      ArrowRight: [1, 0],
      ArrowUp: [0, -1],
      ArrowDown: [0, 1],
    }[key];
    if (step) {
      if (this.picked) this.onPick?.(undefined);
      const { x, y, k } = this.view;
      const reach = 180 / k;
      this.travel({ x: x + step[0]! * reach, y: y + step[1]! * reach, k });
    } else if (key === "+" || key === "=") this.zoomBy(1.6);
    else if (key === "-") this.zoomBy(1 / 1.6);
    else if (key === "0") this.showWhole();
    else return false;
    return true;
  }

  // ---------- Camera ----------
  private travel(to: View, isJump = false) {
    const target = keepInside(to, this.frame, MAP_SIZE);
    if (isJump || this.isCalm) {
      this.view = target;
      this.move = undefined;
    } else {
      const path = flight(this.view, target, this.frame);
      this.move = {
        kind: "fly",
        path,
        from: performance.now(),
        ms: Math.min(1900, 260 + path.length * 420),
      };
    }
    this.point(undefined);
    this.wake();
  }
  private set(view: View) {
    this.view = keepInside(view, this.frame, MAP_SIZE);
  }
  private zoomTo(k: number, at: Point) {
    const { x, y, k: from } = this.view;
    this.set({
      k,
      x: x + at.x / from - at.x / k,
      y: y + at.y / from - at.y / k,
    });
  }
  private resize() {
    const { clientWidth: width, clientHeight: height } = this.canvas;
    if (!width || !height) return;
    const wasWhole =
      !this.frame.width ||
      this.view.k <= wholeScale(this.frame, MAP_SIZE) * 1.001;
    this.frame = { width, height };
    this.canvas.width = Math.round(width * this.density);
    this.canvas.height = Math.round(height * this.density);
    this.set(wasWhole ? { ...this.view, k: 0 } : this.view);
    if (this.waiting) {
      const { spot, isJump } = this.waiting;
      this.waiting = undefined;
      this.show(spot, isJump);
    }
    // The canvas was just emptied: fill it before it is seen.
    cancelAnimationFrame(this.frameId);
    this.draw(performance.now());
  }
  private step(now: number, ms: number) {
    const { move } = this;
    if (!move) return;
    if (move.kind === "fly") {
      const t = Math.min(1, (now - move.from) / move.ms);
      const eased = t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2;
      this.view = move.path.at(eased);
      if (t >= 1) this.move = undefined;
    } else if (move.kind === "zoom") {
      const left = Math.log(move.k / this.view.k);
      const isThere = Math.abs(left) < 0.002;
      const share = isThere ? 1 : 1 - Math.exp(-ms / 75);
      this.zoomTo(this.view.k * Math.exp(left * share), move.at);
      if (isThere) this.move = undefined;
    } else {
      const before = this.view;
      this.set({
        ...before,
        x: before.x + (move.vx * ms) / before.k,
        y: before.y + (move.vy * ms) / before.k,
      });
      const slower = Math.exp(-ms / 260);
      move.vx *= slower;
      move.vy *= slower;
      const isStuck = before.x === this.view.x && before.y === this.view.y;
      if (isStuck || Math.hypot(move.vx, move.vy) < 0.02) this.move = undefined;
    }
  }

  // ---------- Gestures ----------
  private listen() {
    const { canvas } = this;
    const on = <K extends keyof HTMLElementEventMap>(
      type: K,
      handle: (event: HTMLElementEventMap[K]) => void,
    ) =>
      canvas.addEventListener(type, handle, {
        signal: this.stop.signal,
        passive: false,
      });
    const pointOf = (event: MouseEvent): Point => {
      const box = canvas.getBoundingClientRect();
      return {
        x: event.clientX - box.left - box.width / 2,
        y: event.clientY - box.top - box.height / 2,
      };
    };
    on("wheel", (event) => {
      event.preventDefault();
      const lines = event.deltaMode === 1 ? 24 : 1;
      // A pinch on a touchpad comes as a wheel with Ctrl and small steps.
      const strength = event.ctrlKey ? 0.011 : 0.0021;
      const turn = Math.max(-240, Math.min(240, event.deltaY * lines));
      this.zoomBy(Math.exp(-turn * strength), pointOf(event));
    });
    on("pointerdown", (event) => {
      if (event.button !== 0) return;
      const at = pointOf(event);
      canvas.setPointerCapture(event.pointerId);
      this.pointers.set(event.pointerId, at);
      this.move = undefined;
      this.speed = { x: 0, y: 0, time: event.timeStamp };
      const isFirst = this.pointers.size === 1;
      this.pressed = {
        at,
        spot: isFirst ? this.spotAt(at) : undefined,
        hasMoved: !isFirst,
      };
    });
    on("pointermove", (event) => {
      const at = pointOf(event);
      const before = this.pointers.get(event.pointerId);
      if (!before) {
        if (event.pointerType !== "touch") {
          this.cursor = at;
          this.wake();
        }
        return;
      }
      this.cursor = undefined;
      const { pressed } = this;
      if (!pressed) return;
      const travelled = Math.hypot(at.x - pressed.at.x, at.y - pressed.at.y);
      if (!pressed.hasMoved && travelled < TAP_TRAVEL) return;
      if (this.picked) this.onPick?.(undefined);
      pressed.hasMoved = true;
      canvas.dataset.dragging = "";
      const other = [...this.pointers].find(([id]) => id !== event.pointerId);
      this.pointers.set(event.pointerId, at);
      const { x, y, k } = this.view;
      if (other) {
        const spread = (p: Point) =>
          Math.max(20, Math.hypot(p.x - other[1].x, p.y - other[1].y));
        const middle = (p: Point) => ({
          x: (p.x + other[1].x) / 2,
          y: (p.y + other[1].y) / 2,
        });
        const [from, to] = [middle(before), middle(at)];
        this.zoomTo((k * spread(at)) / spread(before), from);
        const { view } = this;
        this.set({
          ...view,
          x: view.x - (to.x - from.x) / view.k,
          y: view.y - (to.y - from.y) / view.k,
        });
      } else {
        this.set({
          k,
          x: x - (at.x - before.x) / k,
          y: y - (at.y - before.y) / k,
        });
        const ms = Math.max(1, event.timeStamp - this.speed.time);
        const share = Math.min(1, ms / 50);
        const mix = (old: number, now: number) => old + (now - old) * share;
        this.speed = {
          x: mix(this.speed.x, (before.x - at.x) / ms),
          y: mix(this.speed.y, (before.y - at.y) / ms),
          time: event.timeStamp,
        };
      }
      this.wake();
    });
    const release = (event: PointerEvent) => {
      if (!this.pointers.delete(event.pointerId) || this.pointers.size) return;
      const { pressed, speed } = this;
      this.pressed = undefined;
      delete canvas.dataset.dragging;
      if (event.type === "pointercancel" || !pressed) return;
      if (event.pointerType !== "touch") this.cursor = pointOf(event);
      if (!pressed.hasMoved) {
        const region = pressed.spot === this.picked ? undefined : pressed.spot;
        this.onPick?.(region);
        if (region) this.show(region);
      } else if (
        !this.isCalm &&
        event.timeStamp - speed.time < 60 &&
        Math.hypot(speed.x, speed.y) > 0.15
      )
        this.move = { kind: "glide", vx: speed.x, vy: speed.y };
      this.wake();
    };
    on("pointerup", release);
    on("pointercancel", release);
    on("pointerleave", () => {
      this.cursor = undefined;
      this.point(undefined);
      this.wake();
    });
    on("dblclick", (event) => this.zoomBy(2, pointOf(event)));
  }

  private spotAt(at: Point) {
    return regionAt(
      unproject(
        this.view,
        this.frame,
        at.x + this.frame.width / 2,
        at.y + this.frame.height / 2,
      ),
    );
  }
  private point(spot: Spot | undefined) {
    if (spot === this.pointed) return;
    this.pointed = spot;
    if (spot) this.canvas.dataset.pointing = "";
    else delete this.canvas.dataset.pointing;
  }

  // ---------- A frame ----------
  private wake() {
    if (this.stop.signal.aborted || this.frameId || !this.frame.width) return;
    this.lastTime = performance.now();
    this.frameId = requestAnimationFrame(this.run);
  }
  private readonly run = (now: number) => {
    this.step(now, Math.min(50, Math.max(1, now - this.lastTime)));
    this.lastTime = now;
    this.draw(now);
  };
  private draw(now: number) {
    this.frameId = 0;
    this.isChanging = false;
    this.elapsed = Math.min(50, now - this.drawnAt);
    this.drawnAt = now;
    const { c, density } = this;
    c.setTransform(density, 0, 0, density, 0, 0);
    this.drawLand(now);
    if (!this.pressed?.hasMoved && this.move?.kind !== "fly")
      this.point(this.cursor && this.spotAt(this.cursor));
    this.hasLand ||= this.isComplete;
    if (this.hasLand) {
      if (this.overlay) {
        this.beginWorldLayer();
        this.overlay(c, this.view.k);
        c.restore();
      }
      this.drawLit();
      this.drawNames();
      this.drawOverview(this.view, this.frame);
    }
    if (this.move || this.isChanging)
      this.frameId = requestAnimationFrame(this.run);
    // For tests: where the map came to rest.
    const { x, y, k } = this.view;
    if (this.frameId || !this.isComplete) delete this.canvas.dataset.view;
    else
      this.canvas.dataset.view = [x, y, k].map((v) => v.toFixed(3)).join(" ");
  }
  private toScreen(x: number, y: number): Point {
    return project(this.view, this.frame, x, y);
  }

  private drawLand(now: number) {
    const { c, view, frame, palette } = this;
    c.fillStyle = palette.sea;
    c.fillRect(0, 0, frame.width, frame.height);
    const seen = tilesIn(view, frame);
    // On the way somewhere, the destination is painted first: it is what one is about to look at.
    const ahead =
      this.move?.kind === "fly" ? tilesIn(this.move.path.at(1), frame) : [];
    this.wanted = [...ahead, ...seen, ...WHOLE_WORLD];
    this.order();
    for (const spot of seen) {
      const tile = this.tiles.get(keyOf(spot));
      const alpha = tile ? Math.min(1, (now - tile.born) / TILE_FADE_MS) : 0;
      if (alpha < 1) this.drawStandIn(spot);
      if (!tile) continue;
      if (alpha < 1) this.isChanging = true;
      tile.used = now;
      c.globalAlpha = Math.max(0, alpha);
      this.putTile(tile.picture, spot);
      c.globalAlpha = 1;
    }
    this.isComplete = seen.every((spot) => this.tiles.has(keyOf(spot)));
    this.forgetTiles(seen.length);
  }
  /** Whole pixels, so that no line shows between neighbours. */
  private cornersOf({ level, column, row }: TileSpot): Rect {
    const side = TILE / levelScale(level);
    const a = this.toScreen(column * side, row * side);
    const b = this.toScreen((column + 1) * side, (row + 1) * side);
    const snap = (v: number) => Math.round(v * this.density) / this.density;
    return {
      left: snap(a.x),
      top: snap(a.y),
      right: snap(b.x),
      bottom: snap(b.y),
    };
  }
  private putTile(
    picture: ImageBitmap,
    spot: TileSpot,
    part?: { x: number; y: number; size: number },
  ) {
    const { left, top, right, bottom } = this.cornersOf(spot);
    const { width } = picture;
    const { x, y, size } = part ?? { x: 0, y: 0, size: 1 };
    this.c.drawImage(
      picture,
      x * width,
      y * width,
      size * width,
      size * width,
      left,
      top,
      right - left,
      bottom - top,
    );
  }
  /** Until a tile is painted: the same land from further away, and over it from closer, as far as there is any. */
  private drawStandIn(spot: TileSpot) {
    const { level, column, row } = spot;
    for (let up = 1; up <= level; up++) {
      const size = 2 ** -up;
      const [parentColumn, parentRow] = [column >> up, row >> up];
      const tile = this.tiles.get(`${level - up}/${parentColumn}/${parentRow}`);
      if (!tile) continue;
      this.putTile(tile.picture, spot, {
        x: column * size - parentColumn,
        y: row * size - parentRow,
        size,
      });
      break;
    }
    for (const [dx, dy] of [
      [0, 0],
      [1, 0],
      [0, 1],
      [1, 1],
    ] as const) {
      const [x, y] = [column * 2 + dx, row * 2 + dy];
      const tile = this.tiles.get(`${level + 1}/${x}/${y}`);
      if (tile)
        this.putTile(tile.picture, { level: level + 1, column: x, row: y });
    }
  }
  private forgetTiles(inView: number) {
    const most = Math.max(40, inView * 4);
    if (this.tiles.size <= most) return;
    const old = [...this.tiles]
      .filter(([key]) => !key.startsWith("1/"))
      .sort(([, a], [, b]) => a.used - b.used);
    for (const [key] of old.slice(0, this.tiles.size - most)) {
      this.tiles.get(key)!.picture.close();
      this.tiles.delete(key);
    }
  }

  /** How visible something is now, on its way to being shown or hidden. */
  private fade(id: string, isShown: boolean): number {
    const now = this.shown.get(id) ?? 0;
    const to = isShown ? 1 : 0;
    if (now === to) return now;
    const step = this.isCalm ? 1 : Math.max(1, this.elapsed) / FADE_MS;
    const next = to > now ? Math.min(1, now + step) : Math.max(0, now - step);
    if (next) this.shown.set(id, next);
    else this.shown.delete(id);
    if (next !== to) this.isChanging = true;
    return next;
  }
  private beginWorldLayer() {
    const { c, view, frame } = this;
    c.save();
    c.translate(frame.width / 2, frame.height / 2);
    c.scale(view.k, view.k);
    c.translate(-view.x, -view.y);
  }
  private drawLit() {
    const { c, view } = this;
    const lit = [
      [this.picked, "picked"],
      [this.picked?.type === "region" ? undefined : this.pointed, "pointed"],
    ] as const;
    const regions = new Set(
      [...this.shown.keys()]
        .filter((id) => id.startsWith("lit:"))
        .map((id) => id.slice(4)),
    );
    for (const [spot] of lit) if (spot?.type === "region") regions.add(spot.id);
    for (const id of regions) {
      const isPicked = this.picked?.id === id;
      const alpha = this.fade(
        `lit:${id}`,
        isPicked || (this.picked?.type !== "region" && this.pointed?.id === id),
      );
      if (!alpha) continue;
      let path = this.shapes.get(id);
      if (!path) {
        path = pathOf(
          MAP_REGIONS.find((region) => region.id === id)!.rings,
          true,
        );
        this.shapes.set(id, path);
      }
      this.beginWorldLayer();
      c.lineJoin = "round";
      if (isPicked) {
        const mask = new Path2D(path);
        const w = this.frame.width / view.k;
        const h = this.frame.height / view.k;
        mask.rect(view.x - w / 2, view.y - h / 2, w, h);
        c.globalAlpha = alpha * 0.62;
        c.fillStyle = this.names.color.town;
        c.fill(mask, "evenodd");
      }
      c.globalAlpha = alpha;
      c.strokeStyle = this.palette.ink;
      c.lineWidth = (isPicked ? 5 : 3) / view.k;
      c.stroke(path);
      c.strokeStyle = this.names.accent;
      c.lineWidth = (isPicked ? 3 : 1.5) / view.k;
      c.stroke(path);
      c.restore();
    }
  }

  // ---------- Names ----------
  private writtenName(text: string, style: NameStyle): HTMLCanvasElement {
    const key = `${style}:${text}`;
    let picture = this.written.get(key);
    if (picture) return picture;
    picture = document.createElement("canvas");
    const p = picture.getContext("2d")!;
    const font = this.names.font[style];
    p.font = font;
    const size = Number(font.match(/(\d+)px/)![1]);
    const edge = size >= 20 ? 4 : 2.5;
    const rows = text.split("\n");
    const width = Math.max(...rows.map((row) => p.measureText(row).width));
    picture.width = Math.ceil((width + edge * 2) * this.density);
    picture.height = Math.ceil(
      (size * (rows.length + 0.3) + edge) * this.density,
    );
    p.scale(this.density, this.density);
    p.font = font;
    p.textAlign = "center";
    p.textBaseline = "middle";
    p.lineJoin = "round";
    p.lineWidth = edge;
    p.strokeStyle = p.shadowColor = this.names.halo[style];
    p.fillStyle = this.names.color[style];
    const x = picture.width / this.density / 2;
    rows.forEach((row, i) => {
      const y =
        picture.height / this.density / 2 + (i - (rows.length - 1) / 2) * size;
      p.shadowBlur = 4 * this.density;
      p.globalAlpha = 0.74;
      p.strokeText(row, x, y);
      p.shadowBlur = 0;
      p.globalAlpha = 1;
      p.fillText(row, x, y);
    });
    this.written.set(key, picture);
    return picture;
  }

  private drawNames() {
    const { c, view, frame, density } = this;
    const { k } = view;
    const taken: Rect[] = [];
    const isFree = (rect: Rect) =>
      taken.every(
        (other) =>
          rect.left >= other.right ||
          rect.right <= other.left ||
          rect.top >= other.bottom ||
          rect.bottom <= other.top,
      );
    const isInView = (rect: Rect) =>
      rect.right > 0 &&
      rect.left < frame.width &&
      rect.bottom > 0 &&
      rect.top < frame.height;
    const sizeOf = (picture: HTMLCanvasElement) => ({
      width: picture.width / density,
      height: picture.height / density,
    });
    const around = (at: Point, { width, height }: Size): Rect => ({
      left: at.x - width / 2,
      right: at.x + width / 2,
      top: at.y - height / 2,
      bottom: at.y + height / 2,
    });
    const put = (picture: HTMLCanvasElement, rect: Rect, alpha: number) => {
      if (!alpha) return;
      c.globalAlpha = alpha;
      c.drawImage(
        picture,
        Math.round(rect.left * density) / density,
        Math.round(rect.top * density) / density,
        picture.width / density,
        picture.height / density,
      );
      c.globalAlpha = 1;
    };
    /** Writes a name where it fits, or lets it fade away. */
    const write = (
      id: string,
      text: string,
      style: NameStyle,
      at: Point,
      isWanted: boolean,
      weight = 1,
    ) => {
      if (!isWanted && !this.shown.has(id)) return;
      const picture = this.writtenName(text, style);
      const rect = around(at, sizeOf(picture));
      if (!isInView(rect)) {
        this.shown.delete(id);
        return;
      }
      const isShown = isWanted && isFree(rect);
      if (isShown) taken.push(rect);
      put(picture, rect, this.fade(id, isShown) * weight);
    };

    // Decorative ships belong to the ocean chart only. At local scale a
    // ship denotes an actual port, so fade these out before ports appear.
    if (this.art && k < 0.9) {
      const size = Math.min(64, k * 140);
      const ship = this.art.stamp(10, size * density);
      c.globalAlpha = Math.min(0.82, (0.9 - k) * 3);
      for (const [x, y] of [
        [772, 665],
        [2280, 1430],
      ] as const) {
        const at = this.toScreen(x, y);
        c.drawImage(ship, at.x - size / 2, at.y - size / 2, size, size);
      }
      c.globalAlpha = 1;
    }

    /** The whole world on a phone. */
    const isTiny = k < 0.25;
    const overview = k <= wholeScale(frame, MAP_SIZE) * 1.4;
    const focus = this.picked?.type === "region" ? this.picked : undefined;
    const showContinents = k < 0.95 || overview;
    for (const { id, name, x, y } of CONTINENTS) {
      const style = isTiny ? "farContinent" : "continent";
      const at = this.toScreen(x, y);
      if (isTiny) {
        const half = sizeOf(this.writtenName(name, style)).width / 2;
        // Stagger the island chain between the two larger continents.
        if (id === "strzaskane") at.y -= 7;
        if (id === "wschodnie") at.y += 8;
        if (id === "zandalar") {
          at.x -= 24;
          at.y += 6;
        }
        at.x = Math.min(frame.width - half, Math.max(half, at.x));
      }
      write(`continent:${id}`, name, style, at, showContinents, 0.95);
    }

    // Then signs: other names keep off them.
    const signs: {
      place: MapPlace;
      rect: Rect;
      alpha: number;
      style: NameStyle;
      isLit: boolean;
      engraved: boolean;
    }[] = [];

    const small = Math.min(1, 0.45 + k * 0.5);
    for (const { place, from, size, style } of [
      ...PLACES_BY_RANK.filter(({ place }) => place === this.picked),
      ...PLACES_BY_RANK.filter(({ place }) => place !== this.picked),
    ]) {
      const id = `sign:${place.id}`;
      const lit = place === this.picked;
      const isWanted =
        place === this.picked ||
        (k >= from &&
          !isTiny &&
          !overview &&
          (!focus || place.region === focus));
      if (!isWanted && !this.shown.has(id)) continue;
      const at = this.toScreen(place.x, place.y);
      const landmark = LANDMARKS.has(place.id);
      const scale = landmark
        ? Math.min(2.35, 0.62 + k * 0.53)
        : Math.min(1.58, small + k * 0.13);
      const engraved =
        k >= 3.3 &&
        place.region?.id === "duskwood" &&
        ["village", "town", "farm", "cemetery"].includes(place.kind);
      const side = engraved ? k * 3.9 : size * scale;
      if (engraved && place.id === "raven_hill_cemetery") at.y += k * 5;
      const rect = around(at, { width: side, height: side });
      if (!isInView(rect)) {
        this.shown.delete(id);
        continue;
      }
      const isShown = isWanted && isFree(rect);
      if (isShown) {
        taken.push(rect);
      }
      const alpha = this.fade(id, isShown);
      if (alpha)
        signs.push({ place, rect, alpha, style, isLit: lit, engraved });
    }

    for (const { place, rect, alpha, style, isLit: lit, engraved } of signs) {
      const side = rect.right - rect.left;
      if (!engraved) {
        const cell = illustrationFor(place);
        const painted =
          cell !== undefined && this.art && side >= 22
            ? this.art.stamp(cell, side * density)
            : undefined;
        const sign =
          painted ??
          signOf(place.kind, Math.round(side * density), this.palette);
        const pad = painted ? 0 : side * 0.1;
        c.globalAlpha = alpha;
        if (lit || painted) {
          c.globalAlpha = lit ? alpha * 0.64 : alpha * 0.38;
          const x = rect.left + side / 2;
          const y = rect.top + side / 2;
          const glow = c.createRadialGradient(x, y, 0, x, y, side * 0.88);
          glow.addColorStop(0, this.palette.paper);
          glow.addColorStop(0.28, this.palette.paper);
          glow.addColorStop(1, this.names.fade);
          c.fillStyle = glow;
          c.fillRect(x - side, y - side, side * 2, side * 2);
          c.globalAlpha = alpha;
        }
        c.drawImage(
          sign,
          rect.left - pad,
          rect.top - pad,
          side + pad * 2,
          side + pad * 2,
        );
        c.globalAlpha = 1;
      }
      if (k > 0.5 || place === this.picked)
        this.writeBeside(place, rect, style, place === this.picked, alpha, {
          isFree,
          taken,
          sizeOf,
          put,
        });
    }
    for (const { id, name, label, room } of MAP_REGIONS) {
      const key = `region:${id}`;
      const { width, height } = sizeOf(this.writtenName(name, "region"));
      const at = this.toScreen(label.x, label.y);
      // A sign may stand in the middle: the name moves up or down, and keeps its line while it can.
      const line = [this.sides.get(key) ?? 0, 0, -1, 1, -2, 2].find((option) =>
        isFree(around({ x: at.x, y: at.y + option * 24 }, { width, height })),
      );
      if (line !== undefined) this.sides.set(key, line);
      at.y += (line ?? this.sides.get(key) ?? 0) * 24;
      write(
        key,
        name,
        "region",
        at,
        !overview &&
          !focus &&
          k > 0.62 &&
          room * k > width * 0.8 &&
          room * k < frame.width * 0.68 &&
          at.x >= width / 2 &&
          at.x + width / 2 <= frame.width,
      );
    }
    for (const { name, x, y, size } of WATERS)
      write(
        `water:${name}`,
        name,
        size === 1 ? "ocean" : "bay",
        this.toScreen(x, y),
        !focus && k > (size === 3 ? 0.9 : 0.25),
        0.8,
      );
  }

  /** A place's name goes under its sign, or beside or over it when that is taken; it keeps its side while it can. */
  private writeBeside(
    place: MapPlace,
    sign: Rect,
    style: NameStyle,
    isPicked: boolean,
    weight: number,
    {
      isFree,
      taken,
      sizeOf,
      put,
    }: {
      isFree: (rect: Rect) => boolean;
      taken: Rect[];
      sizeOf: (picture: HTMLCanvasElement) => Size;
      put: (picture: HTMLCanvasElement, rect: Rect, alpha: number) => void;
    },
  ) {
    const id = `name:${place.id}`;
    const name = place.name.replace(/ (Cemetery|Catacombs|Farmstead)$/, "\n$1");
    const picture = this.writtenName(name, style);
    const { width, height } = sizeOf(picture);
    const [x, y] = [(sign.left + sign.right) / 2, (sign.top + sign.bottom) / 2];
    const gap = 1;
    const at = (side: number): Rect => {
      const [left, top] = [
        [x - width / 2, sign.bottom + gap],
        [sign.right + gap, y - height / 2],
        [sign.left - gap - width, y - height / 2],
        [x - width / 2, sign.top - gap - height],
      ][side]! as [number, number];
      return { left, top, right: left + width, bottom: top + height };
    };
    const kept =
      this.sides.get(place.id) ??
      (place.kind === "farm" || place.kind === "village" ? 3 : 0);
    const side = [kept, 0, 1, 2, 3].find((option) => {
      const rect = at(option);
      return (
        rect.left >= 2 &&
        rect.right <= this.frame.width - 2 &&
        rect.top >= 0 &&
        rect.bottom <= this.frame.height &&
        isFree(rect)
      );
    });
    const isShown = side !== undefined || isPicked;
    const now = side ?? kept;
    if (now !== kept) this.sides.set(place.id, now);
    const rect = at(now);
    if (isShown) taken.push(rect);
    put(picture, rect, this.fade(id, isShown) * weight);
  }
}

/** Colours are tokens of the stylesheet (`--map-*` on the canvas); the canvas needs them worked out. */
function colorReader(canvas: HTMLCanvasElement) {
  const probe = document.createElement("span");
  canvas.append(probe);
  return (name: string) => {
    probe.style.color = `var(--map-${name})`;
    return getComputedStyle(probe).color;
  };
}
