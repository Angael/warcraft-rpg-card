/**
 * Why: where a dragged row lands on the GM's board: on the table (the order of play) or behind the GM's screen. Places
 * are counted among the other rows of a list, as if the held one were not there, so the answer depends only on where
 * the row is held and cannot swing back and forth.
 * Use in: GmBoard and rowDrag. Everything here is pure. Keep out: the DOM, React, and the `place` action itself
 * (packages/campaign).
 */
export type BoardList = "table" | "bench";

export interface Place {
  to: BoardList;
  /** How many of the list's other rows are above. */
  index: number;
}

/** The free place nearest to a row held at `top`. `tops`: every place it can take, first to last. */
export const nearestSlot = (tops: readonly number[], top: number): number =>
  tops.reduce(
    (nearest, slot, index) =>
      Math.abs(slot - top) < Math.abs((tops[nearest] ?? 0) - top)
        ? index
        : nearest,
    0,
  );

/** One key press up or down through both lists, the table above the screen. `others`: rows of each list without the
 * held one. Null = there is no further place. */
export const stepPlace = (
  { to, index }: Place,
  step: 1 | -1,
  others: Record<BoardList, number>,
  canHide: boolean,
): Place | null => {
  const next = index + step;
  if (next >= 0 && next <= others[to]) return { to, index: next };
  if (to === "table" && step === 1 && canHide) return { to: "bench", index: 0 };
  if (to === "bench" && step === -1)
    return { to: "table", index: others.table };
  return null;
};
