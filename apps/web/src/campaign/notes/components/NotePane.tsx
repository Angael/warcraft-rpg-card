/**
 * Why: one note of the GM, opened for work. All of it is one sheet: title and text are written straight on it and save themselves. A picture
 * fills the space, to zoom and move in place, and goes full screen; what lies in a note is at the foot of the sheet.
 * Use in: the notes page. Keep out: the tree (NotesTree), saving (callers pass `onEdit`).
 */
import {
  Button,
  IconButton,
  Menu,
  MenuDivider,
  MenuItem,
  Text,
  Title,
  ZoomButton,
  ZoomControls,
  ZoomStage,
  useZoom,
} from "@/ui";
import {
  type CampaignCharacter,
  type CampaignNote,
  MAX_NOTE_TITLE,
  type NoteMap,
  type Shape,
  canHold,
  childrenOf,
} from "@wrpg/campaign";
import {
  ArrowLeft,
  Copy,
  Expand,
  Eye,
  EyeOff,
  Image as ImageIcon,
  Mail,
  MoreHorizontal,
  PenLine,
  Plus,
  Trash2,
} from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";
import { PinDay } from "../../world/components/PinDay";
import { usePictureEditor } from "../drawing/usePictureEditor";
import { materialsPath, notePath } from "../noteActions";
import { pathOf } from "../noteTree";
import { noteFileUrl, noteThumbUrl } from "../notesApi";
import { HandoutGallery } from "./HandoutGallery";
import { FileView, HandoutViewer } from "./HandoutViewer";
import { NoteBody } from "./NoteBody";
import s from "./NotePane.module.css";
import { PictureActions } from "./PictureActions";

/**
 * The one button that matters at the table: shown to the players or not, as one compact toggle. A drawn-on picture is
 * shown with its drawing; whether the players keep getting the drawing is in the "⋯" menu (NoteMenu).
 */
export function ShareButton({
  isShared,
  hasDrawing,
  onShare,
}: {
  isShared: boolean;
  hasDrawing: boolean;
  onShare: (shared: boolean, drawing?: boolean) => void;
}) {
  if (isShared)
    return (
      <Button
        size="compact-md"
        variant="light"
        aria-pressed
        aria-label="Schowaj przed graczami"
        leftSection={<Eye size={15} />}
        onClick={() => onShare(false)}
      >
        Widoczne
      </Button>
    );
  return (
    <Button
      size="compact-md"
      aria-pressed={false}
      leftSection={<EyeOff size={15} />}
      onClick={() => onShare(true, hasDrawing ? true : undefined)}
    >
      Pokaż graczom
    </Button>
  );
}

type Delivery = {
  recipients: readonly Pick<
    CampaignCharacter,
    "participantId" | "name" | "ownerName"
  >[];
  onDeliver: (recipient: string) => void;
};

/** The rarer actions of the open item. */
function NoteMenu({
  delivery,
  drawing,
  onDrawing,
  onDuplicate,
  onRemove,
}: {
  delivery?: Delivery;
  /** A shared picture with a drawing: whether the players get it. */
  drawing?: { isShown: boolean };
  onDrawing: (shown: boolean) => void;
  onDuplicate: () => void;
  onRemove: () => void;
}) {
  const [opened, setOpened] = useState(false);
  return (
    <Menu
      opened={opened}
      onChange={setOpened}
      width={240}
      placement="bottom-end"
      trigger={
        <IconButton size={32} tooltip="Więcej">
          <MoreHorizontal size={17} />
        </IconButton>
      }
    >
      {drawing ? (
        <MenuItem
          leftSection={
            drawing.isShown ? <ImageIcon size={16} /> : <PenLine size={16} />
          }
          onSelect={() => onDrawing(!drawing.isShown)}
        >
          {drawing.isShown ? "Pokazuj bez rysunków" : "Pokazuj z rysunkami"}
        </MenuItem>
      ) : null}
      {delivery?.recipients.map(({ participantId, name, ownerName }) => (
        <MenuItem
          key={participantId}
          leftSection={<Mail size={15} />}
          onSelect={() => delivery.onDeliver(participantId)}
        >
          Tylko {name} ({ownerName})
        </MenuItem>
      ))}
      <MenuItem leftSection={<Copy size={16} />} onSelect={onDuplicate}>
        Duplikuj
      </MenuItem>
      <MenuDivider />
      <MenuItem
        tone="danger"
        leftSection={<Trash2 size={16} />}
        onSelect={onRemove}
      >
        Usuń
      </MenuItem>
    </Menu>
  );
}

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
  const editor = usePictureEditor({ note, onDraw, onMap });
  return (
    <section
      className={s.picture}
      // biome-ignore lint/a11y/noNoninteractiveTabindex: + − 0 1 R and arrows work on the picture
      tabIndex={0}
      aria-label={`Obraz: ${note.title || "bez tytułu"}`}
      onKeyDown={(event) => {
        const { target, currentTarget } = event;
        // Popovers are children only for React.
        if (!currentTarget.contains(target as Node)) return;
        if (
          editor.onKey(event.nativeEvent) ||
          (target === currentTarget && zoom.onKey(event))
        )
          event.preventDefault();
      }}
    >
      <ZoomStage
        zoom={zoom}
        src={noteFileUrl(campaignId, note.id)}
        previewSrc={noteThumbUrl(campaignId, note.id)}
        alt={note.title || "Obraz"}
        overlay={editor.overlay}
      >
        {editor.guide(zoom)}
      </ZoomStage>
      {editor.bar(zoom, {
        zoom: (
          <ZoomControls zoom={zoom}>
            <ZoomButton label="Pełny ekran" onClick={onExpand}>
              <Expand size={17} />
            </ZoomButton>
          </ZoomControls>
        ),
        actions: (
          <PictureActions key={note.id} campaignId={campaignId} note={note} />
        ),
      })}
    </section>
  );
}

export function NotePane({
  recipients,
  onDeliver,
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
  today,
  onPin,
}: {
  campaignId: string;
  notes: readonly CampaignNote[];
  note: CampaignNote;
  /** Just made: the GM names it first. */
  isNew: boolean;
  onEdit: (change: { title?: string; text?: string }) => void;
  onShare: (note: CampaignNote, shared: boolean, drawing?: boolean) => void;
  /** Pictures, this one or one paged to full screen: the whole new drawing, or the scale. */
  onDraw: (id: string, drawing: Shape[]) => void;
  onMap: (id: string, map: NoteMap | null) => void;
  onOpen: (id: string) => void;
  onRemove: () => void;
  /** Into this note. */
  onAddNote: () => void;
  onAddFiles: () => void;
  onDuplicate: () => void;
  /** Today in the campaign's calendar; absent: it has none. */
  today?: number;
  onPin?: (day: number | null) => void;
} & Delivery) {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const isShared = note.sharedAt !== null;
  const above = pathOf(notes, note);
  const children = childrenOf(notes, note.id);
  const siblings = childrenOf(notes, note.parentId);
  const isFolder = note.kind === "folder";
  const insideLabel = isFolder ? "W tym folderze" : "W tej notatce";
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
          tooltip="Wróć do materiałów"
          component={Link}
          to={materialsPath(campaignId)}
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
          onDraw={(drawing) => onDraw(note.id, drawing)}
          onMap={(map) => onMap(note.id, map)}
        />
      ) : null}
      {note.kind === "file" ? (
        <FileView campaignId={campaignId} note={note} />
      ) : null}

      {isFolder ? null : (
        <NoteBody
          key={note.id}
          className={s.text}
          hasBar={note.kind === "note"}
          text={note.text}
          label={note.kind === "note" ? "Treść" : "Podpis"}
          placeholder={
            note.kind === "note"
              ? "Pisz tutaj…"
              : "Podpis, gracze też go zobaczą"
          }
          onChange={(text) => onEdit({ text })}
        />
      )}

      {/* After the content, so Tab goes from the title straight into the text; the grid shows it beside the title. */}
      <div className={s.actions}>
        {isFolder || today === undefined || !onPin ? null : (
          <PinDay
            campaignId={campaignId}
            day={note.day}
            today={today}
            onPin={onPin}
          />
        )}
        {note.recipient ? (
          <Button
            size="compact-md"
            variant="light"
            leftSection={<Mail size={15} />}
            aria-label="Cofnij prywatne udostępnienie"
            onClick={() => onShare(note, false)}
          >
            Tylko{" "}
            {recipients.find((c) => c.participantId === note.recipient)?.name ??
              "wybrany gracz"}{" "}
            · Cofnij
          </Button>
        ) : isFolder ? null : (
          <ShareButton
            isShared={isShared}
            hasDrawing={Boolean(note.drawing?.length)}
            onShare={(shared, drawing) => onShare(note, shared, drawing)}
          />
        )}
        <NoteMenu
          delivery={
            !isShared && !isFolder ? { recipients, onDeliver } : undefined
          }
          drawing={
            isShared && note.drawing?.length
              ? { isShown: !note.drawingHidden }
              : undefined
          }
          onDrawing={(shown) => onShare(note, true, shown)}
          onDuplicate={onDuplicate}
          onRemove={onRemove}
        />
      </div>

      {canHold(note.kind) ? (
        <section className={s.inside} aria-label={insideLabel}>
          <div className={s.insideHead}>
            {children.length ? (
              <Title order={2} className={s.insideTitle}>
                {insideLabel}
              </Title>
            ) : (
              <Text as="span" size="sm" color="muted">
                {isFolder ? "Dodaj do folderu:" : "Dodaj do notatki:"}
              </Text>
            )}
            <Button
              size="compact-md"
              variant="subtle"
              leftSection={<Plus size={16} />}
              aria-label="Dodaj pliki"
              onClick={onAddFiles}
            >
              Plik
            </Button>
            <Button
              size="compact-md"
              variant="subtle"
              leftSection={<Plus size={16} />}
              aria-label="Dodaj notatkę"
              onClick={onAddNote}
            >
              Notatka
            </Button>
          </div>
          {children.length ? (
            <HandoutGallery
              campaignId={campaignId}
              notes={children}
              label={insideLabel}
              onOpen={({ id }) => onOpen(id)}
              onShare={onShare}
            />
          ) : null}
        </section>
      ) : null}

      <HandoutViewer
        campaignId={campaignId}
        notes={siblings}
        openId={expandedId}
        onOpen={setExpandedId}
        onShare={onShare}
        onDraw={({ id }, drawing) => onDraw(id, drawing)}
        onMap={({ id }, map) => onMap(id, map)}
      />
    </article>
  );
}
