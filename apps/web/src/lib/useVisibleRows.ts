/**
 * Why: a list of hundreds of equal rows draws only those on screen, in a scrolling column as well as on a page that scrolls itself.
 * Use in: long lists as high as all their rows, each placed at `index * rowHeight` (the GM's materials).
 * Keep out: rows of different heights, and which row stays drawn out of sight (focused, dragged): callers add it.
 */
import { type RefObject, useLayoutEffect, useState } from "react";

/** Drawn past each edge, so a fast scroll does not show a gap. */
const SPARE = 10;
/** Without a layout to measure (tests, a hidden page). */
const UNMEASURED = 40;

const scrollerOf = (element: HTMLElement): HTMLElement | null => {
  for (let up = element.parentElement; up; up = up.parentElement)
    if (/auto|scroll/.test(getComputedStyle(up).overflowY)) return up;
  return null;
};

/** The rows to draw: `from` up to, not including, `to`. */
export function useVisibleRows(
  list: RefObject<HTMLElement | null>,
  count: number,
  rowHeight: number,
): { from: number; to: number } {
  const [range, setRange] = useState({ from: 0, to: UNMEASURED });
  // biome-ignore lint/correctness/useExhaustiveDependencies: another count can move the list under the same scroll
  useLayoutEffect(() => {
    const element = list.current;
    if (!element) return;
    let scroller = scrollerOf(element);
    const look = () => {
      const box = scroller?.getBoundingClientRect();
      const top = Math.max(0, box?.top ?? 0);
      const bottom = Math.min(
        window.innerHeight,
        box?.bottom ?? Number.POSITIVE_INFINITY,
      );
      const start = element.getBoundingClientRect().top;
      const isMeasured = bottom > top && element.offsetHeight > 0;
      const first = isMeasured ? Math.floor((top - start) / rowHeight) : 0;
      const last = isMeasured
        ? Math.ceil((bottom - start) / rowHeight)
        : UNMEASURED;
      // In steps, so most scroll events render nothing.
      const from = Math.max(0, Math.floor((first - SPARE) / 4) * 4);
      const to = Math.max(from, Math.ceil((last + SPARE) / 4) * 4);
      setRange((current) =>
        current.from === from && current.to === to ? current : { from, to },
      );
    };
    const onResize = () => {
      scroller = scrollerOf(element);
      look();
    };
    look();
    // Captured: hears the column as well as the page.
    window.addEventListener("scroll", look, { capture: true, passive: true });
    window.addEventListener("resize", onResize);
    const observer = new ResizeObserver(look);
    observer.observe(element);
    if (scroller) observer.observe(scroller);
    return () => {
      window.removeEventListener("scroll", look, { capture: true });
      window.removeEventListener("resize", onResize);
      observer.disconnect();
    };
  }, [list, count, rowHeight]);
  return { from: Math.min(range.from, count), to: Math.min(range.to, count) };
}
