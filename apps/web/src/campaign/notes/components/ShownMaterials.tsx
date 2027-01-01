/**
 * Why: what the GM has shown. The newest thing is what the table talks about now, so it is big and can be read right here,
 * formatted; the older ones are small tiles under it. On the same sheet as the GM's own materials (MaterialsPanel).
 * Use in: the players' Kampania page and the GM's preview of it. Beside the creatures on a wide page, where its place stays
 * also when nothing lies there, so nothing moves when the first thing is shown; on a narrow one it is absent then.
 */
import { PlainButton, ScrollShade, Text, Title, cx } from "@/ui";
import type { CampaignNote } from "@wrpg/campaign";
import { noteThumbUrl } from "../notesApi";
import { HandoutArt } from "./HandoutArt";
import panel from "./MaterialsPanel.module.css";
import { NoteKindIcon, kindLabel } from "./NoteKindIcon";
import { NoteText } from "./NoteText";
import s from "./ShownMaterials.module.css";

interface ThingProps {
  campaignId: string;
  note: CampaignNote;
  onOpen: (note: CampaignNote) => void;
}
const titleOf = ({ title }: CampaignNote) => title || "Bez tytułu";

function Newest({ campaignId, note, onOpen }: ThingProps) {
  const title = titleOf(note);
  if (note.kind === "image")
    return (
      <PlainButton
        className={s.picture}
        aria-label={title}
        onClick={() => onOpen(note)}
      >
        <span
          className={s.frame}
          style={{
            aspectRatio:
              note.file?.width && note.file.height
                ? String(note.file.width / note.file.height)
                : "4/3",
          }}
        >
          <HandoutArt campaignId={campaignId} note={note} />
        </span>
        <span className={s.name}>{title}</span>
      </PlainButton>
    );
  return (
    <article className={s.paper}>
      {/* The name opens it; the text itself can be read, scrolled and its links followed. */}
      <PlainButton
        className={s.name}
        aria-label={title}
        onClick={() => onOpen(note)}
      >
        {title}
        {note.kind === "file" ? (
          <span className={s.kind}>
            <NoteKindIcon note={note} size={20} /> {kindLabel(note)}
          </span>
        ) : null}
      </PlainButton>
      {note.text ? (
        <ScrollShade className={s.reading}>
          <NoteText className={s.text} text={note.text} />
        </ScrollShade>
      ) : null}
    </article>
  );
}

function Older({ campaignId, note, onOpen }: ThingProps) {
  const title = titleOf(note);
  return (
    <PlainButton
      className={s.tile}
      aria-label={title}
      onClick={() => onOpen(note)}
    >
      <span className={s.face} data-kind={note.kind}>
        {note.kind === "image" ? (
          <img
            src={noteThumbUrl(campaignId, note.id)}
            alt=""
            draggable={false}
          />
        ) : note.kind === "note" && note.text ? (
          <NoteText className={s.glance} text={note.text} excerpt />
        ) : (
          <NoteKindIcon note={note} size={28} />
        )}
      </span>
      <span className={s.caption}>{title}</span>
    </PlainButton>
  );
}

export function ShownMaterials({
  campaignId,
  notes,
  onOpen,
}: {
  campaignId: string;
  /** Newest first. */
  notes: readonly CampaignNote[];
  onOpen: (note: CampaignNote) => void;
}) {
  return (
    <section
      className={cx(panel.panel, s.section)}
      data-empty={!notes.length || undefined}
      aria-label="Materiały na stole"
    >
      <Title order={2} className={s.title}>
        Materiały na stole
      </Title>
      {notes.length ? (
        <ul className={s.shelf} aria-label="Udostępnione materiały">
          {notes.map((note, i) => {
            const Thing = i ? Older : Newest;
            return (
              <li key={note.id} className={i ? undefined : s.newest}>
                <Thing campaignId={campaignId} note={note} onOpen={onOpen} />
              </li>
            );
          })}
        </ul>
      ) : (
        <Text color="muted" size="sm">
          Tu pojawi się to, co pokaże mistrz gry.
        </Text>
      )}
    </section>
  );
}
