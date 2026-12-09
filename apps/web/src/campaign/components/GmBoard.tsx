/**
 * Why: the GM's campaign board: the table (order of play, seen by everyone) and under it the bench ("Pod
 * stołem": creatures the players do not see yet), with rows dragged by a handle inside and between them.
 * Both lists are one sortable column (see boardOrder). Nothing changes in the DOM until the drop: the other
 * rows only slide, and the dragged row's own <li> is the slot that shows where it lands.
 * The bench always ends with the template: an empty creature that becomes a real one when the GM fills
 * something in. It is not in the column: nothing can be dragged below it.
 * The bench is a panel with the edge as its heading: `tableEndRef` is a place at the end of the table (above the panel)
 * and `benchEndRef` one at the end of the panel, for what else lies there (TableBoard portals the GM's materials in).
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
import {
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import type { Participant } from "@wrpg/campaign";
import { Eye, EyeOff, GripVertical } from "lucide-react";
import {
  type CSSProperties,
  type ReactNode,
  type Ref,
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
  nearestSlot,
  placeOver,
  slotTop,
} from "../boardOrder";
import s from "./GmBoard.module.css";
import { placeButtonId } from "./ParticipantRow";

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

const useBoardItem = (
  id: string,
  disabled?: { draggable: boolean; droppable: boolean },
) => {
  const sortable = useSortable({
    id,
    disabled,
    attributes: { roleDescription: "uchwyt do przenoszenia" },
    transition: lessMotion() ? null : SLIDE,
    // The slide after a drop is `useSlide`.
    animateLayoutChanges: () => false,
  });
  const style: CSSProperties = {
    transform: CSS.Translate.toString(sortable.transform),
    transition: sortable.transition,
  };
  return { ...sortable, style };
};

function BoardRow({
  participant,
  name,
  renderRow,
  ...row
}: {
  participant: Participant;
  name: string;
  renderRow: RenderRow;
  isBenched: boolean;
  isTemplate?: boolean;
  onTogglePlace?: () => void;
}) {
  const isTemplate = row.isTemplate ?? false;
  const item = useBoardItem(participant.id, {
    draggable: isTemplate,
    droppable: isTemplate,
  });
  return renderRow(participant, {
    ...row,
    ref: item.setNodeRef,
    style: item.style,
    className: cx(s.item, item.isDragging && s.slot),
    handle: isTemplate ? null : (
      <Handle
        name={name}
        ref={item.setActivatorNodeRef}
        {...item.attributes}
        {...item.listeners}
      />
    ),
  });
}

/** The title of the bench is an item of the column: rows that change their list pass it, and it slides. */
function BenchEdge({
  isTarget,
  tableEndRef,
}: { isTarget: boolean; tableEndRef?: Ref<HTMLDivElement> }) {
  const { setNodeRef, style } = useBoardItem(BENCH_EDGE, {
    draggable: true,
    droppable: false,
  });
  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cx(s.item, s.edge)}
      data-target={isTarget || undefined}
    >
      {tableEndRef ? <div ref={tableEndRef} className={s.tableEnd} /> : null}
      <div className={s.edgeHead}>
        <EyeOff size={18} aria-hidden />
        <h2 className={s.title}>Pod stołem</h2>
        <span className={s.note}>Gracze tego nie widzą</span>
      </div>
    </div>
  );
}

/**
 * Moves the rows to their new places visibly. Call `remember` just before a change of the order: after it
 * every item slides from where it was seen. dnd-kit only does this while a row is held; when the drag ends it
 * removes the transforms at once, also of rows that were still on their way.
 */
const useSlide = (column: readonly string[]) => {
  const board = useRef<HTMLDivElement>(null);
  const seen = useRef<Map<string, number> | null>(null);
  // The items are in the DOM in the order of the column, and the template after them.
  const tops = () =>
    Array.from(
      board.current?.querySelectorAll<HTMLElement>(`.${s.item}`) ?? [],
      (item, i) =>
        [
          column[i] ?? "template",
          item,
          item.getBoundingClientRect().top,
        ] as const,
    );
  useLayoutEffect(() => {
    const before = seen.current;
    seen.current = null;
    if (!before || lessMotion()) return;
    for (const [id, item, top] of tops()) {
      const from = (before.get(id) ?? top) - top;
      if (Math.abs(from) > 1)
        item.animate(
          [{ transform: `translateY(${from}px)` }, { transform: "none" }],
          SLIDE,
        );
    }
  });
  const remember = (exceptId?: string) => {
    seen.current = new Map(
      tops().flatMap(([id, , top]) => (id === exceptId ? [] : [[id, top]])),
    );
  };
  return { board, remember };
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
}) {
  const [drag, setDrag] = useState<{ id: string; overId: string } | null>(null);
  const order = [
    ...table.map((p) => p.id),
    BENCH_EDGE,
    ...bench.map((p) => p.id),
  ].join("\n");
  // The same array until the order changes: dnd-kit does not slide the rows when it gets a new one.
  const column = useMemo(() => order.split("\n"), [order]);
  const { board, remember } = useSlide(column);

  const find = (id: UniqueIdentifier) =>
    [...table, ...bench].find((p) => p.id === id);
  /** How many items of the column the row may take the place of: a player's character stays on the table. */
  const allowedFor = (id: UniqueIdentifier) =>
    find(id)?.kind === "character" ? table.length : column.length;

  // Undefined also when somebody removed the dragged creature: the rows close the gap, the drop does nothing.
  const dragged = drag ? find(drag.id) : undefined;
  const place = drag && placeOver(column, drag.id, drag.overId);
  const changesList =
    dragged &&
    place &&
    place.to !== (bench.includes(dragged) ? "bench" : "table");
  const joining = changesList ? place.to : null;

  const detect: CollisionDetection = ({
    active,
    collisionRect,
    droppableRects,
  }) => {
    const from = column.indexOf(String(active.id));
    const boxes = column.flatMap((id) => droppableRects.get(id) ?? []);
    // A row that has just arrived is not measured yet.
    if (from < 0 || boxes.length < column.length) return [];
    const to = nearestSlot(
      boxes,
      from,
      collisionRect.top,
      allowedFor(active.id),
    );
    return [{ id: column[to] }];
  };

  const nextSlot: KeyboardCoordinateGetter = (
    event,
    { context: { active, over, collisionRect, droppableRects } },
  ) => {
    const step = { ArrowUp: -1, ArrowDown: 1 }[event.code];
    if (!step || !active || !over || !collisionRect) return;
    event.preventDefault();
    const from = column.indexOf(String(active.id));
    const to = column.indexOf(String(over.id)) + step;
    const boxes = column.flatMap((id) => droppableRects.get(id) ?? []);
    if (from < 0 || to < 0 || to >= allowedFor(active.id) || !boxes[to]) return;
    return { x: collisionRect.left, y: slotTop(boxes, from, to) };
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

  const rows = (list: Participant[], isBenched: boolean) =>
    list.map((participant) => (
      <BoardRow
        key={participant.id}
        participant={participant}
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

  const benchRows = rows(bench, true);
  // In the same array as the real rows, so React keeps its element, and the GM's focus in it, when it joins them.
  if (template)
    benchRows.push(
      <BoardRow
        key={template.id}
        participant={template}
        name=""
        renderRow={renderRow}
        isBenched
        isTemplate
      />,
    );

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
      onDragStart={({ active }) =>
        setDrag({ id: String(active.id), overId: String(active.id) })
      }
      onDragOver={({ active, over }) =>
        setDrag({
          id: String(active.id),
          overId: String(over?.id ?? active.id),
        })
      }
      onDragCancel={({ active }) => {
        remember(String(active.id));
        setDrag(null);
      }}
      onDragEnd={({ active, over }) => {
        const id = String(active.id);
        remember(id);
        setDrag(null);
        const to = over && placeOver(column, id, String(over.id));
        if (to && over.id !== id) onPlace(id, to.to, to.beforeId);
      }}
    >
      <div ref={board} className={s.board}>
        <SortableContext items={column} strategy={verticalListSortingStrategy}>
          <ol className={s.list} aria-label="Kolejność">
            {rows(table, false)}
          </ol>
          <BenchEdge isTarget={joining === "bench"} tableEndRef={tableEndRef} />
          <div className={s.underBody}>
            <ol className={s.list} aria-label="Pod stołem">
              {benchRows}
            </ol>
            {benchEndRef ? (
              <div ref={benchEndRef} className={s.benchEnd} />
            ) : null}
          </div>
        </SortableContext>
      </div>
      {/* Outside the board: its size container would capture `position: fixed`. */}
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
