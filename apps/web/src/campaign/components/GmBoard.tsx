/**
 * Why: the GM's campaign board: the table (order of play, seen by everyone) and the bench ("Pod stołem":
 * creatures the players do not see yet), with rows dragged by a handle inside and between them.
 * For the drag both lists are one column (see boardOrder), but each is drawn on its own: while a row is held,
 * its own <li> (the slot) is moved in the DOM to where it lands, and the other rows slide there (`useSlide`).
 * Where it lands comes from the pointer and the rows' layout places (transforms ignored), so it cannot swing.
 * The bench is a drawer fixed to the bottom of the screen (portalled to <body>, lined up with the board), with
 * its title as the handle: a click opens or closes it (remembered in this browser), its body scrolls on its own.
 * A row held over the drawer goes to the bench; a closed drawer takes it at its end.
 * The bench always ends with the template: an empty creature that becomes a real one when the GM fills
 * something in or starts dragging it (`onTemplateDrag`). Nothing else can be dragged below it.
 * `tableEndRef` is a place at the end of the table and `benchEndRef` one at the end of the drawer, for what else
 * lies there (TableBoard portals the GM's materials in).
 * Use in: CampaignPage for the GM. Players get a plain list, without any of this.
 * Keep out: what a row shows (ParticipantRow) and sending the action (callers pass `onPlace`).
 */
import { PlainButton, type PlainButtonProps, cx } from "@/ui";
import {
  type Announcements,
  type CollisionDetection,
  DndContext,
  DragOverlay,
  type DropAnimation,
  type KeyboardCoordinateGetter,
  KeyboardSensor,
  type Modifier,
  PointerSensor,
  type UniqueIdentifier,
  defaultDropAnimationSideEffects,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { SortableContext, useSortable } from "@dnd-kit/sortable";
import type { Participant } from "@wrpg/campaign";
import { ChevronDown, Eye, EyeOff, GripVertical } from "lucide-react";
import {
  type CSSProperties,
  type ReactNode,
  type Ref,
  type RefObject,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { createPortal, flushSync } from "react-dom";
import {
  BENCH_EDGE,
  type Place,
  beforeByInitiative,
  placeOver,
} from "../boardOrder";
import s from "./GmBoard.module.css";
import { TEMPLATE_NAME, placeButtonId } from "./ParticipantRow";

/** What the board adds to a row; spread it on ParticipantRow. */
export interface BoardRowProps {
  isBenched: boolean;
  isTemplate?: boolean;
  handle: ReactNode;
  /** Creatures only: shows it to the players or hides it, without dragging. */
  onTogglePlace?: () => void;
  ref?: Ref<HTMLLIElement>;
  className?: string;
  style?: CSSProperties;
}

type RenderRow = (participant: Participant, row: BoardRowProps) => ReactNode;
type Elements = Map<string, HTMLElement>;

const SLIDE = { duration: 220, easing: "cubic-bezier(0.2, 0.7, 0.3, 1)" };
const lessMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const DROP: DropAnimation = {
  ...SLIDE,
  // Until the row arrives its place stays a slot, and the row in the air puts its shadow and hint away.
  sideEffects: defaultDropAnimationSideEffects({
    className: { active: s.slot, dragOverlay: s.landing },
  }),
};

const verticalOnly: Modifier = ({ transform }) => ({ ...transform, x: 0 });
/** The rows are moved in the DOM, never by dnd-kit's transforms. */
const noShift = () => null;

function Handle({ name, ...props }: PlainButtonProps & { name: string }) {
  return (
    <PlainButton
      {...props}
      className={s.handle}
      aria-label={`Przenieś: ${name}`}
    >
      <GripVertical size={16} />
    </PlainButton>
  );
}

/** A sortable item whose element is also kept in `elements`, for the slide and the layout places. */
const useBoardItem = (
  id: string,
  elements: Elements,
  disabled?: { draggable: boolean; droppable: boolean },
) => {
  const sortable = useSortable({
    id,
    disabled,
    attributes: { roleDescription: "uchwyt do przenoszenia" },
    animateLayoutChanges: () => false,
  });
  const ref = (element: HTMLElement | null) => {
    sortable.setNodeRef(element);
    if (element) elements.set(id, element);
    else if (elements.get(id) && !elements.get(id)?.isConnected)
      elements.delete(id);
  };
  return { ...sortable, ref };
};

function BoardRow({
  participant,
  name,
  renderRow,
  elements,
  ...row
}: {
  participant: Participant;
  name: string;
  renderRow: RenderRow;
  elements: Elements;
  isBenched: boolean;
  isTemplate?: boolean;
  onTogglePlace?: () => void;
}) {
  const item = useBoardItem(participant.id, elements);
  return renderRow(participant, {
    ...row,
    ref: item.ref,
    className: cx(s.item, item.isDragging && s.slot),
    handle: (
      <Handle
        name={name}
        ref={item.setActivatorNodeRef}
        {...item.attributes}
        {...item.listeners}
      />
    ),
  });
}

/** The title of the bench: the drawer's handle, and the column's border between the lists. */
function BenchEdge({
  elements,
  isTarget,
  open,
  count,
  onToggle,
}: {
  elements: Elements;
  isTarget: boolean;
  open: boolean;
  count: number;
  onToggle: () => void;
}) {
  const { ref } = useBoardItem(BENCH_EDGE, elements, {
    draggable: true,
    droppable: false,
  });
  return (
    <h2 ref={ref} className={s.heading} data-target={isTarget || undefined}>
      <PlainButton
        className={s.edgeHead}
        aria-expanded={open}
        onClick={onToggle}
      >
        <EyeOff size={18} aria-hidden />
        <span className={s.title}>Pod stołem</span>
        <span className={s.note}>
          {count ? `${count} · ` : ""}Gracze tego nie widzą
        </span>
        <ChevronDown size={18} className={s.chevron} aria-hidden />
      </PlainButton>
    </h2>
  );
}

const OPEN_KEY = "wrpg:gm-bench-open";
const readOpen = () => {
  try {
    return localStorage.getItem(OPEN_KEY) !== "0";
  } catch {
    return true;
  }
};
const useDrawerOpen = () => {
  const [open, setOpen] = useState(readOpen);
  const toggle = () => {
    setOpen(!open);
    try {
      localStorage.setItem(OPEN_KEY, open ? "0" : "1");
    } catch {
      // Not remembered: it still opens and closes.
    }
  };
  return [open, toggle] as const;
};

/** Lines the fixed drawer up with the board (and above a bottom tab bar), and keeps room under the board for it, so nothing stays hidden. */
const useDrawerFrame = (
  board: RefObject<HTMLDivElement | null>,
  drawer: RefObject<HTMLDivElement | null>,
) => {
  useLayoutEffect(() => {
    const fit = () => {
      const area = board.current;
      const panel = drawer.current;
      if (!area || !panel) return;
      const { left, width } = area.getBoundingClientRect();
      // Above the phone's tab bar, when there is one.
      const bar = document.querySelector("[data-bottom-bar]");
      panel.style.left = `${left}px`;
      panel.style.width = `${width}px`;
      panel.style.bottom = `${bar ? bar.getBoundingClientRect().height : 0}px`;
      area.style.paddingBottom = `${panel.offsetHeight + 24}px`;
    };
    fit();
    const observer = new ResizeObserver(fit);
    if (board.current) observer.observe(board.current);
    if (drawer.current) observer.observe(drawer.current);
    window.addEventListener("resize", fit);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", fit);
    };
  }, [board, drawer]);
};

/**
 * Moves the rows to their new places visibly. Call `remember` just before a change of the order: after it
 * every item slides from where it was seen, also into the other list.
 */
const useSlide = (elements: Elements) => {
  const seen = useRef<Map<string, number> | null>(null);
  const tops = () =>
    Array.from(elements)
      .filter(([, item]) => item.isConnected)
      .map(
        ([id, item]) => [id, item, item.getBoundingClientRect().top] as const,
      );
  useLayoutEffect(() => {
    const before = seen.current;
    seen.current = null;
    if (!before || lessMotion()) return;
    for (const [id, item, top] of tops()) {
      if (id === BENCH_EDGE) continue;
      const from = (before.get(id) ?? top) - top;
      if (Math.abs(from) > 1)
        item.animate(
          [{ transform: `translateY(${from}px)` }, { transform: "none" }],
          SLIDE,
        );
    }
  });
  return (exceptId?: string) => {
    seen.current = new Map(
      tops().flatMap(([id, , top]) => (id === exceptId ? [] : [[id, top]])),
    );
  };
};

/** How many of a list's rows, the held one left out, lie above `y`, by their layout places (no transforms). */
const rowsAbove = (
  list: HTMLElement | null,
  held: Element | undefined,
  y: number,
) => {
  if (!list) return { above: 0, count: 0 };
  const listTop = list.getBoundingClientRect().top;
  const rows = Array.from(list.children).filter(
    (row): row is HTMLElement => row !== held && row instanceof HTMLElement,
  );
  const above = rows.filter(
    (row) => listTop + row.offsetTop + row.offsetHeight / 2 < y,
  ).length;
  return { above, count: rows.length };
};

const describePlace = ({ to, position, count }: Place) =>
  to === "table"
    ? `na stole, miejsce ${position} z ${count}`
    : `pod stołem, ukryte przed graczami, miejsce ${position} z ${count}`;

const INSTRUCTIONS =
  "Naciśnij spację, aby podnieść. Strzałkami w górę i w dół wybierz miejsce, także na stole lub pod stołem. Spacja upuszcza, Escape anuluje.";

export function GmBoard({
  table,
  bench,
  inCombat,
  nameOf,
  renderRow,
  onPlace,
  template,
  onTemplateDrag,
  tableEndRef,
  benchEndRef,
}: {
  tableEndRef?: Ref<HTMLDivElement>;
  benchEndRef?: Ref<HTMLDivElement>;
  table: Participant[];
  bench: Participant[];
  inCombat: boolean;
  nameOf: (participant: Participant) => string;
  renderRow: RenderRow;
  /** Must change `table` and `bench` at once, or the dropped row jumps back for a moment. */
  onPlace: (
    participantId: string,
    to: Place["to"],
    beforeId: string | null,
  ) => void;
  /** The empty creature. When filled in, it must come back in `bench` with the same id. */
  template: Participant | null;
  /** The GM started dragging the template: it must come back in `bench` with the same id. */
  onTemplateDrag?: () => void;
}) {
  const [drag, setDrag] = useState<{ id: string; overId: string } | null>(null);
  const [open, toggleOpen] = useDrawerOpen();
  const [elements] = useState<Elements>(() => new Map());
  const board = useRef<HTMLDivElement>(null);
  const drawer = useRef<HTMLDivElement>(null);
  const tableList = useRef<HTMLOListElement>(null);
  const benchList = useRef<HTMLOListElement>(null);
  /** Where the keyboard put the row: an index of the column. */
  const keyed = useRef<number | null>(null);
  useDrawerFrame(board, drawer);
  const remember = useSlide(elements);

  const benchAll = open && template ? [...bench, template] : open ? bench : [];
  const order = [
    ...table.map((p) => p.id),
    BENCH_EDGE,
    ...benchAll.map((p) => p.id),
  ].join("\n");
  // The same array until the order changes.
  const column = useMemo(() => order.split("\n"), [order]);

  const find = (id: UniqueIdentifier) =>
    [...table, ...bench, ...(template ? [template] : [])].find(
      (p) => p.id === id,
    );
  /** How many items of the column the row may take the place of: a player's character stays on the table, and
   * only the template itself may take the template's place. */
  const allowedFor = (id: UniqueIdentifier) =>
    find(id)?.kind === "character"
      ? table.length
      : column.length - (template && id !== template.id && open ? 1 : 0);

  // Undefined also when somebody removed the dragged creature: the drop does nothing.
  const dragged = drag ? find(drag.id) : undefined;
  const place = drag && placeOver(column, drag.id, drag.overId);
  const fromBench =
    !!dragged && (bench.includes(dragged) || dragged === template);
  const changesList =
    dragged && place && place.to !== (fromBench ? "bench" : "table");
  const joining = changesList ? place.to : null;

  /** The column index the held row takes, from where the pointer is. */
  const indexAt = (id: string, y: number) => {
    const held = elements.get(id);
    const othersOnTable = table.filter((p) => p.id !== id).length;
    const panel = drawer.current?.getBoundingClientRect();
    const overDrawer =
      find(id)?.kind !== "character" && !!panel && y >= panel.top;
    if (!overDrawer)
      return Math.min(
        rowsAbove(tableList.current, held, y).above,
        othersOnTable,
      );
    const { above, count } = rowsAbove(benchList.current, held, y);
    const last = template && open && id !== template.id ? count - 1 : count;
    return othersOnTable + 1 + Math.max(0, Math.min(above, last));
  };

  const detect: CollisionDetection = ({ active, pointerCoordinates }) => {
    const id = String(active.id);
    if (!column.includes(id)) return [];
    const to =
      keyed.current ??
      (pointerCoordinates
        ? indexAt(id, pointerCoordinates.y)
        : column.indexOf(id));
    return column[to] ? [{ id: column[to] }] : [];
  };

  const nextSlot: KeyboardCoordinateGetter = (
    event,
    { active, context: { collisionRect }, currentCoordinates },
  ) => {
    const step = { ArrowUp: -1, ArrowDown: 1 }[event.code];
    if (!step || !active || !collisionRect) return;
    event.preventDefault();
    const id = String(active);
    const now = keyed.current ?? column.indexOf(id);
    const to = now + step;
    if (now < 0 || to < 0 || to >= allowedFor(id)) return;
    keyed.current = to;
    // The row in the air follows its slot: the top of the item it passes, or so its bottom meets that item's.
    const passed = elements.get(column[to === column.indexOf(id) ? now : to]);
    const box = passed?.getBoundingClientRect();
    const top = box
      ? step < 0
        ? box.top
        : box.bottom - collisionRect.height
      : collisionRect.top + step * collisionRect.height;
    return {
      x: currentCoordinates.x,
      y: currentCoordinates.y + top - collisionRect.top,
    };
  };

  const sensors = useSensors(
    // Also touch: the handle has `touch-action: none`.
    useSensor(PointerSensor, { activationConstraint: { distance: 4 } }),
    useSensor(KeyboardSensor, { coordinateGetter: nextSlot }),
  );

  const announce = (
    what: string,
    id: UniqueIdentifier,
    overId: UniqueIdentifier = id,
  ) => {
    const participant = find(id);
    const at = placeOver(column, String(id), String(overId));
    return participant && at
      ? `${what}${nameOf(participant)}: ${describePlace(at)}`
      : undefined;
  };
  const announcements: Announcements = {
    onDragStart: ({ active }) => announce("Podniesiono. ", active.id),
    // The first one comes with the start and would silence it.
    onDragOver: ({ active, over }) =>
      over?.id === (drag?.overId ?? active.id)
        ? undefined
        : announce("", active.id, over?.id),
    onDragEnd: ({ active, over }) =>
      announce("Upuszczono. ", active.id, over?.id),
    onDragCancel: ({ active }) => announce("Anulowano. ", active.id),
  };

  const togglePlace = (participant: Participant, isBenched: boolean) => {
    remember();
    flushSync(() =>
      onPlace(
        participant.id,
        isBenched ? "table" : "bench",
        isBenched && inCombat ? beforeByInitiative(table, participant) : null,
      ),
    );
    // The row is a new element in the other list: keep the focus on its button.
    document
      .getElementById(placeButtonId(participant.id))
      ?.focus({ preventScroll: true });
  };

  // The lists as they look now: while a row is held, its slot stands where it lands.
  const shownTable = table.filter((p) => p !== dragged);
  const shownBench = benchAll.filter((p) => p !== dragged);
  if (dragged && place && (place.to === "table" || open))
    (place.to === "table" ? shownTable : shownBench).splice(
      place.position - 1,
      0,
      dragged,
    );
  else if (dragged && !place)
    (fromBench ? shownBench : shownTable).push(dragged);

  const rows = (list: Participant[], isBenched: boolean) =>
    list.map((participant) => (
      <BoardRow
        key={participant.id}
        participant={participant}
        elements={elements}
        name={participant === template ? TEMPLATE_NAME : nameOf(participant)}
        renderRow={renderRow}
        isBenched={isBenched}
        isTemplate={participant === template || undefined}
        onTogglePlace={
          participant.kind === "character" || participant === template
            ? undefined
            : () => togglePlace(participant, isBenched)
        }
      />
    ));

  const endDrag = (id: string) => {
    keyed.current = null;
    remember(id);
    setDrag(null);
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={detect}
      modifiers={[verticalOnly]}
      autoScroll={{ threshold: { x: 0, y: 0.15 } }}
      accessibility={{
        announcements,
        screenReaderInstructions: { draggable: INSTRUCTIONS },
      }}
      onDragStart={({ active }) => {
        keyed.current = null;
        if (active.id === template?.id) onTemplateDrag?.();
        setDrag({ id: String(active.id), overId: String(active.id) });
      }}
      onDragOver={({ active, over }) => {
        const overId = String(over?.id ?? active.id);
        if (overId === drag?.overId) return;
        remember();
        setDrag({ id: String(active.id), overId });
      }}
      onDragCancel={({ active }) => endDrag(String(active.id))}
      onDragEnd={({ active, over }) => {
        const id = String(active.id);
        const to = over && placeOver(column, id, String(over.id));
        // The slot already stands where the row lands: only the row in the air moves.
        flushSync(() => {
          keyed.current = null;
          setDrag(null);
          if (to && over.id !== id) onPlace(id, to.to, to.beforeId);
        });
      }}
    >
      <SortableContext items={column} strategy={noShift}>
        <div ref={board} className={s.board} data-gm-board>
          <ol ref={tableList} className={s.list} aria-label="Kolejność">
            {rows(shownTable, false)}
          </ol>
          {tableEndRef ? (
            <div ref={tableEndRef} className={s.tableEnd} />
          ) : null}
        </div>
        {createPortal(
          <div ref={drawer} className={s.drawer} data-open={open || undefined}>
            <BenchEdge
              elements={elements}
              isTarget={joining === "bench"}
              open={open}
              count={bench.length}
              onToggle={toggleOpen}
            />
            <div className={s.bodyFrame}>
              {/* Rendered also when closed: TableBoard keeps its portal in it. */}
              <div className={s.underBody} inert={!open}>
                <ol ref={benchList} className={s.list} aria-label="Pod stołem">
                  {rows(shownBench, true)}
                </ol>
                {benchEndRef ? (
                  <div ref={benchEndRef} className={s.benchEnd} />
                ) : null}
              </div>
            </div>
          </div>,
          document.body,
        )}
      </SortableContext>
      <DragOverlay
        className={s.overlay}
        dropAnimation={lessMotion() ? null : DROP}
      >
        {dragged && place ? (
          <div className={s.lifted} inert>
            <ol className={s.list}>
              {renderRow(dragged, {
                isBenched: place.to === "bench",
                className: s.liftedRow,
                handle: <Handle name="" />,
                onTogglePlace:
                  dragged.kind === "character" ? undefined : () => {},
              })}
            </ol>
            {changesList ? (
              <span className={s.hint}>
                {place.to === "table" ? (
                  <Eye size={14} />
                ) : (
                  <EyeOff size={14} />
                )}
                {place.to === "table"
                  ? "Gracze zobaczą"
                  : "Ukryte przed graczami"}
              </span>
            ) : null}
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}
