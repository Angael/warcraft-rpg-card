/**
 * Why: opens one thing the GM shares (or prepares): a picture full screen, with the other pictures one swipe away; a text
 * as a page to read; a PDF in the browser's own reader, a video in its own player.
 * Use in: the Kampania page (players, also opened from the card about something new) and the GM's notes.
 * Keep out: which note is open (callers keep it) and the list itself (HandoutGallery).
 */
import { ResponsiveDialog } from "@/components/shared/ResponsiveDialog";
import { Button, Group, Lightbox, Stack } from "@/ui";
import { type CampaignNote, isVideoType } from "@wrpg/campaign";
import { Download, ExternalLink } from "lucide-react";
import { useEffect } from "react";
import { DrawingLayer } from "../drawing/DrawingLayer";
import { downloadName } from "../noteActions";
import { noteFileUrl, noteThumbUrl } from "../notesApi";
import s from "./HandoutViewer.module.css";
import { NoteText } from "./NoteText";
import { PictureActions } from "./PictureActions";

export function HandoutViewer({
  campaignId,
  notes,
  openId,
  onOpen,
  onShare,
}: {
  campaignId: string;
  notes: readonly CampaignNote[];
  /** One that is not among the notes (the GM has just hidden it) is closed. */
  openId: string | null;
  onOpen: (id: string | null) => void;
  /** GM only. */
  onShare?: (note: CampaignNote, shared: boolean) => void;
}) {
  const note = notes.find(({ id }) => id === openId);
  const isGone = openId !== null && !note;
  // biome-ignore lint/correctness/useExhaustiveDependencies: only when it goes away
  useEffect(() => {
    if (isGone) onOpen(null);
  }, [isGone]);
  if (!note) return null;
  const title = note.title || "Bez tytułu";
  const close = () => onOpen(null);
  if (note.kind === "image") {
    const pictures = notes.filter(({ kind }) => kind === "image");
    return (
      <Lightbox
        opened
        onClose={close}
        title={title}
        index={pictures.indexOf(note)}
        onIndexChange={(index) => onOpen(pictures[index]?.id ?? null)}
        images={pictures.map(({ id, title, text, file }) => ({
          src: noteFileUrl(campaignId, id),
          previewSrc: noteThumbUrl(campaignId, id),
          width: file?.width ?? 1,
          height: file?.height ?? 1,
          alt: title || "Obraz",
          caption: text ? <NoteText text={text} /> : undefined,
        }))}
        overlay={
          note.drawing?.length
            ? (scale) => (
                <DrawingLayer
                  width={note.file?.width ?? 1}
                  height={note.file?.height ?? 1}
                  scale={scale}
                  shapes={note.drawing ?? []}
                  map={note.map}
                />
              )
            : undefined
        }
        actions={
          <PictureActions
            key={note.id}
            campaignId={campaignId}
            note={note}
            onShare={onShare && ((shared) => onShare(note, shared))}
          />
        }
      />
    );
  }
  return (
    <ResponsiveDialog
      opened
      onClose={close}
      title={title}
      size={note.kind === "file" ? "xl" : "md"}
    >
      {note.kind === "file" ? (
        <Stack gap="md">
          <FileView campaignId={campaignId} note={note} />
          {note.text ? <NoteText text={note.text} /> : null}
        </Stack>
      ) : (
        <div className={s.text}>
          <NoteText text={note.text} />
        </div>
      )}
    </ResponsiveDialog>
  );
}

/** A PDF or a video, whichever the file is. */
export function FileView({
  campaignId,
  note,
}: { campaignId: string; note: CampaignNote }) {
  return isVideoType(note.file?.type) ? (
    <VideoPlayer campaignId={campaignId} note={note} />
  ) : (
    <PdfFrame campaignId={campaignId} note={note} />
  );
}

/** The browser's own player; the API serves parts of the file, so it can be wound. */
export function VideoPlayer({
  campaignId,
  note,
}: { campaignId: string; note: CampaignNote }) {
  const url = noteFileUrl(campaignId, note.id);
  return (
    <Stack gap="sm">
      {/* biome-ignore lint/a11y/useMediaCaption: the GM's own recordings have no captions */}
      <video
        className={s.video}
        src={url}
        controls
        preload="metadata"
        playsInline
        aria-label={note.title || "Film"}
      />
      <Group gap="sm">
        <Button
          component="a"
          href={url}
          download={downloadName(note)}
          variant="light"
          leftSection={<Download size={16} />}
        >
          Pobierz film
        </Button>
      </Group>
    </Stack>
  );
}

/** The browser's own reader in place; phones have none, so there the buttons are all. */
export function PdfFrame({
  campaignId,
  note,
}: { campaignId: string; note: CampaignNote }) {
  const url = noteFileUrl(campaignId, note.id);
  return (
    <Stack gap="sm">
      <iframe className={s.pdf} src={url} title={note.title || "PDF"} />
      <Group gap="sm">
        <Button
          component="a"
          href={url}
          target="_blank"
          variant="light"
          leftSection={<ExternalLink size={16} />}
        >
          Otwórz w nowej karcie
        </Button>
        <Button
          component="a"
          href={url}
          download={downloadName(note)}
          variant="subtle"
          leftSection={<Download size={16} />}
        >
          Pobierz
        </Button>
      </Group>
    </Stack>
  );
}
