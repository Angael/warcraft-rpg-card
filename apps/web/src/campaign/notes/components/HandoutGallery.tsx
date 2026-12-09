/**
 * Why: notes, pictures and files laid out on the table: pictures keep their shape, texts look like sheets of paper. To the
 * players it is everything the GM has shown them; the GM gets the same tiles with an eye to show or hide each.
 * Use in: the party page (players), the GM's notes. Keep out: opening them (callers: HandoutViewer or navigation).
 */
import { PlainButton, Tooltip, cx } from "@/ui";
import type { CampaignNote } from "@wrpg/campaign";
import { Eye, EyeOff } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import { noteThumbUrl } from "../notesApi";
import s from "./HandoutGallery.module.css";
import { NoteKindIcon, kindLabel } from "./NoteKindIcon";

/** Width by height; extreme shapes are cropped, so a banner does not become a thread. */
const shapeOf = ({ file }: CampaignNote) =>
  file?.width && file.height
    ? Math.min(2.4, Math.max(0.62, file.width / file.height))
    : 0.8;

export function HandoutGallery({
  campaignId,
  notes,
  label,
  onOpen,
  onShare,
  children,
}: {
  campaignId: string;
  notes: readonly CampaignNote[];
  /** Accessible name of the list. */
  label: string;
  onOpen: (note: CampaignNote) => void;
  /** GM only. */
  onShare?: (note: CampaignNote, shared: boolean) => void;
  /** Tiles after the last one. */
  children?: ReactNode;
}) {
  return (
    <ul className={s.gallery} aria-label={label}>
      {notes.map((note) => {
        const title = note.title || "Bez tytułu";
        const isShared = note.sharedAt !== null;
        return (
          <li
            key={note.id}
            className={s.tile}
            style={{ "--shape": shapeOf(note) } as CSSProperties}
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
                    loading="lazy"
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
                    <span className={s.paperText}>{note.text}</span>
                  )}
                </>
              )}
            </PlainButton>
            {onShare && note.kind !== "folder" ? (
              <Tooltip
                label={isShared ? "Schowaj przed graczami" : "Pokaż graczom"}
              >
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
      })}
      {children}
    </ul>
  );
}
