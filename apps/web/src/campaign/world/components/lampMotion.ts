/**
 * Why: lamps that leave or come back must not make the others jump: `seeLamps` before the change, `slideLamps` after it, and each
 * slides from where it was seen; one that was not there fades in.
 * Use in: WeatherDraw. Keep out: which lamps are there, the light running over them.
 */
import { lessMotion } from "@/lib/lessMotion";

const EASE = "cubic-bezier(0.2, 0.7, 0.3, 1)";
export const LEAVE_MS = 220;
export const SLIDE_MS = 380;

type Seen = Map<Element, DOMRect>;

export const seeLamps = (box: HTMLElement): Seen =>
  new Map(
    Array.from(box.children, (lamp) => [lamp, lamp.getBoundingClientRect()]),
  );

export const fadeLamps = (box: HTMLElement) => {
  for (const lamp of box.querySelectorAll(":scope > [data-off]"))
    lamp.animate([{}, { opacity: 0, transform: "scale(0.7)" }], {
      duration: LEAVE_MS,
      easing: EASE,
      fill: "forwards",
    });
};

export const slideLamps = (box: HTMLElement, before: Seen) => {
  for (const [lamp, now] of seeLamps(box)) {
    for (const old of lamp.getAnimations()) old.cancel();
    if (lessMotion() || !now.width) continue;
    const was = before.get(lamp);
    lamp.animate(
      [
        was?.width
          ? {
              transform: `translate(${was.left - now.left}px, ${was.top - now.top}px)`,
            }
          : { opacity: 0, transform: "scale(0.7)" },
        {},
      ],
      { duration: SLIDE_MS, easing: EASE },
    );
  }
};
