/**
 * Why: one note of the GM, opened for work. Title and text are written straight on the page and save themselves. A picture
 * fills the space, to zoom and move in place, and goes full screen; what lies in a note is shown under its text.
 * Use in: the notes page. Keep out: the tree (NotesTree), saving (callers pass `onEdit`).
 */
import {
  Button,
  IconButton,
  PlainButton,
  Textarea,
  ZoomButton,
  ZoomControls,
  ZoomStage,
  useZoom,
} from "@/ui";
import {
  type CampaignNote,
  MAX_NOTE_TEXT,
  MAX_NOTE_TITLE,
  canHold,
  childrenOf,
} from "@wrpg/campaign";
import {
  ArrowLeft,
  Copy,
  Expand,
  Eye,
  EyeOff,
  FilePlus2,
  ImagePlus,
  Trash2,
} from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";
import { notePath } from "../noteActions";
import { pathOf } from "../noteTree";
import { noteFileUrl, noteThumbUrl } from "../notesApi";
import { HandoutGallery } from "./HandoutGallery";
import { FileView, HandoutViewer } from "./HandoutViewer";
import s from "./NotePane.module.css";
import { PictureActions } from "./PictureActions";

/** The one button that matters at the table. */
export function ShareButton({
  isShared,
  onShare,
}: { isShared: boolean; onShare: (shared: boolean) => void }) {
  return (
    <Button
      variant={isShared ? "light" : "filled"}
      leftSection={isShared ? <EyeOff size={16} /> : <Eye size={16} />}
      onClick={() => onShare(!isShared)}
    >
      {isShared ? "Schowaj" : "Pokaż graczom"}
    </Button>
  );
}

function Picture({
  campaignId,
  note,
  onExpand,
}: { campaignId: string; note: CampaignNote; onExpand: () => void }) {
  const zoom = useZoom({
    pictureKey: note.id,
    picture: { width: note.file?.width ?? 1, height: note.file?.height ?? 1 },
  });
  return (
    <section
      className={s.picture}
      // biome-ignore lint/a11y/noNoninteractiveTabindex: + − 0 1 R and arrows work on the picture
      tabIndex={0}
      aria-label={`Obraz: ${note.title || "bez tytułu"}`}
      onKeyDown={(event) => {
        if (event.target === event.currentTarget && zoom.onKey(event))
          event.preventDefault();
      }}
    >
      <ZoomStage
        zoom={zoom}
        src={noteFileUrl(campaignId, note.id)}
        previewSrc={noteThumbUrl(campaignId, note.id)}
        alt={note.title || "Obraz"}
      />
      <div className={s.bar}>
        <ZoomControls zoom={zoom}>
          <ZoomButton label="Pełny ekran" onClick={onExpand}>
            <Expand size={17} />
          </ZoomButton>
        </ZoomControls>
        <div className={s.barEnd}>
          <PictureActions key={note.id} campaignId={campaignId} note={note} />
        </div>
      </div>
    </section>
  );
}

export function NotePane({
  campaignId,
  notes,
  note,
  isNew,
  onEdit,
  onShare,
  onOpen,
  onRemove,
  onAddNote,
  onAddFiles,
  onDuplicate,
}: {
  campaignId: string;
  notes: readonly CampaignNote[];
  note: CampaignNote;
  /** Just made: the GM names it first. */
  isNew: boolean;
  onEdit: (change: { title?: string; text?: string }) => void;
  onShare: (note: CampaignNote, shared: boolean) => void;
  onOpen: (id: string) => void;
  onRemove: () => void;
  /** Into this note. */
  onAddNote: () => void;
  onAddFiles: () => void;
  onDuplicate: () => void;
}) {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const isShared = note.sharedAt !== null;
  const above = pathOf(notes, note);
  const children = childrenOf(notes, note.id);
  const siblings = childrenOf(notes, note.parentId);
  const isFolder = note.kind === "folder";
  return (
    <article
      className={s.pane}
      data-note-id={note.id}
      data-kind={note.kind}
      aria-label={note.title || "Bez tytułu"}
    >
      <header className={s.head}>
        <IconButton
          className={s.back}
          size={40}
          tooltip="Wróć do notatek"
          component={Link}
          to={`/campaigns/${campaignId}/notes`}
        >
          <ArrowLeft size={18} />
        </IconButton>
        <div className={s.titles}>
          {above.length ? (
            <nav className={s.path} aria-label="Leży w">
              {above.map((parent) => (
                <Link key={parent.id} to={notePath(campaignId, parent.id)}>
                  {parent.title || "Bez tytułu"}
                </Link>
              ))}
            </nav>
          ) : null}
          <input
            className={s.title}
            aria-label="Tytuł"
            placeholder="Bez tytułu"
            // biome-ignore lint/a11y/noAutofocus: the GM has just asked for a new note
            autoFocus={isNew}
            maxLength={MAX_NOTE_TITLE}
            value={note.title}
            onChange={(event) => onEdit({ title: event.currentTarget.value })}
            onKeyDown={(event) => {
              if (event.key !== "Enter") return;
              event.preventDefault();
              event.currentTarget
                .closest("article")
                ?.querySelector("textarea")
                ?.focus();
            }}
          />
        </div>
        <div className={s.actions}>
          {isShared ? (
            <span className={s.shared}>
              <Eye size={16} /> Gracze to widzą
            </span>
          ) : null}
          {isFolder ? null : (
            <ShareButton
              isShared={isShared}
              onShare={(shared) => onShare(note, shared)}
            />
          )}
          <IconButton size={36} tooltip="Duplikuj" onClick={onDuplicate}>
            <Copy size={17} />
          </IconButton>
          <IconButton size={36} tooltip="Usuń" onClick={onRemove}>
            <Trash2 size={17} />
          </IconButton>
        </div>
      </header>

      {note.kind === "image" ? (
        <Picture
          campaignId={campaignId}
          note={note}
          onExpand={() => setExpandedId(note.id)}
        />
      ) : null}
      {note.kind === "file" ? (
        <FileView campaignId={campaignId} note={note} />
      ) : null}

      {isFolder ? null : (
        <Textarea
          variant="plain"
          className={s.text}
          aria-label={note.kind === "note" ? "Treść" : "Podpis"}
          placeholder={
            note.kind === "note"
              ? "Pisz tutaj…"
              : "Podpis, gracze też go zobaczą"
          }
          minRows={note.kind === "note" ? 6 : 1}
          maxLength={MAX_NOTE_TEXT}
          value={note.text}
          onChange={(event) => onEdit({ text: event.currentTarget.value })}
        />
      )}

      {canHold(note.kind) ? (
        <HandoutGallery
          campaignId={campaignId}
          notes={children}
          label={isFolder ? "W tym folderze" : "W tej notatce"}
          onOpen={({ id }) => onOpen(id)}
          onShare={onShare}
        >
          <li className={s.add}>
            <PlainButton onClick={onAddFiles}>
              <ImagePlus size={20} /> Dodaj pliki
            </PlainButton>
            <PlainButton onClick={onAddNote}>
              <FilePlus2 size={20} /> Dodaj notatkę
            </PlainButton>
          </li>
        </HandoutGallery>
      ) : null}

      <HandoutViewer
        campaignId={campaignId}
        notes={siblings}
        openId={expandedId}
        onOpen={setExpandedId}
        onShare={onShare}
      />
    </article>
  );
}
