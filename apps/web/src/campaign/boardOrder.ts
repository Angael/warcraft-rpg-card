/**
 * Why: where a dragged row lands on the GM's board. The table (the order of play) and the bench (behind the GM's screen)
 * are one column for the drag, with the screen's title row (`BENCH_EDGE`) between them: a row that passes the
 * title changes its list. All places are computed from the layout without the drag, so the answer depends
 * only on where the row is held and cannot swing back and forth at the border.
 * Use in: GmBoard. Everything here is pure. Keep out: dnd-kit, React, and the `place` action itself
 * (packages/campaign).
 */
import { type Participant, byInitiative } from "@wrpg/campaign";

export const BENCH_EDGE = "bench-edge";

export interface Place {
  to: "table" | "bench";
  beforeId: string | null;
  /** Counted from 1 among the `count` rows of its list, the moved one included. */
  position: number;
  count: number;
}

/** The place of row `id` when it takes the place of the column's item `overId`. */
export const placeOver = (
  column: readonly string[],
  id: string,
  overId: string,
): Place | null => {
  const over = column.indexOf(overId);
  if (over < 0 || !column.includes(id)) return null;
  const next = column.filter((item) => item !== id);
  next.splice(over, 0, id);
  const index = next.indexOf(id);
  const edge = next.indexOf(BENCH_EDGE);
  const after = next[index + 1];
  return {
    to: index < edge ? "table" : "bench",
    beforeId: after === undefined || after === BENCH_EDGE ? null : after,
    position: index < edge ? index + 1 : index - edge,
    count: index < edge ? edge : next.length - edge - 1,
  };
};

interface Box {
  top: number;
  height: number;
}

/** The top of the free slot when the row at `from` takes the place of the item at `to`. */
export const slotTop = (
  boxes: readonly Box[],
  from: number,
  to: number,
): number => {
  const { top, height } = boxes[to];
  return to > from ? top + height - boxes[from].height : top;
};

/** The item whose place is the nearest to a row held at `top`. Only the first `allowed` items count. */
export const nearestSlot = (
  boxes: readonly Box[],
  from: number,
  top: number,
  allowed: number,
): number => {
  const distance = (to: number) => Math.abs(slotTop(boxes, from, to) - top);
  let nearest = from;
  for (let to = 0; to < allowed; to++)
    if (distance(to) < distance(nearest)) nearest = to;
  return nearest;
};

/** Who a creature shown during combat plays before: the first one it beats. Null = it plays last. */
export const beforeByInitiative = (
  table: readonly Participant[],
  creature: Participant,
): string | null =>
  table.find((other) => byInitiative(creature, other) < 0)?.id ?? null;
