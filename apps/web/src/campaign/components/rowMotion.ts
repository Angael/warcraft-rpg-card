/**
 * Why: how rows move on the GM's board, straight on the DOM so nothing re-renders for it. FLIP: `seeRows` before a
 * change, `slideRows` after it, and every row slides from where it was seen. A row that changes lists cannot slide
 * (each list clips or stacks its own), so a copy of it flies over everything (`liftCopy`, `land`) while the row itself
 * waits unseen in its new place. Rows look the same in both lists, so the swap at the end is invisible.
 * Use in: GmBoard (changes of the order) and rowDrag (the row in the hand).
 * Keep out: where a row lands (boardOrder), pointers and keys (rowDrag), React.
 */
import s from "./GmBoard.module.css";

const EASE = "cubic-bezier(0.2, 0.7, 0.3, 1)";
const SLIDE = { duration: 220, easing: EASE };
const FLY = { duration: 260, easing: EASE };

export const lessMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const rowsOf = (list: HTMLElement) =>
  Array.from(list.children).filter(
    (row): row is HTMLElement => row instanceof HTMLElement,
  );

/** A copy of a row above the page. */
export interface Copy {
  box: HTMLElement;
  x: number;
  y: number;
}

export const moveCopy = (copy: Copy, x: number, y: number) => {
  copy.x = x;
  copy.y = y;
  copy.box.style.transform = `translate(${x}px, ${y}px)`;
};

export const liftCopy = (
  row: HTMLElement,
  { left, top, width }: DOMRect,
): Copy => {
  const card = row.cloneNode(true) as HTMLElement;
  // What was typed is not copied with the element.
  const fields = "input, textarea";
  const typed = row.querySelectorAll<HTMLInputElement>(fields);
  card.querySelectorAll<HTMLInputElement>(fields).forEach((field, i) => {
    field.value = typed[i]?.value ?? "";
  });
  // Nobody finds the copy instead of the row.
  for (const part of [card, ...card.querySelectorAll("*")]) {
    part.removeAttribute("id");
    part.removeAttribute("aria-label");
  }
  card.removeAttribute("style");
  delete card.dataset.held;
  const box = document.createElement("div");
  box.className = s.copy ?? "";
  box.inert = true;
  box.setAttribute("aria-hidden", "true");
  box.style.width = `${width}px`;
  box.append(card);
  const copy = { box, x: 0, y: 0 };
  moveCopy(copy, left, top);
  document.body.append(box);
  return copy;
};

/** Flies the copy to the row, which appears when it arrives. */
export const land = ({ box, x, y }: Copy, row: HTMLElement) => {
  const arrive = () => {
    box.remove();
    delete row.dataset.held;
  };
  if (lessMotion()) return arrive();
  row.dataset.held = "";
  const { width } = box.getBoundingClientRect();
  const to = row.getBoundingClientRect();
  box.dataset.landing = "";
  box
    .animate(
      [
        { transform: `translate(${x}px, ${y}px)`, width: `${width}px` },
        {
          transform: `translate(${to.left}px, ${to.top}px)`,
          width: `${to.width}px`,
        },
      ],
      { ...FLY, fill: "forwards" },
    )
    .finished.then(arrive, arrive);
};

interface Seen {
  row: HTMLElement;
  list: number;
  box: DOMRect;
}
/** By participant id, with what lies under a list by its place. */
export type SeenRows = Map<string, Seen>;

/** Where every row is seen now, moves in progress included. `tail`: what lies under the first list. */
export const seeRows = (
  lists: readonly HTMLElement[],
  tail: HTMLElement | null,
): SeenRows => {
  const seen: SeenRows = new Map();
  lists.forEach((element, list) => {
    for (const row of rowsOf(element))
      seen.set(row.dataset.row ?? "", {
        row,
        list,
        box: row.getBoundingClientRect(),
      });
  });
  if (tail)
    seen.set("tail", { row: tail, list: 0, box: tail.getBoundingClientRect() });
  return seen;
};

/** Slides every row from where it was seen. `held`: the row that was in the hand flies from there. */
export const slideRows = (
  before: SeenRows,
  after: SeenRows,
  held?: { id: string; copy: Copy },
) => {
  for (const [id, { row, list, box }] of after) {
    const was = before.get(id);
    if (id === held?.id) {
      land(held.copy, row);
    } else if (lessMotion()) {
      // Everything is already in its place.
    } else if (!was) {
      // A new creature: out of the fold of the screen, or onto the table.
      const from =
        list === 1
          ? { transform: "translateX(-100%)" }
          : { transform: "translateY(-14px)", opacity: 0 };
      row.animate([from, { transform: "none", opacity: 1 }], {
        duration: 320,
        easing: EASE,
      });
    } else if (was.list !== list) {
      land(liftCopy(was.row, was.box), row);
    } else if (Math.abs(was.box.top - box.top) > 1) {
      row.animate(
        [
          { transform: `translateY(${was.box.top - box.top}px)` },
          { transform: "none" },
        ],
        SLIDE,
      );
    }
  }
};
