/**
 * Why: opens one thing the GM shares (or prepares): a picture full screen, with the other pictures one swipe away; a text
 * as a page to read; a PDF in the browser's own reader, a video in its own player.
 * Use in: the Kampania page (players, also opened from the card about something new) and the GM's notes.
 * The GM can draw on the picture and set its scale here too. Keep out: which note is open (callers keep it) and the list itself (HandoutGallery).
 */
import { ResponsiveDialog } from "@/components/shared/ResponsiveDialog";
import { Button, Group, Lightbox, type LightboxProps, Stack } from "@/ui";
import {
  type CampaignNote,
  type NoteMap,
  type Shape,
  isVideoType,
} from "@wrpg/campaign";
import { Download, ExternalLink } from "lucide-react";
import { useEffect } from "react";
import { DrawingLayer } from "../drawing/DrawingLayer";
import { ScaleBar } from "../drawing/ScaleBar";
import { usePictureEditor } from "../drawing/usePictureEditor";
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
  onDraw,
  onMap,
}: {
  campaignId: string;
  notes: readonly CampaignNote[];
  /** One that is not among the notes (the GM has just hidden it) is closed. */
  openId: string | null;
  onOpen: (id: string | null) => void;
  /** GM only. */
  onShare?: (note: CampaignNote, shared: boolean) => void;
  /** GM only, both or none: the whole new drawing, and the scale. */
  onDraw?: (note: CampaignNote, drawing: Shape[]) => void;
  onMap?: (note: CampaignNote, map: NoteMap | null) => void;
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
    const View = onDraw && onMap ? PictureWorkshop : PictureView;
    return (
      <View
        campaignId={campaignId}
        pictures={pictures}
        note={note}
        onOpen={onOpen}
        onShare={onShare}
        onDraw={(drawing) => onDraw?.(note, drawing)}
        onMap={(map) => onMap?.(note, map)}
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

interface PictureProps {
  campaignId: string;
  pictures: readonly CampaignNote[];
  note: CampaignNote;
  onOpen: (id: string | null) => void;
  onShare?: (note: CampaignNote, shared: boolean) => void;
}

/** One of several pictures, full screen. */
function PictureLightbox({
  campaignId,
  pictures,
  note,
  onOpen,
  onShare,
  ...tools
}: PictureProps &
  Pick<LightboxProps, "overlay" | "cover" | "toolbar" | "isBusy" | "onKey">) {
  return (
    <Lightbox
      opened
      onClose={() => onOpen(null)}
      title={note.title || "Bez tytułu"}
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
      {...tools}
    />
  );
}

/** With the drawing and, on a map, its scale bar in the corner. */
function PictureView(props: PictureProps) {
  const { drawing, file, map } = props.note;
  return (
    <PictureLightbox
      {...props}
      overlay={
        drawing?.length
          ? (scale) => (
              <DrawingLayer
                scale={scale}
                width={file?.width ?? 1}
                height={file?.height ?? 1}
                shapes={drawing}
                map={map}
              />
            )
          : undefined
      }
      cover={
        map?.perPx
          ? (zoom) => (
              <ScaleBar
                className={s.scaleBar}
                map={map}
                scale={zoom.view.scale}
              />
            )
          : undefined
      }
    />
  );
}

/** The same for the GM, with the drawing tools. */
function PictureWorkshop({
  onDraw,
  onMap,
  ...props
}: PictureProps & {
  onDraw: (drawing: Shape[]) => void;
  onMap: (map: NoteMap | null) => void;
}) {
  const editor = usePictureEditor({ note: props.note, onDraw, onMap });
  return (
    <PictureLightbox
      {...props}
      overlay={editor.overlay}
      cover={editor.guide}
      toolbar={(zoom) => editor.bar(zoom)}
      isBusy={editor.isActive}
      onKey={editor.onKey}
    />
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
