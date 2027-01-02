/**
 * Why: the wheel over a field changes its value instead of scrolling what is under it. React listens to the wheel
 * passively and cannot stop the page, so the listener is put on the element itself.
 * Use in: fields that opt in (ClockInput, NumberInput `wheel`). Keep out: zooming (composites/useZoom).
 */
import { type RefObject, useEffect, useEffectEvent } from "react";

/** A mouse gives about 100 px a notch, a touchpad many small moves that add up to a step. */
const STEP_PX = 40;
const LINE_PX = 33;
/** After such a break a leftover of the last move no longer counts. */
const PAUSE_MS = 200;

export const useWheelStep = (
  ref: RefObject<HTMLElement | null>,
  /** 1 for the wheel up, -1 for down. */
  onStep: (by: 1 | -1) => void,
  enabled = true,
): void => {
  const step = useEffectEvent(onStep);
  // biome-ignore lint/correctness/useExhaustiveDependencies: an effect event is never a dependency
  useEffect(() => {
    const element = ref.current;
    if (!element || !enabled) return;
    let moved = 0;
    let last = 0;
    const onWheel = (event: WheelEvent) => {
      // Ctrl zooms the page; a sideways move is not ours.
      if (event.ctrlKey || Math.abs(event.deltaX) >= Math.abs(event.deltaY))
        return;
      event.preventDefault();
      const delta =
        event.deltaMode === WheelEvent.DOM_DELTA_PIXEL
          ? event.deltaY
          : event.deltaY * LINE_PX;
      if (event.timeStamp - last > PAUSE_MS || moved * delta < 0) moved = 0;
      last = event.timeStamp;
      moved += delta;
      if (Math.abs(moved) < STEP_PX) return;
      // One event is one step at most, however far a fast wheel says it went.
      step(moved < 0 ? 1 : -1);
      moved = 0;
    };
    element.addEventListener("wheel", onWheel, { passive: false });
    return () => element.removeEventListener("wheel", onWheel);
  }, [ref, enabled]);
};
