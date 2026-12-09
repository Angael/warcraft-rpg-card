/**
 * Why: opens one thing the GM shares (or prepares): a picture full screen, with the other pictures one swipe away; a text
 * as a page to read; a PDF in the browser's own reader.
 * Use in: the party page, battle mode, the card about something new, and the GM's notes.
 * Keep out: which note is open (callers keep it) and the list itself (HandoutGallery).
 */
import { ResponsiveDialog } from "@/components/shared/ResponsiveDialog";
import { Button, Lightbox, Stack } from "@/ui";
import type { CampaignNote } from "@wrpg/campaign";
import { ExternalLink } from "lucide-react";
import { useEffect } from "react";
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
          <PdfFrame campaignId={campaignId} note={note} />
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

/** The browser's own reader in place; phones have none, so there the button is all. */
export function PdfFrame({
  campaignId,
  note,
}: { campaignId: string; note: CampaignNote }) {
  const url = noteFileUrl(campaignId, note.id);
  return (
    <Stack gap="sm">
      <iframe className={s.pdf} src={url} title={note.title || "PDF"} />
      <Button
        component="a"
        href={url}
        target="_blank"
        variant="light"
        leftSection={<ExternalLink size={16} />}
        style={{ alignSelf: "flex-start" }}
      >
        Otwórz PDF w nowej karcie
      </Button>
    </Stack>
  );
}
