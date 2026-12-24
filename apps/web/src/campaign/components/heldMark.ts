/**
 * Why: whatever the GM holds, a creature or a material, says the same way what letting go would do: an eye on its corner,
 * open (the players will see it) or crossed out (hidden from them). It shows only over the other side of the screen.
 * An element, not a component: a held row lives outside React (rowDrag).
 * Use in: rowDrag, TableBoard. Keep out: the light on the table and on the screen (GmScreen, `data-target`).
 */
import s from "./heldMark.module.css";

/** Lucide's `eye` and `eye-off`. */
const EYE =
  '<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>';
const EYE_OFF =
  '<path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49"/><path d="M14.084 14.158a3 3 0 0 1-4.242-4.242"/><path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"/><path d="m2 2 20 20"/>';

/** Hidden until it is told where the thing would go. */
export const createHeldMark = () => {
  const mark = document.createElement("span");
  mark.className = s.mark ?? "";
  mark.setAttribute("aria-hidden", "true");
  return mark;
};

/** `to`: the other side of the screen, or null over the side it came from. */
export const tellHeldMark = (
  mark: HTMLElement,
  to: "table" | "screen" | null,
) => {
  // Leaving, it keeps its picture while it fades.
  if (to && mark.dataset.to !== to) {
    mark.dataset.to = to;
    mark.innerHTML = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${to === "table" ? EYE : EYE_OFF}</svg>`;
  }
  mark.toggleAttribute("data-shown", to !== null);
};
