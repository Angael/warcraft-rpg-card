/**
 * Why: the GM's campaign board: the table (order of play, seen by everyone) and the GM's screen (GmScreen: creatures
 * the players do not see yet), with rows dragged by a handle inside and between them.
 * React draws only the order. A held row is moved on the DOM (rowDrag), and every change of the order, whoever made
 * it, slides the rows to their new places (OrderMotion).
 * `onAdd` adds a creature at the end of the screen's list; it is scrolled into view but not focused, so the same
 * button can be pressed again.
 * `tableEndRef` is a place at the end of the table (beside the rows on a wide screen) and `benchEndRef` one on the screen, for what else lies there
 * (TableBoard portals the GM's materials in).
 * Use in: CampaignPage for the GM. Players get a plain list, without any of this.
 * Keep out: what a row shows (ParticipantRow) and sending the action (callers pass `onPlace`, `onAdd`).
 */
import { PlainButton } from "@/ui";
import type { Participant } from "@wrpg/campaign";
import { GripVertical } from "lucide-react";
import {
  type CSSProperties,
  Component,
  type ReactNode,
  type Ref,
  useId,
  useMemo,
  useRef,
} from "react";
import { flushSync } from "react-dom";
import type { BoardList } from "../boardOrder";
import s from "./GmBoard.module.css";
import { GmScreen, useScreenOpen } from "./GmScreen";
import type { CreatureKind } from "./Portrait";
import { type DragBoard, type Told, createRowDrag } from "./rowDrag";
import { type SeenRows, rowsOf, seeRows, slideRows } from "./rowMotion";

/** What the board adds to a row; spread it on ParticipantRow. */
export interface BoardRowProps {
  isBenched: boolean;
  handle: ReactNode;
  ref?: Ref<HTMLLIElement>;
  className?: string;
  style?: CSSProperties;
}

/** Slides the rows whenever `order` changes. A class: only `getSnapshotBeforeUpdate` sees the rows where they were. */
class OrderMotion extends Component<{
  order: string;
  see: () => SeenRows;
  /** The new order is drawn: show it. */
  onDrawn: (before: SeenRows) => void;
  children: ReactNode;
}> {
  override getSnapshotBeforeUpdate({ order }: { order: string }) {
    return order === this.props.order ? null : this.props.see();
  }
  override componentDidUpdate(
    _props: unknown,
    _state: unknown,
    before: SeenRows | null,
  ) {
    if (before) this.props.onDrawn(before);
  }
  override render() {
    return this.props.children;
  }
}

const describe = ({ to, index, count }: Told) =>
  to === "table"
    ? `na stole, miejsce ${index + 1} z ${count}`
    : `za zasłoną, ukryte przed graczami, miejsce ${index + 1} z ${count}`;
const TOLD = {
  lift: "Podniesiono. ",
  move: "",
  drop: "Upuszczono. ",
  cancel: "Anulowano. ",
};

const INSTRUCTIONS =
  "Naciśnij spację, aby podnieść. Strzałkami w górę i w dół wybierz miejsce, także na stole lub za zasłoną. Spacja upuszcza, Escape anuluje.";

/** What scrolls a list: its leaf, or on a narrow screen all the leaves together. */
const scrollerOf = (list: HTMLElement): HTMLElement => {
  let area = list.parentElement;
  while (area && getComputedStyle(area).overflowY !== "auto")
    area = area.parentElement;
  return area ?? list;
};

/** One of the two lists, with the mark of where a held row lands. */
function Lane({
  label,
  listRef,
  slotRef,
  children,
}: {
  label: string;
  listRef: Ref<HTMLOListElement>;
  slotRef: Ref<HTMLDivElement>;
  children: ReactNode;
}) {
  return (
    <div className={s.lane}>
      <div ref={slotRef} className={s.slot} aria-hidden />
      <ol
        ref={listRef}
        className={s.list}
        aria-label={label}
        data-surface="day"
      >
        {children}
      </ol>
    </div>
  );
}

export function GmBoard({
  table,
  bench,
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
  nameOf: (participant: Participant) => string;
  renderRow: (participant: Participant, row: BoardRowProps) => ReactNode;
  /** Must change `table` and `bench` at once, or the dropped row goes back for a moment. */
  onPlace: (
    participantId: string,
    to: BoardList,
    beforeId: string | null,
  ) => void;
  /** Adds a creature to `bench` at once and returns its id. Absent = no room for another one. */
  onAdd?: (kind: CreatureKind) => string;
}) {
  const [open, setOpen] = useScreenOpen();
  const instructions = useId();
  const board = useRef<HTMLDivElement>(null);
  const screen = useRef<HTMLDivElement>(null);
  const tableList = useRef<HTMLOListElement>(null);
  const tableSlot = useRef<HTMLDivElement>(null);
  const tableTail = useRef<HTMLDivElement>(null);
  const benchList = useRef<HTMLOListElement>(null);
  const benchSlot = useRef<HTMLDivElement>(null);
  const spoken = useRef<HTMLOutputElement>(null);

  /** What lies on the table, when it is under the rows and moves with their end. On a wide screen it is beside them. */
  const tailUnder = () => {
    const tail = tableTail.current;
    return tail && getComputedStyle(tail).position !== "sticky" ? tail : null;
  };
  const find = (id: string) => [...table, ...bench].find((p) => p.id === id);

  /** What a drag works on, read when it starts. */
  const readBoard = (): DragBoard | null =>
    tableList.current &&
    tableSlot.current &&
    benchList.current &&
    benchSlot.current &&
    screen.current && {
      lanes: {
        table: {
          list: tableList.current,
          slot: tableSlot.current,
          tail: tailUnder(),
        },
        bench: { list: benchList.current, slot: benchSlot.current, tail: null },
      },
      scroller: scrollerOf(benchList.current),
      screen: screen.current,
      isOpen: open,
      // A player's character stays on the table.
      canHide: (id) => find(id)?.kind !== "character",
      tell: (event, place) => {
        const participant = find(place.id);
        if (participant && spoken.current)
          spoken.current.textContent = `${TOLD[event]}${nameOf(participant)}: ${describe(place)}`;
      },
      onDrop: (id, to, beforeId) => {
        const hadFocus = !!document.activeElement?.closest(
          `[data-row="${id}"]`,
        );
        flushSync(() => onPlace(id, to, beforeId));
        // In the other list it is a new element.
        if (hadFocus)
          document
            .querySelector<HTMLElement>(`[data-row="${id}"] [data-handle]`)
            ?.focus({ preventScroll: true });
      },
    };
  const latest = useRef(readBoard);
  latest.current = readBoard;
  // A memo, not a state: a hot update makes it again. A state would keep the class names of the styles it replaced.
  const drag = useMemo(() => createRowDrag(() => latest.current()), []);

  const see = () =>
    seeRows(
      [tableList.current, benchList.current].filter((list) => list !== null),
      tailUnder(),
    );
  const onDrawn = (before: SeenRows) => {
    const held = drag.release();
    // A creature that came behind the screen: into view, if it is not the one dropped where the GM looks.
    const area = benchList.current && scrollerOf(benchList.current);
    const came = benchList.current
      ? rowsOf(benchList.current)
          .filter(({ dataset }) => before.get(dataset.row ?? "")?.list !== 1)
          .at(-1)
      : undefined;
    if (area && came) {
      const over = came.getBoundingClientRect();
      const view = area.getBoundingClientRect();
      if (over.bottom > view.bottom - 12)
        area.scrollTop += over.bottom - view.bottom + 12;
      else if (over.top < view.top) area.scrollTop += over.top - view.top - 12;
    }
    slideRows(before, see(), held);
  };

  const rows = (list: Participant[], isBenched: boolean) =>
    list.map((participant) =>
      renderRow(participant, {
        isBenched,
        className: s.item,
        handle: (
          <PlainButton
            className={s.handle}
            data-handle
            aria-label={`Przenieś: ${nameOf(participant)}`}
            aria-roledescription="uchwyt do przenoszenia"
            aria-describedby={instructions}
            onPointerDown={(event) =>
              drag.onPointerDown(event.nativeEvent, event.currentTarget)
            }
            onKeyDown={(event) =>
              drag.onKeyDown(event.nativeEvent, event.currentTarget)
            }
          >
            <GripVertical size={16} />
          </PlainButton>
        ),
      }),
    );

  const ids = (list: Participant[]) => list.map(({ id }) => id).join(" ");

  return (
    <OrderMotion
      order={`${ids(table)} | ${ids(bench)}`}
      see={see}
      onDrawn={onDrawn}
    >
      <div ref={board} className={s.board} data-gm-board>
        <div className={s.table}>
          <Lane label="Kolejność" listRef={tableList} slotRef={tableSlot}>
            {rows(table, false)}
          </Lane>
        </div>
        <div ref={tableTail} className={s.tail}>
          {tableEndRef ? (
            <div ref={tableEndRef} className={s.tableEnd} />
          ) : null}
        </div>
        <p id={instructions} hidden>
          {INSTRUCTIONS}
        </p>
        <output ref={spoken} className={s.spoken} />
      </div>
      <GmScreen
        open={open}
        onOpenChange={setOpen}
        board={board}
        screenRef={screen}
        onAdd={onAdd}
        side={benchEndRef ? <div ref={benchEndRef} /> : undefined}
      >
        <Lane label="Za zasłoną" listRef={benchList} slotRef={benchSlot}>
          {rows(bench, true)}
        </Lane>
        {bench.length ? null : (
          <p className={s.empty}>Nikt się tu nie ukrywa</p>
        )}
      </GmScreen>
    </OrderMotion>
  );
}
