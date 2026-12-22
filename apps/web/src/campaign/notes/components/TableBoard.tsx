/**
 * Why: the GM's table of materials: what lies on the table (the players see it) and what waits under it. A tile dragged
 * from under the table onto it is shown to the players (a picture with its drawing), dragged back it is hidden again. The
 * eye on every tile does the same by click or keyboard.
 * With `slots` there is no eye (the GM drags; an open thing has a button for it), and the two zones are portaled into places on the GM's board (on the table / in the GM's screen): the
 * DOM is there, the drag context stays this one, apart from the board's own. A tile then needs no aim: anywhere above the
 * screen is the table, anywhere on it is behind it. It is held like a creature's row (rowDrag): the tile itself is in the
 * hand with an eye on its corner, the tiles make room where it would land, and the side it can go to lights up (GmScreen
 * `data-peek`, `data-reveal`, `data-target`), a folded screen opening a crack.
 * Use in: the GM's table page (`compact`: a strip under the table) and the GM's notes overview. Keep out: what an edit
 * does (callers pass `onShare`, which sends a `share` NoteEdit) and what players get (`notesForPlayers`).
 */
import { Text, Title, cx } from "@/ui";
import {
  DndContext,
  type DragEndEvent,
  DragOverlay,
  type DropAnimation,
  MouseSensor,
  TouchSensor,
  defaultDropAnimationSideEffects,
  pointerWithin,
  useDroppable,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { type CampaignNote, notesForPlayers } from "@wrpg/campaign";
import { Eye, EyeOff, Plus } from "lucide-react";
import { type ReactNode, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router";
import { createHeldMark, tellHeldMark } from "../../components/heldMark";
import { lessMotion } from "../../components/rowMotion";
import { HandoutGallery } from "./HandoutGallery";
import panel from "./MaterialsPanel.module.css";
import s from "./TableBoard.module.css";

type Zone = "on" | "under";

/** Lands like a creature's card (rowMotion): it flies to its place, which appears when it arrives. */
const LAND: DropAnimation = {
  duration: 240,
  easing: "cubic-bezier(0.2, 0.8, 0.2, 1)",
  sideEffects: defaultDropAnimationSideEffects({
    styles: { active: { opacity: "0" } },
  }),
};

/** The held tile's eye (heldMark). */
function Mark({ to }: { to: Zone | null }) {
  const place = useRef<HTMLSpanElement>(null);
  const [mark] = useState(createHeldMark);
  useLayoutEffect(() => {
    place.current?.append(mark);
    tellHeldMark(mark, to && (to === "on" ? "table" : "screen"));
  }, [mark, to]);
  return <span ref={place} />;
}

/** Pictures, files and notes the players do not see; folders are only places. */
export const underTheTable = (notes: readonly CampaignNote[]) =>
  notes.filter((note) => note.kind !== "folder" && note.sharedAt === null);

function DropZone({
  zone,
  title,
  hint,
  icon,
  from,
  className,
  children,
}: {
  className?: string;
  zone: Zone;
  /** Where the tile being dragged lies now. */
  from: Zone | null;
  title: string;
  hint: string | null;
  icon: ReactNode;
  children: ReactNode;
}) {
  const { setNodeRef, isOver } = useDroppable({ id: zone });
  const isTarget = from !== null && from !== zone;
  return (
    <section
      ref={setNodeRef}
      className={cx(
        s.zone,
        className,
        isTarget && !className && s.target,
        isTarget && isOver && !className && s.over,
      )}
      aria-label={title}
    >
      <header className={s.head}>
        {icon}
        <Title order={2} className={s.title}>
          {title}
        </Title>
        {hint ? (
          <Text as="span" color="muted" size="sm">
            {hint}
          </Text>
        ) : null}
      </header>
      {children}
    </section>
  );
}

export function TableBoard({
  campaignId,
  notes,
  compact = false,
  slots,
  onOpen,
  onShare,
}: {
  /** Where each zone goes instead of one column here. */
  slots?: { on: HTMLElement | null; under: HTMLElement | null };
  campaignId: string;
  /** All the GM's notes. */
  notes: readonly CampaignNote[];
  /** The table page: under the table is a strip of small tiles. */
  compact?: boolean;
  onOpen: (note: CampaignNote) => void;
  onShare: (note: CampaignNote, shared: boolean, drawing?: boolean) => void;
}) {
  const [draggedId, setDraggedId] = useState<string | null>(null);
  const [over, setOver] = useState<Zone | null>(null);
  /** The GM's screen, when the zones lie on it and above it. */
  const screen = slots?.under?.closest<HTMLElement>("[data-surface=night]");
  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 6 } }),
    useSensor(TouchSensor, {
      activationConstraint: { delay: 250, tolerance: 8 },
    }),
  );
  const byId = new Map(notes.map((note) => [note.id, note]));
  const dragged = draggedId ? byId.get(draggedId) : undefined;
  const from: Zone | null = dragged
    ? dragged.sharedAt === null
      ? "under"
      : "on"
    : null;
  const to = over !== from ? over : null;
  // As they would lie if it were let go now.
  const laid =
    dragged && to
      ? notes.map((note) =>
          note === dragged
            ? {
                ...note,
                sharedAt: to === "on" ? new Date().toISOString() : null,
              }
            : note,
        )
      : notes;
  // The GM's own notes, in the order the players get them. The one in the hand stays in its own zone too, out of the
  // layout: a finger holds its element.
  const onTable = notesForPlayers(from === "on" ? notes : laid).flatMap(
    ({ id }) => byId.get(id) ?? [],
  );
  const under = underTheTable(from === "under" ? notes : laid);
  const heldIn = (zone: Zone) =>
    dragged &&
    ({
      id: dragged.id,
      as: from !== zone ? "slot" : to ? "away" : "source",
    } as const);
  // Both sides of the screen light up like for a creature.
  useLayoutEffect(() => {
    if (!screen || !from) return;
    const can = from === "on" ? "peek" : "reveal";
    screen.dataset[can] = "";
    return () => {
      delete screen.dataset[can];
    };
  }, [screen, from]);
  useLayoutEffect(() => {
    if (!screen || !to) return;
    screen.dataset.target = to === "on" ? "table" : "screen";
    return () => {
      delete screen.dataset.target;
    };
  }, [screen, to]);
  /** Shown first time with the drawing, if it has one. */
  const share = (note: CampaignNote, shared: boolean) =>
    onShare(
      note,
      shared,
      shared && note.sharedAt === null && note.drawing?.length
        ? true
        : undefined,
    );

  const letGo = () => {
    setDraggedId(null);
    setOver(null);
  };
  const onDragEnd = ({ active, over }: DragEndEvent) => {
    letGo();
    const note = byId.get(String(active.id));
    if (!note || !over) return;
    const isShared = note.sharedAt !== null;
    if (over.id === "on" && !isShared) share(note, true);
    if (over.id === "under" && isShared) share(note, false);
  };

  const onZone = (
    <DropZone
      className={slots ? cx(s.onBoard, panel.panel) : undefined}
      zone="on"
      title={compact ? "Materiały na stole" : "Na stole"}
      hint={onTable.length ? "Gracze to widzą" : null}
      icon={<Eye size={18} />}
      from={from}
    >
      {onTable.length ? (
        <HandoutGallery
          campaignId={campaignId}
          notes={onTable}
          label="Materiały na stole"
          onOpen={onOpen}
          onShare={slots ? undefined : share}
          isDraggable
          held={heldIn("on")}
          size={compact ? "small" : "normal"}
        />
      ) : (
        <div className={s.empty}>
          Przeciągnij tu materiał, żeby pokazać go graczom
        </div>
      )}
    </DropZone>
  );
  const underZone = (
    <DropZone
      className={slots ? s.inPanel : undefined}
      zone="under"
      title={
        slots
          ? "Materiały"
          : compact
            ? "Materiały za zasłoną"
            : "Zasłona Mistrza Gry"
      }
      hint={
        under.length
          ? slots
            ? null
            : "Gracze tego nie widzą. Przeciągnij na stół albo kliknij oko"
          : onTable.length || !slots
            ? "Wszystko leży na stole"
            : null
      }
      icon={slots ? null : <EyeOff size={18} />}
      from={from}
    >
      {under.length ? (
        <HandoutGallery
          campaignId={campaignId}
          notes={under}
          label="Materiały za zasłoną"
          onOpen={onOpen}
          onShare={slots ? undefined : share}
          isDraggable
          held={heldIn("under")}
          data-surface={slots ? "day" : undefined}
          size={compact ? "small" : "normal"}
        />
      ) : slots ? (
        <Link className={s.add} to={`/campaigns/${campaignId}/materials`}>
          <Plus size={16} aria-hidden />
          Przygotuj obraz albo notatkę
        </Link>
      ) : null}
    </DropZone>
  );

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={(args) => {
        // The GM's screen and the page above it: the whole of each takes a tile, like it takes a creature.
        const y = args.pointerCoordinates?.y;
        if (screen && y !== undefined) {
          const isOver = y >= screen.getBoundingClientRect().top;
          return [{ id: isOver ? "under" : "on" }];
        }
        // The zone under the pointer, not the one the ghost's box overlaps most.
        return pointerWithin(args);
      }}
      onDragStart={({ active }) => setDraggedId(String(active.id))}
      onDragOver={({ over }) => setOver((over?.id as Zone) ?? null)}
      onDragCancel={letGo}
      onDragEnd={onDragEnd}
    >
      {slots ? (
        <>
          {slots.on ? createPortal(onZone, slots.on) : null}
          {slots.under ? createPortal(underZone, slots.under) : null}
        </>
      ) : (
        <div className={cx(s.board, compact && s.compact)}>
          {onZone}
          {under.length || compact ? underZone : null}
        </div>
      )}
      {createPortal(
        <DragOverlay dropAnimation={lessMotion() ? null : LAND}>
          {dragged ? (
            <div className={s.held}>
              <HandoutGallery
                campaignId={campaignId}
                notes={[dragged]}
                label=""
                onOpen={onOpen}
                size={compact ? "small" : "normal"}
              />
              <Mark to={to} />
            </div>
          ) : null}
        </DragOverlay>,
        document.body,
      )}
    </DndContext>
  );
}
