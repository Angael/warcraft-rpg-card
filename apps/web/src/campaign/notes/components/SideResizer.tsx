/**
 * Why: the edge between the tree of materials and what is open, pulled to give long names more room. Straight on the DOM
 * while it is pulled: nothing renders. Remembered on this device; a double click gives the first width back.
 * Use in: GmNotes, inside the tree's card; it sets `--side` on the card's parent. Keep out: phones, where the tree is the page.
 */
import { useLayoutEffect, useRef } from "react";
import s from "./SideResizer.module.css";

const KEY = "wrpg-notes-side";
const FIRST = 360;
const MIN = 260;
const MAX = 720;
const STEP = 24;

const readWidth = () => {
  try {
    return Number(localStorage.getItem(KEY)) || FIRST;
  } catch {
    return FIRST;
  }
};

export function SideResizer() {
  const ref = useRef<HTMLDivElement>(null);
  const width = useRef(FIRST);

  const draw = (next: number) => {
    width.current = Math.round(Math.max(MIN, Math.min(MAX, next)));
    ref.current?.parentElement?.parentElement?.style.setProperty(
      "--side",
      `${width.current}px`,
    );
    ref.current?.setAttribute("aria-valuenow", String(width.current));
  };
  const keep = () => {
    try {
      localStorage.setItem(KEY, String(width.current));
    } catch {
      // Then it lasts as long as the page.
    }
  };
  // biome-ignore lint/correctness/useExhaustiveDependencies: once, before the first paint
  useLayoutEffect(() => draw(readWidth()), []);

  return (
    <div
      ref={ref}
      className={s.edge}
      role="separator"
      aria-orientation="vertical"
      aria-label="Szerokość listy materiałów"
      aria-valuemin={MIN}
      aria-valuemax={MAX}
      aria-valuenow={FIRST}
      tabIndex={0}
      onDoubleClick={() => {
        draw(FIRST);
        keep();
      }}
      onKeyDown={(event) => {
        const by = { ArrowLeft: -STEP, ArrowRight: STEP }[event.key];
        if (!by) return;
        event.preventDefault();
        draw(width.current + by);
        keep();
      }}
      onPointerDown={(event) => {
        if (event.button !== 0) return;
        // No text gets selected on the way.
        event.preventDefault();
        event.currentTarget.setPointerCapture(event.pointerId);
      }}
      onPointerMove={(event) => {
        const { currentTarget: edge, pointerId, clientX } = event;
        const side = edge.parentElement;
        if (side && edge.hasPointerCapture(pointerId))
          draw(clientX - side.getBoundingClientRect().left);
      }}
      onLostPointerCapture={keep}
    />
  );
}
