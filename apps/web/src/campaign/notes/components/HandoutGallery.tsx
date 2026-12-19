/**
 * Why: notes, pictures and files laid out on the table: pictures keep their shape, texts look like sheets of paper. To the
 * players it is everything the GM has shown them; the GM gets the same tiles with an eye to show or hide each.
 * With `isDraggable` (inside TableBoard's DndContext) each tile can be dragged; `size="small"` is the strip under the table.
 * Use in: the Kampania page (ShownMaterials), the GM's notes, TableBoard. Keep out: opening them (callers: HandoutViewer or
 * navigation) and what a drop does (TableBoard).
 */
import { PlainButton, Tooltip, cx } from "@/ui";
import { useDraggable } from "@dnd-kit/core";
import type { CampaignNote } from "@wrpg/campaign";
import { Eye, EyeOff } from "lucide-react";
import type { CSSProperties, ReactNode, Ref } from "react";
import { plainText } from "../markdown/plainText";
import { noteThumbUrl } from "../notesApi";
import s from "./HandoutGallery.module.css";
import { NoteKindIcon, kindLabel } from "./NoteKindIcon";

/** Width by height; extreme shapes are cropped, so a banner does not become a thread. */
const shapeOf = ({ file }: CampaignNote) =>
  file?.width && file.height
    ? Math.min(2.4, Math.max(0.62, file.width / file.height))
    : 0.8;

interface TileProps {
  campaignId: string;
  note: CampaignNote;
  onOpen: (note: CampaignNote) => void;
  onShare?: (note: CampaignNote, shared: boolean) => void;
  ref?: Ref<HTMLLIElement>;
  isDragging?: boolean;
  /** dnd-kit's pointer listeners. */
  dragProps?: object;
}

export function HandoutGallery({
  campaignId,
  notes,
  label,
  onOpen,
  onShare,
  isDraggable = false,
  size = "normal",
  children,
}: {
  campaignId: string;
  notes: readonly CampaignNote[];
  /** Accessible name of the list. */
  label: string;
  onOpen: (note: CampaignNote) => void;
  /** GM only. */
  onShare?: (note: CampaignNote, shared: boolean) => void;
  /** Each tile can be dragged (inside a DndContext). */
  isDraggable?: boolean;
  size?: "normal" | "small";
  /** Tiles after the last one. */
  children?: ReactNode;
}) {
  const Item = isDraggable ? DragTile : Tile;
  return (
    <ul
      className={cx(s.gallery, size === "small" && s.small)}
      aria-label={label}
    >
      {notes.map((note) => (
        <Item
          key={note.id}
          campaignId={campaignId}
          note={note}
          onOpen={onOpen}
          onShare={onShare}
        />
      ))}
      {children}
    </ul>
  );
}

function DragTile(props: TileProps) {
  const { setNodeRef, listeners, isDragging } = useDraggable({
    id: props.note.id,
  });
  return (
    <Tile
      {...props}
      ref={setNodeRef}
      isDragging={isDragging}
      dragProps={listeners}
    />
  );
}

function Tile({
  campaignId,
  note,
  onOpen,
  onShare,
  ref,
  isDragging,
  dragProps,
}: TileProps) {
  const title = note.title || "Bez tytułu";
  const isShared = note.sharedAt !== null;
  return (
    <li
      ref={ref}
      className={cx(s.tile, dragProps && s.grab, isDragging && s.dragging)}
      style={{ "--shape": shapeOf(note) } as CSSProperties}
      {...dragProps}
    >
      <PlainButton
        className={cx(s.open, note.kind !== "image" && s.paper)}
        onClick={() => onOpen(note)}
        aria-label={title}
      >
        {note.kind === "image" ? (
          <>
            <img
              src={noteThumbUrl(campaignId, note.id)}
              alt=""
              loading="eager"
              draggable={false}
            />
            <span className={s.name}>{title}</span>
          </>
        ) : (
          <>
            <span className={s.paperTitle}>{title}</span>
            {note.kind === "file" || note.kind === "folder" ? (
              <span className={s.file}>
                <NoteKindIcon note={note} size={26} /> {kindLabel(note)}
              </span>
            ) : (
              <span className={s.paperText}>{plainText(note.text)}</span>
            )}
          </>
        )}
      </PlainButton>
      {onShare && note.kind !== "folder" ? (
        <Tooltip label={isShared ? "Schowaj przed graczami" : "Pokaż graczom"}>
          <PlainButton
            className={s.eye}
            aria-label={`${isShared ? "Schowaj przed graczami" : "Pokaż graczom"}: ${title}`}
            aria-pressed={isShared}
            onClick={() => onShare(note, !isShared)}
          >
            {isShared ? <Eye size={17} /> : <EyeOff size={17} />}
          </PlainButton>
        </Tooltip>
      ) : null}
    </li>
  );
}
