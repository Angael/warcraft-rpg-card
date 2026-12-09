/**
 * Why: the GM's table of materials: what lies on the table (the players see it) and what waits under it. A tile dragged
 * from under the table onto it is shown to the players (a picture with its drawing), dragged back it is hidden again. The
 * eye on every tile does the same by click or keyboard.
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
  useDroppable,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { type CampaignNote, notesForPlayers } from "@wrpg/campaign";
import { Eye, EyeOff } from "lucide-react";
import { type ReactNode, useState } from "react";
import { noteThumbUrl } from "../notesApi";
import { HandoutGallery } from "./HandoutGallery";
import { NoteKindIcon } from "./NoteKindIcon";
import s from "./TableBoard.module.css";

type Zone = "on" | "under";

/** Pictures, files and notes the players do not see; folders are only places. */
export const underTheTable = (notes: readonly CampaignNote[]) =>
  notes.filter((note) => note.kind !== "folder" && note.sharedAt === null);

function DropZone({
  zone,
  title,
  hint,
  icon,
  from,
  children,
}: {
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
      className={cx(s.zone, isTarget && s.target, isTarget && isOver && s.over)}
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
  onOpen,
  onShare,
}: {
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

  return (
    <DndContext
      sensors={sensors}
      onDragStart={({ active }) => setDraggedId(String(active.id))}
      onDragCancel={() => setDraggedId(null)}
      onDragEnd={onDragEnd}
    >
      <div className={cx(s.board, compact && s.compact)}>
        <DropZone
          zone="on"
          title={compact ? "Materiały na stole" : "Na stole"}
          hint={
            onTable.length
              ? "Gracze to widzą"
              : "Przeciągnij tu coś spod stołu, a gracze to zobaczą"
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
        {under.length || compact ? (
          <DropZone
            zone="under"
            title={compact ? "Materiały pod stołem" : "Pod stołem"}
            hint={
              under.length
                ? "Gracze tego nie widzą. Przeciągnij na stół albo kliknij oko"
                : "Wszystko leży na stole"
            }
            icon={<EyeOff size={18} />}
            from={from}
          >
            {under.length ? (
              <HandoutGallery
                campaignId={campaignId}
                notes={under}
                label="Materiały pod stołem"
                onOpen={onOpen}
                onShare={share}
                isDraggable
                size={compact ? "small" : "normal"}
              />
            ) : null}
          </DropZone>
        ) : null}
      </div>
      <DragOverlay dropAnimation={null}>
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
      </DragOverlay>
    </DndContext>
  );
}
