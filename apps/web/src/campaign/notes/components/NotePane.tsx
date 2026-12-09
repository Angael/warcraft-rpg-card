/**
 * Why: one note of the GM, opened for work. Title and text are written straight on the page and save themselves. A picture
 * fills the space, to zoom and move in place, and goes full screen; what lies in a note is shown under its text.
 * Use in: the notes page. Keep out: the tree (NotesTree), saving (callers pass `onEdit`).
 */
import {
  Button,
  IconButton,
  Menu,
  MenuItem,
  PlainButton,
  Switch,
  ZoomButton,
  ZoomControls,
  ZoomStage,
  useZoom,
} from "@/ui";
import {
  type CampaignNote,
  MAX_NOTE_TITLE,
  type NoteMap,
  type Shape,
  canHold,
  childrenOf,
} from "@wrpg/campaign";
import {
  ArrowLeft,
  ChevronDown,
  Copy,
  Expand,
  Eye,
  EyeOff,
  FilePlus2,
  Image as ImageIcon,
  ImagePlus,
  PenLine,
  Trash2,
} from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";
import {
  DrawToolbar,
  ModeSwitch,
  ScalePrompt,
  TextPrompt,
} from "../drawing/DrawToolbar";
import { DrawingLayer } from "../drawing/DrawingLayer";
import { MapSettings } from "../drawing/MapSettings";
import { useDrawingEditor } from "../drawing/useDrawingEditor";
import { notePath } from "../noteActions";
import { pathOf } from "../noteTree";
import { noteFileUrl, noteThumbUrl } from "../notesApi";
import { HandoutGallery } from "./HandoutGallery";
import { FileView, HandoutViewer } from "./HandoutViewer";
import { NoteBody } from "./NoteBody";
import s from "./NotePane.module.css";
import { PictureActions } from "./PictureActions";

/**
 * The one button that matters at the table. A drawn-on picture asks whether the players get the drawing too, and
 * while shown the GM can change that.
 */
export function ShareButton({
  isShared,
  drawing,
  onShare,
}: {
  isShared: boolean;
  /** A picture with a drawing: whether the players get it. */
  drawing?: { isShown: boolean };
  onShare: (shared: boolean, drawing?: boolean) => void;
}) {
  const [opened, setOpened] = useState(false);
  if (drawing && isShared)
    return (
      <>
        <Switch
          label="Z rysunkami"
          checked={drawing.isShown}
          onChange={(event) => onShare(true, event.currentTarget.checked)}
        />
        <Button
          variant="light"
          leftSection={<EyeOff size={16} />}
          onClick={() => onShare(false)}
        >
          Schowaj
        </Button>
      </>
    );
  if (drawing)
    return (
      <Menu
        opened={opened}
        onChange={setOpened}
        width={230}
        placement="bottom-end"
        trigger={
          <Button
            leftSection={<Eye size={16} />}
            rightSection={<ChevronDown size={15} />}
          >
            Pokaż graczom
          </Button>
        }
      >
        <MenuItem
          leftSection={<PenLine size={16} />}
          onSelect={() => onShare(true, true)}
        >
          Z rysunkami
        </MenuItem>
        <MenuItem
          leftSection={<ImageIcon size={16} />}
          onSelect={() => onShare(true, false)}
        >
          Bez rysunków
        </MenuItem>
      </Menu>
    );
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

const NO_SHAPES: Shape[] = [];

function Picture({
  campaignId,
  note,
  onExpand,
  onDraw,
  onMap,
}: {
  campaignId: string;
  note: CampaignNote;
  onExpand: () => void;
  onDraw: (drawing: Shape[]) => void;
  onMap: (map: NoteMap | null) => void;
}) {
  const width = note.file?.width ?? 1;
  const height = note.file?.height ?? 1;
  const zoom = useZoom({ pictureKey: note.id, picture: { width, height } });
  const shapes = note.drawing ?? NO_SHAPES;
  const session = useDrawingEditor({ noteId: note.id, shapes, onDraw });
  const isDrawing = session.mode === "draw";
  return (
    <section
      className={s.picture}
      // biome-ignore lint/a11y/noNoninteractiveTabindex: + − 0 1 R and arrows work on the picture
      tabIndex={0}
      aria-label={`Obraz: ${note.title || "bez tytułu"}`}
      onKeyDown={(event) => {
        if (event.target !== event.currentTarget) return;
        const isUndo =
          (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "z";
        if (isDrawing && isUndo) session.undo();
        else if (
          isDrawing &&
          (event.key === "Delete" || event.key === "Backspace")
        )
          session.removeSelected();
        else if (!zoom.onKey(event)) return;
        event.preventDefault();
      }}
    >
      <div className={s.stageBox}>
        <ZoomStage
          zoom={zoom}
          className={s.stage}
          src={noteFileUrl(campaignId, note.id)}
          previewSrc={noteThumbUrl(campaignId, note.id)}
          alt={note.title || "Obraz"}
          overlay={(scale) => (
            <DrawingLayer
              width={width}
              height={height}
              scale={scale}
              shapes={shapes}
              map={note.map}
              editor={session.editor}
            />
          )}
        />
        {session.textAt ? (
          <TextPrompt
            key={session.textAt.join()}
            onAdd={session.addText}
            onCancel={session.cancelText}
          />
        ) : null}
        {session.scaleSegment && note.map ? (
          <ScalePrompt
            key={session.scaleSegment.join()}
            segment={session.scaleSegment}
            map={note.map}
            onScale={(map) => {
              onMap(map);
              session.doneScale();
            }}
            onCancel={session.doneScale}
          />
        ) : null}
      </div>
      {isDrawing ? (
        <DrawToolbar session={session} isMap={Boolean(note.map)} />
      ) : null}
      <div className={s.bar}>
        <ZoomControls zoom={zoom}>
          <ZoomButton label="Pełny ekran" onClick={onExpand}>
            <Expand size={17} />
          </ZoomButton>
        </ZoomControls>
        <div className={s.barEnd}>
          <ModeSwitch mode={session.mode} onChange={session.setMode} />
          <MapSettings
            map={note.map}
            onChange={onMap}
            onMeasure={() => {
              session.setMode("draw");
              session.setTool("scale");
            }}
          />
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
  onDraw,
  onMap,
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
  onShare: (note: CampaignNote, shared: boolean, drawing?: boolean) => void;
  /** Pictures: the whole new drawing, or what makes it a map. */
  onDraw: (drawing: Shape[]) => void;
  onMap: (map: NoteMap | null) => void;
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
                ?.querySelector<HTMLElement>("[data-note-body], section")
                ?.focus();
            }}
          />
        </div>
      </header>

      {note.kind === "image" ? (
        <Picture
          campaignId={campaignId}
          note={note}
          onExpand={() => setExpandedId(note.id)}
          onDraw={onDraw}
          onMap={onMap}
        />
      ) : null}
      {note.kind === "file" ? (
        <FileView campaignId={campaignId} note={note} />
      ) : null}

      {isFolder ? null : (
        <NoteBody
          key={note.id}
          className={s.text}
          text={note.text}
          label={note.kind === "note" ? "Treść" : "Podpis"}
          placeholder={
            note.kind === "note"
              ? "Pisz tutaj…"
              : "Podpis, gracze też go zobaczą"
          }
          minRows={note.kind === "note" ? 6 : 1}
          onChange={(text) => onEdit({ text })}
        />
      )}

      {/* After the content, so Tab goes from the title straight into the text; the grid shows it beside the title. */}
      <div className={s.actions}>
        {isShared ? (
          <span className={s.shared}>
            <Eye size={16} /> Gracze to widzą
          </span>
        ) : null}
        {isFolder ? null : (
          <ShareButton
            isShared={isShared}
            drawing={
              note.drawing?.length
                ? { isShown: !note.drawingHidden }
                : undefined
            }
            onShare={(shared, drawing) => onShare(note, shared, drawing)}
          />
        )}
        <IconButton size={36} tooltip="Duplikuj" onClick={onDuplicate}>
          <Copy size={17} />
        </IconButton>
        <IconButton size={36} tooltip="Usuń" onClick={onRemove}>
          <Trash2 size={17} />
        </IconButton>
      </div>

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
