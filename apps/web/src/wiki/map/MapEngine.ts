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
import { type TileAt, hasCity, isPlanned, plansShown } from "./cityPlans";
import { Illustrations, illustrationFor } from "./illustrations";
import {
  type Label,
  type NameStyle,
  type Box as Rect,
  boxesOf,
  layOut,
  linesOf,
  opensAt,
  steps,
} from "./labels";
import { LEVELS, type Palette, TILE, levelScale, pathOf } from "./mapPainter";
import type { PaintOrder, PaintedTile, TileSpot } from "./mapPainter.worker";
import { forgetStamps, signOf } from "./mapSprites";
import { overview } from "./overview";
import { SURVEYS } from "./survey";
import {
  MAP_REGIONS,
  MAP_SIZE,
  type Point,
  type Spot,
  regionAt,
  spotBox,
} from "./worldMap";

type Tile = { picture: ImageBitmap; born: number; used: number };
type Move =
  | { kind: "fly"; path: ReturnType<typeof flight>; from: number; ms: number }
  /** Towards a closeness, with the map under `at` (from the middle of the frame) staying there. */
  | { kind: "zoom"; k: number; at: Point }
  | { kind: "glide"; vx: number; vy: number };
const FADE_MS = 170;
const TILE_FADE_MS = 200;
const TAP_TRAVEL = 6;
const keyOf = ({
  level,
  column,
  row,
  isNear,
  hasPlan,
  isSketch,
  opened,
}: TileSpot) =>
  `${level}/${column}/${row}${isNear ? "/near" : opened.map((id) => `/${id}`).join("")}${hasPlan ? (isSketch ? "/sketch" : "/plan") : ""}`;
const sideOf = (level: number) => TILE / levelScale(level);
const isCityTile = (tile: TileAt) => hasCity(tile, sideOf);
/** Always at hand, to stand in for what is not painted yet. */
const WHOLE_WORLD: TileSpot[] = [0, 1, 2].flatMap((column) =>
  [0, 1].map((row) => ({
    level: 1,
    column,
    row,
    isNear: false,
    hasPlan: false,
    isSketch: false,
    opened: [],
  })),
);

const SURVEYED = MAP_REGIONS.filter(({ id }) =>
  SURVEYS.some(({ region }) => region === id),
);
/** The tallest sign of a region stands this far over its border. */
const EDGE = 15;
function touching({ level, column, row }: TileAt, regions = SURVEYED) {
  const side = sideOf(level);
  return regions
    .filter(
      ({ box }) =>
        box.left - EDGE < (column + 1) * side &&
        box.right + EDGE > column * side &&
        box.top - EDGE < (row + 1) * side &&
        box.bottom + EDGE > row * side,
    )
    .map(({ id }) => id);
}
/** Which regions may be open on a tile that is painted already: those one sees, none, or all there are. */
const openedOn = (at: TileAt, seen: readonly string[] = []) => [
  touching(
    at,
    SURVEYED.filter(({ id }) => seen.includes(id)),
  ),
  [],
  touching(at),
];
/** The tiles a view looks at, from the middle out. */
function tilesIn(view: View, frame: Size): TileSpot[] {
  const closeness = Math.log2(view.k / levelScale(0)) - 0.35;
  const limit = view.k <= wholeScale(frame, MAP_SIZE) * 1.4 ? 2 : LEVELS - 1;
  const level = Math.max(0, Math.min(limit, Math.ceil(closeness)));
  const isNear = level >= 4 && view.k >= steps(frame).near;
  const wantsPlan = level >= 3 && view.k >= steps(frame).cities;
  const isFull = view.k >= steps(frame).plans;
  const side = sideOf(level);
  const open =
    isNear || level < 4
      ? []
      : SURVEYED.filter(({ id }) => view.k >= opensAt(id, frame));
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
    ) {
      const hasPlan = wantsPlan && isCityTile({ level, column, row });
      spots.push({
        level,
        column,
        row,
        isNear,
        hasPlan,
        isSketch: hasPlan && !isFull,
        opened: touching({ level, column, row }, open),
      });
    }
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
    font: Record<NameStyle, (size: number) => string>;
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
  private labels: Label[] = [];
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
  /** Plans of cities instead of their painted pictures, and how far one has given way to the other. */
  private isPlan = false;
  private planShare = 0;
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
      clay: color("clay"),
      fresh: color("fresh"),
      slate: color("slate"),
      plum: color("plum"),
      umber: color("umber"),
      pumpkin: color("pumpkin"),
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
        meadows: color("on-meadows"),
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
        continent: (size) => `800 ${size}px ${display}`,
        region: (size) => `italic 700 ${size}px ${display}`,
        ocean: (size) => `italic 500 ${size}px ${display}`,
        bay: (size) => `italic 500 ${size}px ${display}`,
        capital: (size) => `800 ${size}px ${display}`,
        town: (size) => `700 ${size}px ${display}`,
        small: (size) => `700 ${size}px ${display}`,
      },
      color: {
        continent: text,
        region: color("name-region"),
        ocean: sea,
        bay: sea,
        capital: text,
        town: text,
        small: text,
      },
      halo: {
        continent: paper,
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
    // Terrain and the atlas decode independently. Slow artwork must never delay the first tile.
    const hands = (navigator.hardwareConcurrency || 2) > 4 ? 2 : 1;
    for (let i = 0; i < hands; i++) this.painters.push(this.hire());
    // Decode once. The existing ink symbols also work offline if the sheet fails.
    const start = (sheet?: ImageBitmap) => {
      if (this.stop.signal.aborted) {
        sheet?.close();
        return;
      }
      if (sheet) this.art = new Illustrations(sheet);
      this.wake();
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
      ?.load(this.names.font.capital(20))
      .then(() => {
        this.written.clear();
        this.widths.clear();
        this.layOut();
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

  private hire(): Worker {
    const painter = new Worker(
      new URL("./mapPainter.worker.ts", import.meta.url),
      { type: "module" },
    );
    const { palette, density } = this;
    painter.postMessage({ palette, density } satisfies PaintOrder);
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
    // The page's bar lies over the top of the map: a region fits into what is left under it.
    const bar = spot.type === "region" ? this.barHeight() : 0;
    const { width, height } = this.frame;
    const to = viewOf(spotBox(spot), { width, height: height - bar }, MAP_SIZE);
    this.travel({ ...to, y: to.y - bar / 2 / to.k }, isJump);
  }
  private barHeight() {
    const probe = document.createElement("span");
    probe.style.cssText = "position:absolute;height:var(--map-top,0px)";
    this.canvas.parentElement!.append(probe);
    const height = probe.offsetHeight;
    probe.remove();
    return height;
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
    this.layOut();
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
        // At once: the next tap may come before the page hands the choice back.
        this.picked = region;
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
    this.hasLand ||=
      this.isComplete ||
      WHOLE_WORLD.every((spot) => this.tiles.has(keyOf(spot)));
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
    this.canvas.dataset.cities = this.isPlan ? "plans" : "pictures";
  }
  /**
   * The whole map moves by whole pixels: land, names and signs keep their distances, so that names look printed on it.
   */
  private toScreen(x: number, y: number): Point {
    const { k } = this.view;
    const origin = project(this.view, this.frame, 0, 0);
    const snap = (v: number) => Math.round(v * this.density) / this.density;
    return { x: snap(origin.x) + x * k, y: snap(origin.y) + y * k };
  }

  private drawLand(now: number) {
    const { c, view, frame, palette } = this;
    c.fillStyle = palette.sea;
    c.fillRect(0, 0, frame.width, frame.height);
    const seen = tilesIn(view, frame);
    // On the way somewhere, the destination is painted first: it is what one is about to look at.
    const ahead =
      this.move?.kind === "fly" ? tilesIn(this.move.path.at(1), frame) : [];
    // When search beats the first paint, cover the world before refining the destination.
    this.wanted =
      ahead.length && !this.hasLand
        ? [...WHOLE_WORLD, ...ahead, ...seen]
        : [...ahead, ...seen, ...WHOLE_WORLD];
    this.order();
    this.switchPlans(seen);
    const isSketched = view.k < steps(frame).plans;
    for (const spot of seen) {
      if (!isCityTile(spot)) this.drawTile(spot, now, 1);
      else {
        const far = { ...spot, hasPlan: false, isSketch: false };
        if (this.planShare < 1) this.drawTile(far, now, 1);
        if (this.planShare > 0)
          this.drawTile(
            { ...spot, hasPlan: true, isSketch: isSketched },
            now,
            this.planShare,
          );
      }
    }
    this.isComplete = seen.every((spot) => this.tiles.has(keyOf(spot)));
    this.forgetTiles(seen.length);
  }
  /** Picture and plan change places in one go, once all of the plan (or all of the land without it) is painted. */
  private switchPlans(seen: readonly TileSpot[]) {
    const { view, frame } = this;
    const [w, h] = [frame.width / 2 / view.k, frame.height / 2 / view.k];
    const box = {
      left: view.x - w,
      right: view.x + w,
      top: view.y - h,
      bottom: view.y + h,
    };
    const cityTiles = seen.filter((spot) => hasCity(spot, sideOf, box));
    const wasPlan = this.isPlan;
    const isPainted = (at: TileAt) =>
      Boolean(
        this.planTile(
          at,
          seen.find((spot) => spot === at),
        ),
      );
    const isCovered = (at: TileAt) => isPlanned(at, isPainted, isCityTile);
    this.isPlan = plansShown(
      wasPlan,
      view.k >= steps(frame).cities,
      cityTiles,
      (spot) => this.tiles.has(keyOf(spot)),
      isCovered,
    );
    // They fade as one: a tile's own fading would let the meadow through.
    if (this.isPlan !== wasPlan)
      for (const spot of cityTiles) {
        const tile = this.tiles.get(keyOf(spot));
        if (tile) tile.born = Number.NEGATIVE_INFINITY;
      }
    const isGone = !cityTiles.every(isCovered);
    if (!cityTiles.length || (!this.isPlan && isGone)) {
      this.planShare = this.isPlan ? 1 : 0;
      if (this.isPlan) this.shown.set("plan", 1);
      else this.shown.delete("plan");
    } else this.planShare = this.fade("plan", this.isPlan);
  }
  private drawTile(spot: TileSpot, now: number, strength: number) {
    const { c } = this;
    const tile = this.tiles.get(keyOf(spot));
    const alpha = tile ? Math.min(1, (now - tile.born) / TILE_FADE_MS) : 0;
    c.globalAlpha = strength;
    if (alpha < 1) this.drawStandIn(spot);
    if (tile) {
      if (alpha < 1) this.isChanging = true;
      tile.used = now;
      c.globalAlpha = Math.max(0, alpha) * strength;
      this.putTile(tile.picture, spot);
    }
    c.globalAlpha = 1;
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
  /** The plan of a city in whichever form there is, the one like `wanted` first. */
  private planTile(at: TileAt, wanted?: TileSpot) {
    const forms = [
      { isNear: true, isSketch: false },
      { isNear: false, isSketch: false },
      { isNear: true, isSketch: true },
      { isNear: false, isSketch: true },
    ];
    for (const form of wanted ? [wanted, ...forms] : forms) {
      const { isNear, isSketch } = form;
      for (const opened of openedOn(at, wanted?.opened)) {
        const tile = this.tiles.get(
          keyOf({ ...at, isNear, isSketch, hasPlan: true, opened }),
        );
        if (tile) return tile;
      }
    }
  }
  private landTile(at: TileAt, isNear: boolean, seen: readonly string[]) {
    const plain = { ...at, hasPlan: false, isSketch: false };
    for (const like of [isNear, !isNear])
      for (const opened of openedOn(at, seen)) {
        const tile = this.tiles.get(keyOf({ ...plain, isNear: like, opened }));
        if (tile) return tile;
      }
  }
  /** Until a tile is painted: the same land from further away, and over it from closer, as far as there is any. */
  private drawStandIn(spot: TileSpot) {
    const { level, column, row, isNear, hasPlan, opened } = spot;
    // With a plan only what has it too: its picture is gone already. Otherwise near or not does not matter much.
    const find = (at: TileAt) =>
      hasPlan && isCityTile(at)
        ? this.planTile(at, spot)
        : this.landTile(at, isNear, opened);
    // The same land with other detail is the closest there is.
    const twin = find({ level, column, row });
    if (twin) return this.putTile(twin.picture, spot);
    for (let up = 1; up <= level; up++) {
      const size = 2 ** -up;
      const [parentColumn, parentRow] = [column >> up, row >> up];
      const tile = find({
        level: level - up,
        column: parentColumn,
        row: parentRow,
      });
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
      const child = { level: level + 1, column: x, row: y };
      const tile = find(child);
      if (tile) this.putTile(tile.picture, { ...spot, ...child });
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
    const { c, view } = this;
    c.save();
    const origin = this.toScreen(0, 0);
    c.translate(origin.x, origin.y);
    c.scale(view.k, view.k);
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
  private readonly widths = new Map<string, number>();
  private readonly pen = document.createElement("canvas").getContext("2d")!;
  private readonly measure = (text: string, style: NameStyle) => {
    const key = `${style}:${text}`;
    let width = this.widths.get(key);
    if (width === undefined) {
      this.pen.font = this.names.font[style](100);
      width = this.pen.measureText(text).width / 100;
      this.widths.set(key, width);
    }
    return width;
  };
  private layOut() {
    if (this.frame.width) this.labels = layOut(this.frame, this.measure);
  }
  // Crossing a zoom threshold can reveal dozens of new labels in a single frame.
  // Limit cold glyph work, reuse one raster per name and let missing names fade in.
  private writtenName(
    text: string,
    style: NameStyle,
    size: number,
    deadline: number,
  ) {
    const key = `${style}:${size}:${text}`;
    let picture = this.written.get(key);
    if (picture) return picture;
    if (performance.now() >= deadline) {
      this.isChanging = true;
      return;
    }
    picture = document.createElement("canvas");
    const p = picture.getContext("2d")!;
    const font = this.names.font[style](size);
    p.font = font;
    const edge = Math.max(2.2, size * 0.16);
    const rows = linesOf(text);
    const width = Math.max(...rows.map((row) => p.measureText(row).width));
    picture.width = Math.ceil((width + edge * 4) * this.density);
    picture.height = Math.ceil(
      (size * (rows.length * 1.02 + 0.35) + edge * 2) * this.density,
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
    const middle = picture.height / this.density / 2;
    const lines = rows.map(
      (row, i) =>
        [row, middle + (i - (rows.length - 1) / 2) * size * 1.02] as const,
    );
    p.shadowBlur = edge * 1.6 * this.density;
    p.globalAlpha = 0.62;
    for (const [row, y] of lines) p.strokeText(row, x, y);
    p.shadowBlur = 0;
    p.globalAlpha = 1;
    for (const [row, y] of lines) p.fillText(row, x, y);

    this.written.set(key, picture);
    return picture;
  }

  /** By closeness; a city's own picture and name follow what is painted of its plan instead. */
  private isInStep({ plan, from, to }: Label) {
    if (plan === "before") return this.view.k >= from && this.planShare < 1;
    if (plan === "after") return this.planShare > 0;
    return this.view.k >= from && this.view.k < to;
  }
  /** Where everything stands was decided in `labels`; here it is only drawn, or fades. */
  private drawNames() {
    const { c, view, frame, density, picked } = this;
    const { k } = view;
    this.drawShips();
    const focus = picked?.type === "region" ? picked : undefined;
    const onScreen: { label: Label; alpha: number }[] = [];
    const isSoughtShown = this.labels.some(
      (label) => label.spot === picked && this.isInStep(label),
    );
    const { measure } = this;
    const origin = this.toScreen(0, 0);
    /** One who searched for a place sees its name, whatever the closeness. */
    const sought =
      picked?.type === "place" && !isSoughtShown
        ? this.labels.filter(({ spot }) => spot === picked).at(-1)
        : undefined;
    const soughtBox = sought && boxesOf(sought, k, measure);
    for (const label of this.labels) {
      const { id, spot, plan } = label;
      const isWanted =
        label === sought ||
        (this.isInStep(label) &&
          (!focus || (spot?.type === "place" && spot.region === focus)));
      if (!isWanted && !this.shown.has(id)) continue;
      const at = this.toScreen(label.at.x, label.at.y);
      // Room for the largest sign and name.
      if (
        at.x < -260 ||
        at.x > frame.width + 260 ||
        at.y < -160 ||
        at.y > frame.height + 160
      ) {
        if (isWanted) this.shown.set(id, 1);
        else this.shown.delete(id);
        continue;
      }
      let isShown = isWanted;
      if (soughtBox && label !== sought && isWanted) {
        const { name } = boxesOf(label, k, measure);
        const other = soughtBox.name;
        isShown =
          name.left >= other.right ||
          name.right <= other.left ||
          name.top >= other.bottom ||
          name.bottom <= other.top;
      }
      // Half way between picture and plan both are half there.
      if (plan && isShown) this.shown.set(id, 1);
      const share =
        plan === "after"
          ? this.planShare
          : plan === "before"
            ? 1 - this.planShare
            : 1;
      const alpha = this.fade(id, isShown) * share;
      if (alpha) onScreen.push({ label, alpha });
    }
    const boxes = onScreen.map(({ label, alpha }) => ({
      label,
      alpha,
      ...boxesOf(label, k, measure),
    }));
    for (const { label, alpha, sign } of boxes)
      if (sign && label.spot?.type === "place")
        this.drawSign(label, label.spot, sign, origin, alpha);
    const deadline = performance.now() + 2;
    for (const { label, alpha, name, font } of boxes) {
      const size = Math.ceil(label.font.most);
      const picture = this.writtenName(label.text, label.style, size, deadline);
      if (!picture) {
        this.shown.delete(label.id);
        continue;
      }
      const scale = font / size / density;
      const [width, height] = [picture.width * scale, picture.height * scale];
      c.globalAlpha =
        alpha * (label.style === "ocean" || label.style === "bay" ? 0.8 : 1);
      c.drawImage(
        picture,
        origin.x + (name.left + name.right - width) / 2,
        origin.y + (name.top + name.bottom - height) / 2,
        width,
        height,
      );
    }
    c.globalAlpha = 1;
  }
  private drawSign(
    { sign }: Label,
    place: Extract<Spot, { type: "place" }>,
    box: Rect,
    origin: Point,
    alpha: number,
  ) {
    const { c, density } = this;
    const isPicked = place === this.picked;
    const side = box.right - box.left;
    const [left, top] = [origin.x + box.left, origin.y + box.top];
    const cell = illustrationFor(place);
    const painted =
      cell === undefined || side < 34
        ? undefined
        : this.art?.stamp(cell, (sign?.most ?? side) * density);
    if (isPicked || painted) {
      c.globalAlpha = alpha * (isPicked ? 0.64 : 0.3);
      const x = left + side / 2;
      const y = top + side / 2;
      const glow = c.createRadialGradient(x, y, 0, x, y, side * 0.8);
      glow.addColorStop(0, this.palette.paper);
      glow.addColorStop(0.28, this.palette.paper);
      glow.addColorStop(1, this.names.fade);
      c.fillStyle = glow;
      c.fillRect(x - side, y - side, side * 2, side * 2);
    }
    c.globalAlpha = alpha;
    const pad = painted ? 0 : side * 0.1;
    c.drawImage(
      painted ??
        signOf(place.kind, Math.round((side * density) / 4) * 4, this.palette),
      left - pad,
      top - pad,
      side + pad * 2,
      side + pad * 2,
    );
    c.globalAlpha = 1;
  }
  /** Ships on the open sea, from afar only: closer, a ship means a port. */
  private drawShips() {
    const { c, density } = this;
    const { k } = this.view;
    if (!this.art || k >= 0.9) return;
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
