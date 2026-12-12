/**
 * Why: what the GM has shown, as a player's own section of the Kampania page: the newest thing large on top (a
 * picture whole, a text as a page to start reading, a file by its kind), everything before it as a gallery.
 * Store-free: the caller keeps which one is open and draws the viewer (HandoutViewer).
 * Use in: CampaignPage (players, and the GM's player preview). Keep out: the GM's own board (TableBoard) and
 * the card about something new (NewHandout).
 */
import { PlainButton, Text, Title } from "@/ui";
import type { CampaignNote } from "@wrpg/campaign";
import { type CSSProperties, useId } from "react";
import { plainText } from "../markdown/plainText";
import { noteFileUrl, noteThumbUrl } from "../notesApi";
import { HandoutGallery } from "./HandoutGallery";
import { NoteKindIcon, kindLabel } from "./NoteKindIcon";
import s from "./ShownMaterials.module.css";

export function ShownMaterials({
  campaignId,
  gmName,
  notes,
  onOpen,
}: {
  campaignId: string;
  gmName: string;
  /** Newest first, as the GM showed them. */
  notes: readonly CampaignNote[];
  onOpen: (note: CampaignNote) => void;
}) {
  const headingId = useId();
  const [newest, ...earlier] = notes;
  if (!newest) return null;
  return (
    <section className={s.section} aria-labelledby={headingId}>
      <Title order={2} id={headingId}>
        Na stole
      </Title>
      <Featured
        campaignId={campaignId}
        gmName={gmName}
        note={newest}
        onOpen={onOpen}
      />
      {earlier.length ? (
        <>
          <Text size="sm" weight="semibold" color="muted">
            Wcześniej
          </Text>
          <HandoutGallery
            campaignId={campaignId}
            notes={earlier}
            label="Wcześniej pokazane materiały"
            onOpen={onOpen}
          />
        </>
      ) : null}
    </section>
  );
}

function Featured({
  campaignId,
  gmName,
  note,
  onOpen,
}: {
  campaignId: string;
  gmName: string;
  note: CampaignNote;
  onOpen: (note: CampaignNote) => void;
}) {
  const title = note.title || "Bez tytułu";
  const text = plainText(note.text);
  const isImage = note.kind === "image";
  return (
    <PlainButton
      className={s.featured}
      data-kind={isImage ? "image" : "paper"}
      onClick={() => onOpen(note)}
      aria-label={`Ostatnio pokazane: ${title}`}
    >
      {isImage ? (
        <span
          className={s.art}
          style={
            {
              "--thumb": `url("${noteThumbUrl(campaignId, note.id)}")`,
            } as CSSProperties
          }
        >
          <img
            src={noteFileUrl(campaignId, note.id)}
            alt=""
            width={note.file?.width}
            height={note.file?.height}
            decoding="async"
            draggable={false}
          />
        </span>
      ) : null}
      <span className={s.words}>
        <Text as="span" size="xs" weight="semibold" color="muted">
          Ostatnio pokazane · {gmName}
        </Text>
        <span className={s.title}>{title}</span>
        {note.kind === "file" || note.kind === "folder" ? (
          <span className={s.file}>
            <NoteKindIcon note={note} size={22} /> {kindLabel(note)}
          </span>
        ) : !isImage && text ? (
          <Text as="span" size="sm" color="secondary" lineClamp={5}>
            {text}
          </Text>
        ) : null}
      </span>
    </PlainButton>
  );
}
