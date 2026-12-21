/**
 * Why: the GM's campaign board: the table (order of play, seen by everyone) and the GM's screen (GmScreen: creatures
 * the players do not see yet), with rows dragged by a handle inside and between them.
 * For the drag both lists are one column (see boardOrder), but each is drawn on its own: while a row is held,
 * its own <li> (the slot) is moved in the DOM to where it lands, and the other rows slide there (`useSlide`).
 * Where it lands comes from the pointer and the rows' layout places (transforms ignored), so it cannot swing.
 * A row held over the screen goes behind it; a folded screen takes it at its end.
 * `onAdd` adds a creature at the end of the screen's list; it is scrolled into view but not focused, so the same
 * button can be pressed again.
 * `tableEndRef` is a place at the end of the table and `benchEndRef` one at the end of the screen, for what else
 * lies there (TableBoard portals the GM's materials in).
 * Use in: CampaignPage for the GM. Players get a plain list, without any of this.
 * Keep out: what a row shows (ParticipantRow) and sending the action (callers pass `onPlace`, `onAdd`).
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
import { Eye, EyeOff, GripVertical } from "lucide-react";
import {
  type CSSProperties,
  type ComponentProps,
  type ReactNode,
  type Ref,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { flushSync } from "react-dom";
import {
  BENCH_EDGE,
  type Place,
  beforeByInitiative,
  placeOver,
} from "../boardOrder";
import s from "./GmBoard.module.css";
import { GmScreen, useScreenOpen } from "./GmScreen";
import { placeButtonId } from "./ParticipantRow";
import type { CreatureKind } from "./Portrait";

/** What the board adds to a row; spread it on ParticipantRow. */
export interface BoardRowProps {
  isBenched: boolean;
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

/** The screen's title: the column's border between the lists. */
function BoardScreen({
  elements,
  ...props
}: { elements: Elements } & Omit<
  ComponentProps<typeof GmScreen>,
  "headingRef"
>) {
  const { ref } = useBoardItem(BENCH_EDGE, elements, {
    draggable: true,
    droppable: false,
  });
  return <GmScreen {...props} headingRef={ref} />;
}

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
  if (!list) return { above: 0 };
  const listTop = list.getBoundingClientRect().top;
  const rows = Array.from(list.children).filter(
    (row): row is HTMLElement => row !== held && row instanceof HTMLElement,
  );
  const above = rows.filter(
    (row) => listTop + row.offsetTop + row.offsetHeight / 2 < y,
  ).length;
  return { above };
};

const describePlace = ({ to, position, count }: Place) =>
  to === "table"
    ? `na stole, miejsce ${position} z ${count}`
    : `za ekranem, ukryte przed graczami, miejsce ${position} z ${count}`;

const INSTRUCTIONS =
  "Naciśnij spację, aby podnieść. Strzałkami w górę i w dół wybierz miejsce, także na stole lub za ekranem. Spacja upuszcza, Escape anuluje.";

export function GmBoard({
  table,
  bench,
  inCombat,
  nameOf,
  renderRow,
  onPlace,
  onAdd,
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
  /** Adds a creature to `bench` at once and returns its id. Absent = no room for another one. */
  onAdd?: (kind: CreatureKind) => string;
}) {
  const [drag, setDrag] = useState<{ id: string; overId: string } | null>(null);
  const [open, toggleOpen] = useScreenOpen();
  const [elements] = useState<Elements>(() => new Map());
  const board = useRef<HTMLDivElement>(null);
  const screen = useRef<HTMLDivElement>(null);
  const burstAt = useRef<((box: DOMRect) => void) | null>(null);
  const tableList = useRef<HTMLOListElement>(null);
  const benchList = useRef<HTMLOListElement>(null);
  /** Where the keyboard put the row: an index of the column. */
  const keyed = useRef<number | null>(null);
  const remember = useSlide(elements);

  const benchAll = open ? bench : [];
  const order = [
    ...table.map((p) => p.id),
    BENCH_EDGE,
    ...benchAll.map((p) => p.id),
  ].join("\n");
  // The same array until the order changes.
  const column = useMemo(() => order.split("\n"), [order]);

  const find = (id: UniqueIdentifier) =>
    [...table, ...bench].find((p) => p.id === id);
  /** How many items of the column the row may take the place of: a player's character stays on the table. */
  const allowedFor = (id: UniqueIdentifier) =>
    find(id)?.kind === "character" ? table.length : column.length;

  // Undefined also when somebody removed the dragged creature: the drop does nothing.
  const dragged = drag ? find(drag.id) : undefined;
  const place = drag && placeOver(column, drag.id, drag.overId);
  const fromBench = !!dragged && bench.includes(dragged);
  const changesList =
    dragged && place && place.to !== (fromBench ? "bench" : "table");
  const joining = changesList ? place.to : null;

  /** The column index the held row takes, from where the pointer is. */
  const indexAt = (id: string, y: number) => {
    const held = elements.get(id);
    const othersOnTable = table.filter((p) => p.id !== id).length;
    const panel = screen.current?.getBoundingClientRect();
    const overScreen =
      find(id)?.kind !== "character" && !!panel && y >= panel.top;
    if (!overScreen)
      return Math.min(
        rowsAbove(tableList.current, held, y).above,
        othersOnTable,
      );
    // Folded, its rows are out of sight: a row dropped on it goes to the end.
    return (
      othersOnTable +
      1 +
      (open ? rowsAbove(benchList.current, held, y).above : 0)
    );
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

  // A creature just added or just hidden: into view, with sparks along its row.
  const [added, setAdded] = useState<string>();
  useEffect(() => {
    const item = added && elements.get(added);
    if (!item) return;
    item.scrollIntoView({ block: "nearest" });
    burstAt.current?.(item.getBoundingClientRect());
  }, [added, elements]);

  const togglePlace = (participant: Participant, isBenched: boolean) => {
    remember();
    flushSync(() =>
      onPlace(
        participant.id,
        isBenched ? "table" : "bench",
        isBenched && inCombat ? beforeByInitiative(table, participant) : null,
      ),
    );
    setAdded(isBenched ? undefined : participant.id);
    // The row is a new element in the other list: keep the focus on its button.
    document
      .getElementById(placeButtonId(participant.id))
      ?.focus({ preventScroll: true });
  };

  // The lists as they look now: while a row is held, its slot stands where it lands.
  const shownTable = table.filter((p) => p !== dragged);
  // Drawn also when folded: they ride down behind the shutting doors.
  const shownBench = bench.filter((p) => p !== dragged);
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
        name={nameOf(participant)}
        renderRow={renderRow}
        isBenched={isBenched}
        onTogglePlace={
          participant.kind === "character"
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
          if (to?.to === "bench" && !fromBench) setAdded(id);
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
        <BoardScreen
          elements={elements}
          open={open}
          onToggle={toggleOpen}
          count={bench.length}
          isTarget={joining === "bench"}
          board={board}
          screenRef={screen}
          burstAt={burstAt}
          onAdd={onAdd && ((kind) => setAdded(onAdd(kind)))}
          side={
            benchEndRef ? (
              <div ref={benchEndRef} className={s.benchEnd} />
            ) : undefined
          }
        >
          <ol ref={benchList} className={s.list} aria-label="Za ekranem">
            {rows(shownBench, true)}
          </ol>
          {shownBench.length ? null : (
            <p className={s.empty}>
              Pusto za parawanem. Dodaj istoty z lewej albo przeciągnij tu kogoś
              ze stołu.
            </p>
          )}
        </BoardScreen>
      </SortableContext>
      <DragOverlay
        className={s.overlay}
        dropAnimation={lessMotion() ? null : DROP}
      >
        {dragged && place ? (
          <div
            className={s.lifted}
            data-surface={place.to === "bench" ? "night" : undefined}
            inert
          >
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
