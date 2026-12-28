/**
 * Why: notes, pictures and files laid out on the table: pictures keep their shape, texts look like sheets of paper. To the
 * players it is everything the GM has shown them; the GM gets the same tiles with an eye to show or hide each.
 * With `isDraggable` (inside TableBoard's DndContext) each tile can be dragged, and the others slide when one makes room;
 * `size="small"` is the strip under the table.
 * Use in: the Kampania page (ShownMaterials), the GM's notes, TableBoard. Keep out: opening them (callers: HandoutViewer or
 * navigation) and what a drop does (TableBoard).
 */
import { lessMotion } from "@/lib/lessMotion";
import { PlainButton, Tooltip, cx } from "@/ui";
import { useDraggable } from "@dnd-kit/core";
import type { CampaignNote } from "@wrpg/campaign";
import { Eye, EyeOff, Mail } from "lucide-react";
import {
  type CSSProperties,
  type ReactNode,
  type Ref,
  useLayoutEffect,
  useRef,
} from "react";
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
  /** The one in the hand: its place, empty; `away`, when it would land elsewhere, it takes no room. */
  heldAs?: "source" | "away";
  /** dnd-kit's pointer listeners. */
  dragProps?: object;
}

/** The held tile here: in its own list, or as the mark of where it would land. */
export interface HeldTile {
  id: string;
  as: "source" | "away" | "slot";
}

/** Tiles slide to their new places. Places come from the layout, so a slide in progress does not count. */
const useTileSlides = (isOn: boolean) => {
  const list = useRef<HTMLUListElement>(null);
  const places = useRef(new Map<string, { x: number; y: number }>());
  useLayoutEffect(() => {
    if (!isOn || !list.current) return;
    const now = new Map<string, { x: number; y: number }>();
    for (const tile of list.current.children) {
      if (!(tile instanceof HTMLElement) || !tile.dataset.tile) continue;
      const to = { x: tile.offsetLeft, y: tile.offsetTop };
      const from = places.current.get(tile.dataset.tile);
      now.set(tile.dataset.tile, to);
      if (from && (from.x !== to.x || from.y !== to.y) && !lessMotion())
        tile.animate(
          [
            { translate: `${from.x - to.x}px ${from.y - to.y}px` },
            { translate: "none" },
          ],
          { duration: 200, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)" },
        );
    }
    places.current = now;
  });
  return list;
};

export function HandoutGallery({
  campaignId,
  notes,
  label,
  onOpen,
  onShare,
  isDraggable = false,
  size = "normal",
  held,
  "data-surface": surface,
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
  held?: HeldTile;
  /** "day" on the GM's dark screen: the same paper as on the table. */
  "data-surface"?: "day";
  /** Tiles after the last one. */
  children?: ReactNode;
}) {
  const Item = isDraggable ? DragTile : Tile;
  const list = useTileSlides(isDraggable);
  return (
    <ul
      ref={list}
      data-surface={surface}
      className={cx(s.gallery, size === "small" && s.small)}
      aria-label={label}
    >
      {notes.map((note) =>
        held?.id === note.id && held.as === "slot" ? (
          <li
            key="slot"
            className={cx(s.tile, s.slot)}
            data-paper={note.kind !== "image" || undefined}
            style={{ "--shape": shapeOf(note) } as CSSProperties}
            aria-hidden
          />
        ) : (
          <Item
            key={note.id}
            campaignId={campaignId}
            note={note}
            onOpen={onOpen}
            onShare={onShare}
            heldAs={
              held?.id === note.id && held.as !== "slot" ? held.as : undefined
            }
          />
        ),
      )}
      {children}
    </ul>
  );
}

function DragTile(props: TileProps) {
  const { setNodeRef, listeners } = useDraggable({
    id: props.note.id,
  });
  return <Tile {...props} ref={setNodeRef} dragProps={listeners} />;
}

function Tile({
  campaignId,
  note,
  onOpen,
  onShare,
  ref,
  heldAs,
  dragProps,
}: TileProps) {
  const title = note.title || "Bez tytułu";
  const isShared = note.sharedAt !== null;
  return (
    <li
      ref={ref}
      className={cx(s.tile, dragProps && s.grab, heldAs && s[heldAs])}
      data-tile={heldAs === "away" ? undefined : note.id}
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
            {note.recipient ? (
              <Mail size={17} />
            ) : isShared ? (
              <Eye size={17} />
            ) : (
              <EyeOff size={17} />
            )}
          </PlainButton>
        </Tooltip>
      ) : null}
    </li>
  );
}
