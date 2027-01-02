/**
 * Why: turns the regions' blobs into a hex map: every hex belongs to the region whose blob it lies deepest in, a
 * border is any hex edge with something else behind it. So nobody draws a coast or a border by hand.
 * Use in: WorldMap. Keep out: React and what the regions are called (worldMapData).
 */
import type { Region } from "./worldMapData";

/** Middle of a hex to its corner, in map units. */
export const HEX = 11;
const COLUMN = Math.sqrt(3) * HEX;
const ROW = HEX * 1.5;
/** Blobs reach past their radius, which closes the gaps between neighbours. */
const REACH = 1.14;

type Point = { x: number; y: number };
export type RegionShape = {
  id: string;
  /** Closed outline (several loops for islands). */
  path: string;
  /** Middle of the land, where the name goes. */
  label: Point;
  box: { left: number; top: number; right: number; bottom: number };
};
export type HexMap = {
  shapes: ReadonlyMap<string, RegionShape>;
  /** Every land hex outlined, for the faint grid. */
  grid: string;
  regionAt: (point: Point) => string | undefined;
};

const centre = (column: number, row: number): Point => ({
  x: (column + (row & 1 ? 0.5 : 0)) * COLUMN,
  y: row * ROW,
});
const corner = ({ x, y }: Point, i: number): Point => {
  const angle = (Math.PI / 180) * (60 * i - 90);
  return { x: x + HEX * Math.cos(angle), y: y + HEX * Math.sin(angle) };
};
/** The neighbour behind the edge from corner i to corner i + 1 (clockwise from the top). */
const neighbour = (column: number, row: number, i: number) => {
  const odd = row & 1;
  const [dx, dy] = (
    [
      [odd, -1],
      [1, 0],
      [odd, 1],
      [odd - 1, 1],
      [-1, 0],
      [odd - 1, -1],
    ] as const
  )[i]!;
  return [column + dx, row + dy] as const;
};

/** A fixed wobble, so coasts are ragged and the map is the same every time. */
const wobble = ({ x, y }: Point): Point => ({
  x: x + 9 * Math.sin(y / 17 + x / 41) + 5 * Math.sin(y / 7.3),
  y: y + 9 * Math.sin(x / 19 - y / 37) + 5 * Math.sin(x / 8.1),
});

/** Corners lie on a lattice: snapped to it, a corner shared by three hexes is written the same by each of them. */
const text = ({ x, y }: Point) => {
  const snap = (value: number, step: number) =>
    (Math.round(value / step) * step).toFixed(1);
  return `${snap(x, COLUMN / 2)} ${snap(y, HEX / 2)}`;
};

export function buildHexMap(
  regions: readonly Region[],
  size: { width: number; height: number },
): HexMap {
  const ownerAt = (column: number, row: number): string | undefined => {
    const at = wobble(centre(column, row));
    let owner: string | undefined;
    let depth = REACH;
    for (const { id, blobs } of regions)
      for (const [x, y, radius] of blobs) {
        const d = Math.hypot(at.x - x, at.y - y) / radius;
        if (d < depth) {
          depth = d;
          owner = id;
        }
      }
    return owner;
  };

  const columns = Math.ceil(size.width / COLUMN) + 1;
  const rows = Math.ceil(size.height / ROW) + 1;
  const cells = new Map<string, { column: number; row: number }[]>();
  const owners: (string | undefined)[][] = [];
  for (let row = 0; row < rows; row++) {
    owners[row] = [];
    for (let column = 0; column < columns; column++) {
      const owner = ownerAt(column, row);
      owners[row]![column] = owner;
      if (!owner) continue;
      const own = cells.get(owner);
      if (own) own.push({ column, row });
      else cells.set(owner, [{ column, row }]);
    }
  }

  let grid = "";
  const shapes = new Map<string, RegionShape>();
  for (const [id, own] of cells) {
    // Outer edges run clockwise, so each one's end is the start of the next.
    const next = new Map<string, string>();
    const box = {
      left: Number.POSITIVE_INFINITY,
      top: Number.POSITIVE_INFINITY,
      right: 0,
      bottom: 0,
    };
    const sum = { x: 0, y: 0 };
    for (const { column, row } of own) {
      const middle = centre(column, row);
      const corners = Array.from({ length: 6 }, (_, i) =>
        text(corner(middle, i)),
      );
      grid += `M${corners.join("L")}Z`;
      sum.x += middle.x;
      sum.y += middle.y;
      box.left = Math.min(box.left, middle.x - COLUMN / 2);
      box.right = Math.max(box.right, middle.x + COLUMN / 2);
      box.top = Math.min(box.top, middle.y - HEX);
      box.bottom = Math.max(box.bottom, middle.y + HEX);
      for (let i = 0; i < 6; i++) {
        const [c, r] = neighbour(column, row, i);
        if (owners[r]?.[c] !== id) next.set(corners[i]!, corners[(i + 1) % 6]!);
      }
    }
    let path = "";
    while (next.size) {
      const [start] = next.keys();
      const loop: string[] = [];
      let at: string | undefined = start;
      while (at !== undefined) {
        loop.push(at);
        const to = next.get(at);
        next.delete(at);
        at = to !== undefined && next.has(to) ? to : undefined;
      }
      path += `M${loop.join("L")}Z`;
    }
    shapes.set(id, {
      id,
      path,
      box,
      label: { x: sum.x / own.length, y: sum.y / own.length },
    });
  }

  return {
    shapes,
    grid,
    regionAt: (point) => {
      const nearRow = Math.round(point.y / ROW);
      let best: string | undefined;
      let least = Number.POSITIVE_INFINITY;
      for (let row = nearRow - 1; row <= nearRow + 1; row++) {
        const nearColumn = Math.round(point.x / COLUMN - (row & 1 ? 0.5 : 0));
        const middle = centre(nearColumn, row);
        const d = Math.hypot(point.x - middle.x, point.y - middle.y);
        if (d < least) {
          least = d;
          best = owners[row]?.[nearColumn];
        }
      }
      return best;
    },
  };
}
