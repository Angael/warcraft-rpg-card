/**
 * Why: holding a row of the GM's board, by pointer or keyboard, without React: while it is held nothing renders. A copy
 * of the row follows the pointer one to one, the other rows make room with transforms, and only the drop changes the
 * order. The copy takes the width of the list it is over; its colours never change.
 * Over the screen (from its top edge down) a creature goes behind it. A folded screen opens a little while something is
 * held (`data-peek`) and takes it at its end. The side it would change to lights up (GmScreen: `data-peek`, `data-reveal`,
 * `data-target`), the same as for a material (TableBoard).
 * Use in: GmBoard, which makes one with `createRowDrag` and gives its handles `onPointerDown` and `onKeyDown`.
 * Keep out: what a drop sends (`onDrop`), and how rows slide after a change (rowMotion).
 */
import {
  type BoardList,
  type Place,
  nearestSlot,
  stepPlace,
} from "../boardOrder";
import s from "./GmBoard.module.css";
import { createHeldMark, tellHeldMark } from "./heldMark";
import { type Copy, land, liftCopy, moveCopy, rowsOf } from "./rowMotion";

/** One list as the drag sees it. */
export interface Lane {
  list: HTMLElement;
  /** The mark of the place where the row lands. */
  slot: HTMLElement;
  /** What lies under the list and moves with its end. */
  tail: HTMLElement | null;
}

export interface DragBoard {
  lanes: Record<BoardList, Lane>;
  /** What scrolls the hidden rows. */
  scroller: HTMLElement;
  screen: HTMLElement;
  isOpen: boolean;
  canHide: (id: string) => boolean;
  /** Says the place aloud. */
  tell: (event: "lift" | "move" | "drop" | "cancel", place: Told) => void;
  /** Changes the order, at once. The row before which it lands, or null for the end. */
  onDrop: (id: string, to: BoardList, beforeId: string | null) => void;
}
export interface Told extends Place {
  id: string;
  /** Rows of the list with the held one. */
  count: number;
}

const START_AFTER = 4;
/** How close to an edge the page starts to scroll, and how fast at most (px per frame). */
const EDGE = 70;
const SCROLL = 14;
/** On the way to the other list the row only passes the edge: it scrolls when the row stays there (ms). */
const STAY = 260;

const LISTS: BoardList[] = ["table", "bench"];
const other = (list: BoardList): BoardList =>
  list === "table" ? "bench" : "table";

interface Held {
  id: string;
  row: HTMLElement;
  handle: HTMLElement;
  copy: Copy;
  mark: HTMLElement;
  board: DragBoard;
  from: Place;
  place: Place;
  /** Rows without the held one. */
  others: Record<BoardList, HTMLElement[]>;
  height: Record<BoardList, number>;
  width: Record<BoardList, number>;
  gap: number;
  end: () => void;
}

export function createRowDrag(readBoard: () => DragBoard | null) {
  let held: Held | null = null;
  /** Dropped into another place: the copy waits for the new order. */
  let landing: { id: string; copy: Copy } | null = null;

  /** The rows' places in a list when the held one is taken out, and where the list would end. */
  const slotTops = ({ others, from, height, gap }: Held, list: BoardList) => {
    const rows = others[list];
    const closed = (index: number) =>
      list === from.to && index >= from.index ? height[list] + gap : 0;
    const tops = rows.map((row, index) => row.offsetTop - closed(index));
    const last = rows.at(-1);
    const end = last ? (tops.at(-1) ?? 0) + last.offsetHeight + gap : gap;
    return [...tops, end];
  };

  const arrange = (now: Held) => {
    const { place, from, others, height, gap, board } = now;
    for (const list of LISTS) {
      const { slot, tail } = board.lanes[list];
      const isHere = place.to === list;
      const shift = (index: number) =>
        (isHere && index >= place.index ? height[list] + gap : 0) -
        (from.to === list && index >= from.index ? height[list] + gap : 0);
      const move = (element: HTMLElement | null, by: number) => {
        if (element) element.style.transform = by ? `translateY(${by}px)` : "";
      };
      others[list].forEach((row, index) => move(row, shift(index)));
      move(tail, shift(others[list].length));
      const isShown = isHere && (list === "table" || board.isOpen);
      if (isShown) {
        slot.style.height = `${height[list]}px`;
        slot.style.transform = `translateY(${slotTops(now, list)[place.index]}px)`;
      }
      slot.toggleAttribute("data-shown", isShown);
    }
  };

  const told = ({ id, place, others }: Held): Told => ({
    id,
    ...place,
    count: others[place.to].length + 1,
  });

  const goTo = (now: Held, place: Place) => {
    if (place.to === now.place.to && place.index === now.place.index) return;
    now.place = place;
    arrange(now);
    const { box } = now.copy;
    const changes = place.to !== now.from.to;
    box.style.width = `${now.width[place.to]}px`;
    const side = place.to === "table" ? "table" : "screen";
    tellHeldMark(now.mark, changes ? side : null);
    if (changes) now.board.screen.dataset.target = side;
    else delete now.board.screen.dataset.target;
    now.board.tell("move", told(now));
  };

  const lift = (handle: HTMLElement): Held | null => {
    const board = readBoard();
    const row = handle.closest<HTMLElement>("[data-row]");
    const id = row?.dataset.row;
    if (!board || !row || !id) return null;
    const to = LISTS.find((list) => board.lanes[list].list.contains(row));
    if (!to) return null;
    const rows = {
      table: rowsOf(board.lanes.table.list),
      bench: rowsOf(board.lanes.bench.list),
    };
    const from = { to, index: rows[to].indexOf(row) };
    const copy = liftCopy(row, row.getBoundingClientRect());
    const { box } = copy;
    const away = other(to);
    const width = { [to]: row.offsetWidth } as Record<BoardList, number>;
    const height = { [to]: row.offsetHeight } as Record<BoardList, number>;
    // How tall it will be in the other list, which has another width.
    width[away] = board.lanes[away].list.clientWidth;
    box.style.width = `${width[away]}px`;
    height[away] = box.offsetHeight;
    box.style.width = `${width[to]}px`;
    void box.offsetWidth;
    box.dataset.lifted = "";
    const mark = createHeldMark();
    box.append(mark);

    const veil = document.createElement("div");
    veil.className = s.veil ?? "";
    document.body.append(veil);
    row.dataset.held = "";
    handle.setAttribute("aria-pressed", "true");
    for (const list of LISTS) board.lanes[list].list.dataset.sorting = "";
    board.lanes.table.tail?.setAttribute("data-sorting", "");

    held = {
      id,
      row,
      handle,
      copy,
      mark,
      board,
      from,
      place: from,
      others: {
        table: rows.table.filter((one) => one !== row),
        bench: rows.bench.filter((one) => one !== row),
      },
      height,
      width,
      gap: Number.parseFloat(getComputedStyle(row).marginTop) || 0,
      end: () => veil.remove(),
    };
    if (to === "bench") board.screen.dataset.reveal = "";
    else if (board.canHide(id)) board.screen.dataset.peek = "";
    arrange(held);
    board.tell("lift", told(held));
    return held;
  };

  /** Takes away everything the drag drew, except the copy. */
  const letGo = ({ end, handle, mark, board, others }: Held) => {
    end();
    handle.removeAttribute("aria-pressed");
    board.screen.removeAttribute("data-target");
    board.screen.removeAttribute("data-peek");
    board.screen.removeAttribute("data-reveal");
    tellHeldMark(mark, null);
    for (const list of LISTS) {
      const { slot, tail } = board.lanes[list];
      slot.removeAttribute("data-shown");
      for (const moved of [...others[list], tail])
        if (moved) moved.style.transform = "";
    }
  };
  /** From now on a row that changes its place does it at once. */
  const stopSorting = ({ board }: Held) => {
    for (const list of LISTS) {
      board.lanes[list].list.removeAttribute("data-sorting");
      board.lanes[list].tail?.removeAttribute("data-sorting");
    }
  };

  const drop = () => {
    if (!held) return;
    const now = held;
    const { id, place, from, others, board, copy } = now;
    board.tell("drop", told(now));
    if (place.to === from.to && place.index === from.index) {
      held = null;
      stopSorting(now);
      letGo(now);
      land(copy, now.row);
      return;
    }
    // The new order still finds the rows where the drag has them: they do not move again.
    landing = { id, copy };
    board.onDrop(
      id,
      place.to,
      others[place.to][place.index]?.dataset.row ?? null,
    );
    // Somebody removed the creature meanwhile, so no new order came.
    if (landing) {
      landing = null;
      release();
    }
  };

  const cancel = () => {
    if (!held) return;
    const now = held;
    held = null;
    now.board.tell("cancel", told({ ...now, place: now.from }));
    // The rows slide back.
    letGo(now);
    land(now.copy, now.row);
    setTimeout(() => {
      if (!held) stopSorting(now);
    }, 220);
  };

  /** Called when a new order is drawn: the drag lets go of the rows and returns the dropped one, to fly in. An order
   * that came from somebody else in the middle of a drag ends the drag. */
  const release = () => {
    const dropped = landing;
    const now = held;
    landing = null;
    held = null;
    if (now) {
      stopSorting(now);
      letGo(now);
      if (!dropped) {
        now.copy.box.remove();
        delete now.row.dataset.held;
      }
    }
    return dropped ?? undefined;
  };

  const onPointerDown = (event: PointerEvent, handle: HTMLElement) => {
    if (event.button !== 0 || !event.isPrimary || held) return;
    const { pointerId, clientX: startX, clientY: startY } = event;
    let x = startX;
    let y = startY;
    let grabX = 0;
    let grabY = 0;
    let frame = 0;
    let mine: Held | null = null;
    let atEdgeSince = 0;
    let wasOver = false;

    const follow = () => {
      if (!mine || held !== mine) return stop();
      frame = requestAnimationFrame(follow);
      const { board, copy, others, id } = mine;
      if (copy.x !== x - grabX || copy.y !== y - grabY)
        moveCopy(copy, x - grabX, y - grabY);
      const screenTop = board.screen.getBoundingClientRect().top;
      const isOver = y >= screenTop && board.canHide(id);
      // The place, from where the row is held.
      if (isOver && !board.isOpen)
        goTo(mine, { to: "bench", index: others.bench.length });
      else {
        const to = isOver ? "bench" : "table";
        const top = copy.y - board.lanes[to].list.getBoundingClientRect().top;
        goTo(mine, { to, index: nearestSlot(slotTops(mine, to), top) });
      }
      // Near an edge, what lies under the pointer scrolls.
      const area = isOver ? board.scroller.getBoundingClientRect() : null;
      const up = (area ? area.top : 0) + EDGE - y;
      const down = y - (area ? area.bottom : screenTop) + EDGE;
      const by =
        up > 0
          ? -Math.min(1, up / EDGE) * SCROLL
          : down > 0
            ? Math.min(1, down / EDGE) * SCROLL
            : 0;
      const now = performance.now();
      if (!by || isOver !== wasOver) atEdgeSince = now;
      wasOver = isOver;
      if (by && now - atEdgeSince > STAY)
        (isOver ? board.scroller : window).scrollBy(0, by);
    };
    const onMove = (move: PointerEvent) => {
      if (move.pointerId !== pointerId) return;
      x = move.clientX;
      y = move.clientY;
      if (mine || Math.hypot(x - startX, y - startY) < START_AFTER) return;
      mine = lift(handle);
      if (!mine) return stop();
      grabX = startX - mine.copy.x;
      grabY = startY - mine.copy.y;
      follow();
    };
    const onUp = (up: PointerEvent) => {
      if (up.pointerId !== pointerId) return;
      const isHeld = mine && held === mine;
      if (isHeld) {
        x = up.clientX;
        y = up.clientY;
        cancelAnimationFrame(frame);
        follow();
      }
      stop();
      if (isHeld) drop();
    };
    const onCancel = () => {
      stop();
      if (mine && held === mine) cancel();
    };
    const onKey = (key: KeyboardEvent) => {
      if (!mine || key.key !== "Escape") return;
      key.stopPropagation();
      key.preventDefault();
      onCancel();
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onCancel);
      window.removeEventListener("blur", onCancel);
      window.removeEventListener("keydown", onKey, true);
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onCancel);
    window.addEventListener("blur", onCancel);
    window.addEventListener("keydown", onKey, true);
  };

  /** Held by the keyboard, the copy lies on its place, scrolled into sight. */
  const showPlace = (now: Held) => {
    const { board, place, height, copy } = now;
    const { list } = board.lanes[place.to];
    const screen = board.screen.getBoundingClientRect();
    if (place.to === "bench" && !board.isOpen)
      return moveCopy(copy, list.getBoundingClientRect().left, screen.top);
    const at = slotTops(now, place.to)[place.index] ?? 0;
    const [scroller, top, bottom] =
      place.to === "bench"
        ? ([
            board.scroller,
            board.scroller.getBoundingClientRect().top,
            board.scroller.getBoundingClientRect().bottom,
          ] as const)
        : ([window, EDGE, screen.top] as const);
    const y = list.getBoundingClientRect().top + at;
    const under = y + height[place.to] + 12 - bottom;
    scroller.scrollBy(0, y < top ? y - top - 12 : Math.max(0, under));
    const { left, top: listTop } = list.getBoundingClientRect();
    moveCopy(copy, left, listTop + at);
  };

  const onKeyDown = (event: KeyboardEvent, handle: HTMLElement) => {
    const isPick = event.key === " " || event.key === "Enter";
    const step = ({ ArrowUp: -1, ArrowDown: 1 } as const)[event.key];
    if (!held) {
      if (!isPick) return;
      event.preventDefault();
      const now = lift(handle);
      if (!now) return;
      now.copy.box.dataset.keyed = "";
      // Leaving the handle puts the row back.
      const onBlur = () => held === now && !landing && cancel();
      handle.addEventListener("blur", onBlur, { once: true });
      const { end } = now;
      now.end = () => {
        handle.removeEventListener("blur", onBlur);
        end();
      };
      return;
    }
    if (held.handle !== handle) return;
    if (!isPick && !step && event.key !== "Escape") return;
    event.preventDefault();
    event.stopPropagation();
    if (isPick) return drop();
    if (event.key === "Escape") return cancel();
    if (!step) return;
    const { others, place, board, id } = held;
    const next = stepPlace(
      place,
      step,
      { table: others.table.length, bench: others.bench.length },
      board.canHide(id),
    );
    if (!next) return;
    // Folded, its rows are out of sight: one place, at the end.
    if (!board.isOpen && next.to === "bench") {
      if (place.to === "bench") return;
      next.index = others.bench.length;
    }
    goTo(held, next);
    showPlace(held);
  };

  return { onPointerDown, onKeyDown, release };
}
