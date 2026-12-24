/**
 * Why: pulling the GM's screen up and down by its top edge, so it covers as much of the page as the GM wants. Straight on
 * the DOM: nothing renders until it is let go. Below its lowest height it folds under the hand: it sinks and the side
 * leaves close together, as far as it is pulled, and on letting go it either stands up again or folds.
 * Use in: GmScreen, which gives its tab and edges `onPointerDown`. Keep out: remembering the height and React.
 */

/** The lowest a standing screen gets (its leaves, px). */
export const MIN_HEIGHT = 190;
/** What always stays free above it: the top bar and a little of the table. */
export const FREE_ABOVE = 110;
/** How far the side leaves are turned to the GM, and when shut (GmScreen.module.css). */
const STANDING = 13;
const SHUT = 179.5;
const START_AFTER = 4;
/** How far it has to be pulled from where it was to fold or stand up. */
const ENOUGH = 0.3;

export interface ResizeOptions {
  screen: () => HTMLElement | null;
  isOpen: () => boolean;
  /** Let go: draws the new state at once. `height` is null when it did not change. */
  onSettle: (isOpen: boolean, height: number | null) => void;
}

export function createScreenResize({
  screen,
  isOpen,
  onSettle,
}: ResizeOptions) {
  /** The click that ends a pull is not a click. */
  let wasPulled = false;

  const onPointerDown = (event: PointerEvent, handle: HTMLElement) => {
    wasPulled = false;
    const box = screen();
    if (event.button !== 0 || !event.isPrimary || !box) return;
    const leaves = box.querySelector<HTMLElement>("[data-leaves]");
    if (!leaves) return;
    const { pointerId, clientY: startY } = event;
    const startOpen = isOpen();
    const startHeight = box.style.getPropertyValue("--height");
    const tab = box.offsetHeight - leaves.offsetHeight;
    const strip =
      Number.parseFloat(
        getComputedStyle(box).getPropertyValue("--folded-height"),
      ) - tab;
    const start = startOpen ? leaves.offsetHeight : strip;
    let height = start;
    let isPulled = false;

    /** 0 = standing, 1 = folded. */
    const fold = () =>
      Math.max(0, Math.min(1, (MIN_HEIGHT - height) / (MIN_HEIGHT - strip)));
    const draw = () => {
      const by = fold();
      const turn = STANDING + (SHUT - STANDING) * by;
      box.style.setProperty("--height", `${Math.max(MIN_HEIGHT, height)}px`);
      box.style.translate = `0 ${Math.max(0, MIN_HEIGHT - height)}px`;
      for (const leaf of box.querySelectorAll<HTMLElement>("[data-turn]"))
        leaf.style.transform = `rotateY(${Number(leaf.dataset.turn) * turn}deg)`;
    };
    const onMove = (move: PointerEvent) => {
      if (move.pointerId !== pointerId) return;
      const up = startY - move.clientY;
      if (!isPulled) {
        if (Math.abs(up) < START_AFTER) return;
        isPulled = true;
        wasPulled = true;
        handle.setPointerCapture(pointerId);
        box.dataset.resizing = "";
      }
      height = Math.min(
        window.innerHeight - FREE_ABOVE,
        Math.max(strip, start + up),
      );
      draw();
    };
    const onEnd = (end: PointerEvent) => {
      if (end.pointerId !== pointerId) return;
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onEnd);
      window.removeEventListener("pointercancel", onEnd);
      if (!isPulled) return;
      const by = fold();
      const stands = startOpen ? by < ENOUGH : by < 1 - ENOUGH;
      const next = stands ? Math.max(MIN_HEIGHT, height) : null;
      // Folded, it keeps the height it had, to stand up to it again.
      if (next === null) box.style.setProperty("--height", startHeight);
      box.style.translate = `0 ${box.offsetHeight - tab - height}px`;
      void box.offsetHeight;
      delete box.dataset.resizing;
      onSettle(stands, next);
      // From here the rest of the way is a transition.
      box.style.translate = "";
      for (const leaf of box.querySelectorAll<HTMLElement>("[data-turn]"))
        leaf.style.transform = "";
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onEnd);
    window.addEventListener("pointercancel", onEnd);
  };

  return {
    onPointerDown,
    /** Whether the click now coming only ends a pull. */
    isPullEnd: () => {
      const was = wasPulled;
      wasPulled = false;
      return was;
    },
  };
}
