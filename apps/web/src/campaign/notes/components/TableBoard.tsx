import { ghostAtPointer } from "@/lib/dragGhost";
/**
 * Why: the GM's table of materials: what lies on the table (the players see it) and what waits under it. A tile dragged
 * from under the table onto it is shown to the players (a picture with its drawing), dragged back it is hidden again. The
 * eye on every tile does the same by click or keyboard.
 * With `slots` the two zones are portaled into places on the GM's board (on the table / in the "Ekran mistrza" panel): the
 * DOM is there, the drag context stays this one, apart from the board's own.
 * Use in: the GM's table page (`compact`: a strip under the table) and the GM's notes overview. Keep out: what an edit
 * does (callers pass `onShare`, which sends a `share` NoteEdit) and what players get (`notesForPlayers`).
 */
import { Text, Title, cx } from "@/ui";
import {
  DndContext,
  type DragEndEvent,
  DragOverlay,
  MouseSensor,
  TouchSensor,
  pointerWithin,
  useDroppable,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { type CampaignNote, notesForPlayers } from "@wrpg/campaign";
import { Eye, EyeOff } from "lucide-react";
import { type ReactNode, useState } from "react";
import { createPortal } from "react-dom";
import { noteThumbUrl } from "../notesApi";
import { HandoutGallery } from "./HandoutGallery";
import { NoteKindIcon } from "./NoteKindIcon";
import s from "./TableBoard.module.css";

type Zone = "on" | "under";

/** The thumbnail of the ghost is held where the tile was grabbed. */
const HOLD = [ghostAtPointer({ x: 30, y: 30 })];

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
  hint: string;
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
        isTarget && s.target,
        isTarget && isOver && s.over,
      )}
      aria-label={title}
    >
      <header className={s.head}>
        {icon}
        <Title order={2} className={s.title}>
          {title}
        </Title>
        <Text as="span" color="muted" size="sm">
          {hint}
        </Text>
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
  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 6 } }),
    useSensor(TouchSensor, {
      activationConstraint: { delay: 250, tolerance: 8 },
    }),
  );
  const byId = new Map(notes.map((note) => [note.id, note]));
  // The GM's own notes, in the order the players get them.
  const onTable = notesForPlayers(notes).flatMap(
    ({ id }) => byId.get(id) ?? [],
  );
  const under = underTheTable(notes);
  const dragged = draggedId ? byId.get(draggedId) : undefined;
  const from: Zone | null = dragged
    ? dragged.sharedAt === null
      ? "under"
      : "on"
    : null;
  /** Shown first time with the drawing, if it has one. */
  const share = (note: CampaignNote, shared: boolean) =>
    onShare(
      note,
      shared,
      shared && note.sharedAt === null && note.drawing?.length
        ? true
        : undefined,
    );

  const onDragEnd = ({ active, over }: DragEndEvent) => {
    setDraggedId(null);
    const note = byId.get(String(active.id));
    if (!note || !over) return;
    const isShared = note.sharedAt !== null;
    if (over.id === "on" && !isShared) share(note, true);
    if (over.id === "under" && isShared) share(note, false);
  };

  const onZone = (
    <DropZone
      className={slots ? s.onBoard : undefined}
      zone="on"
      title={compact ? "Materiały na stole" : "Na stole"}
      hint={
        onTable.length
          ? "Gracze to widzą"
          : "Przeciągnij tu materiał, żeby pokazać go graczom"
      }
      icon={<Eye size={18} />}
      from={from}
    >
      {onTable.length ? (
        <HandoutGallery
          campaignId={campaignId}
          notes={onTable}
          label="Materiały na stole"
          onOpen={onOpen}
          onShare={share}
          isDraggable
          size={compact ? "small" : "normal"}
        />
      ) : (
        <div className={s.empty}>Stół jest pusty</div>
      )}
    </DropZone>
  );
  const underZone = (
    <DropZone
      className={slots ? s.inPanel : undefined}
      zone="under"
      title={
        slots ? "Materiały" : compact ? "Materiały za ekranem" : "Ekran mistrza"
      }
      hint={
        under.length
          ? slots
            ? "Przeciągnij na stół albo kliknij oko"
            : "Gracze tego nie widzą. Przeciągnij na stół albo kliknij oko"
          : "Wszystko leży na stole"
      }
      icon={slots ? null : <EyeOff size={18} />}
      from={from}
    >
      {under.length ? (
        <HandoutGallery
          campaignId={campaignId}
          notes={under}
          label="Materiały za ekranem"
          onOpen={onOpen}
          onShare={share}
          isDraggable
          size={compact ? "small" : "normal"}
        />
      ) : null}
    </DropZone>
  );

  return (
    <DndContext
      sensors={sensors}
      // The zone under the pointer, not the one the ghost's box overlaps most.
      collisionDetection={pointerWithin}
      onDragStart={({ active }) => setDraggedId(String(active.id))}
      onDragCancel={() => setDraggedId(null)}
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
        <DragOverlay dropAnimation={null} modifiers={HOLD}>
          {dragged ? (
            <div className={s.ghost}>
              {dragged.kind === "image" ? (
                <img src={noteThumbUrl(campaignId, dragged.id)} alt="" />
              ) : (
                <NoteKindIcon note={dragged} size={26} />
              )}
              <span>{dragged.title || "Bez tytułu"}</span>
            </div>
          ) : null}
        </DragOverlay>,
        document.body,
      )}
    </DndContext>
  );
}
