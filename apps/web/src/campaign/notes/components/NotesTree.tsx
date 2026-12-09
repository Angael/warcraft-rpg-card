/**
 * Why: the GM's notes as a tree, like files in an editor: a click opens, dragging moves a row before, after or into a
 * folder or a note, the eye shows it to the players, the "…" menu duplicates, moves (for touch and keyboards) or removes.
 * With the keyboard: arrows walk and fold, Alt + arrows move the row, Delete removes it. Files still being sent are rows too.
 * Use in: the notes page. Keep out: where a row lands (noteTree) and sending the change (callers).
 */
import { Menu, MenuDivider, MenuItem, PlainButton, TextInput, cx } from "@/ui";
import {
  type Announcements,
  DndContext,
  DragOverlay,
  MouseSensor,
  TouchSensor,
  useDraggable,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { type CampaignNote, branchIds } from "@wrpg/campaign";
import {
  ChevronRight,
  Copy,
  Eye,
  EyeOff,
  FolderInput,
  MoreHorizontal,
  RotateCcw,
  Search,
  Trash2,
  X,
} from "lucide-react";
import {
  type CSSProperties,
  type KeyboardEvent,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  type DropPart,
  type TreePlace,
  type TreeRow,
  dropPart,
  pathOf,
  placeAt,
  placeByKey,
  searchNotes,
  treeRows,
} from "../noteTree";
import { noteThumbUrl } from "../notesApi";
import type { PendingUpload } from "../notesStore";
import { NoteKindIcon } from "./NoteKindIcon";
import s from "./NotesTree.module.css";

const HOVER_OPEN_MS = 600;
const SILENT: Announcements = {
  onDragStart: () => undefined,
  onDragOver: () => undefined,
  onDragEnd: () => undefined,
  onDragCancel: () => undefined,
};

function NoteIcon({
  campaignId,
  note,
  isOpen,
}: { campaignId: string; note: CampaignNote; isOpen?: boolean }) {
  if (note.kind === "image")
    return (
      <img
        className={s.thumb}
        src={noteThumbUrl(campaignId, note.id)}
        alt=""
        loading="lazy"
        draggable={false}
      />
    );
  return (
    <span className={s.icon} data-kind={note.kind}>
      <NoteKindIcon note={note} isOpen={isOpen} size={16} />
    </span>
  );
}

type RowProps = {
  campaignId: string;
  row: TreeRow;
  isSelected: boolean;
  isFocusTarget: boolean;
  drop: DropPart | null;
  isDragged: boolean;
  onOpen: () => void;
  onToggle: () => void;
  onShare: () => void;
  onDuplicate: () => void;
  onMove: () => void;
  onRemove: () => void;
  onKeyDown: (event: KeyboardEvent) => void;
  /** Where a found note lies. */
  path?: string;
};

function Row({
  campaignId,
  row: { note, depth, hasChildren, isOpen },
  isSelected,
  isFocusTarget,
  drop,
  isDragged,
  onOpen,
  onToggle,
  onShare,
  onDuplicate,
  onMove,
  onRemove,
  onKeyDown,
  path,
}: RowProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { setNodeRef, listeners } = useDraggable({
    id: note.id,
    disabled: path !== undefined,
  });
  const title = note.title || "Bez tytułu";
  const isShared = note.sharedAt !== null;
  const isFolder = note.kind === "folder";
  return (
    <div
      ref={setNodeRef}
      {...listeners}
      role="treeitem"
      aria-label={title}
      aria-level={depth + 1}
      aria-selected={isSelected}
      aria-expanded={hasChildren ? isOpen : undefined}
      tabIndex={isFocusTarget ? 0 : -1}
      data-note-id={note.id}
      data-drop={drop ?? undefined}
      data-dragged={isDragged || undefined}
      data-menu={isMenuOpen || undefined}
      className={s.row}
      style={{ "--depth": depth } as CSSProperties}
      onClick={onOpen}
      onKeyDown={onKeyDown}
    >
      {hasChildren && path === undefined ? (
        <PlainButton
          className={s.fold}
          tabIndex={-1}
          aria-label={isOpen ? "Zwiń" : "Rozwiń"}
          data-open={isOpen || undefined}
          onClick={(event) => {
            event.stopPropagation();
            onToggle();
          }}
        >
          <ChevronRight size={14} />
        </PlainButton>
      ) : (
        <span className={s.fold} />
      )}
      <NoteIcon campaignId={campaignId} note={note} isOpen={isOpen} />
      <span className={cx(s.title, !note.title && s.untitled)}>
        {title}
        {path ? <small>{path}</small> : null}
      </span>
      {isFolder ? null : (
        <PlainButton
          className={s.eye}
          tabIndex={-1}
          aria-pressed={isShared}
          aria-label={`${isShared ? "Schowaj przed graczami" : "Pokaż graczom"}: ${title}`}
          onClick={(event) => {
            event.stopPropagation();
            onShare();
          }}
        >
          {isShared ? <Eye size={16} /> : <EyeOff size={16} />}
        </PlainButton>
      )}
      {/* The menu lives in a portal, but its events still pass through the row: they stop here. */}
      {/* biome-ignore lint/a11y/useKeyWithClickEvents: only stops events from reaching the row */}
      <span
        className={s.menuHolder}
        onClick={(event) => event.stopPropagation()}
        onPointerDown={(event) => event.stopPropagation()}
        onMouseDown={(event) => event.stopPropagation()}
        onTouchStart={(event) => event.stopPropagation()}
      >
        <Menu
          opened={isMenuOpen}
          onChange={setIsMenuOpen}
          placement="bottom-end"
          width={200}
          trigger={
            <PlainButton
              className={s.more}
              tabIndex={-1}
              aria-label={`Więcej: ${title}`}
            >
              <MoreHorizontal size={16} />
            </PlainButton>
          }
        >
          <MenuItem leftSection={<Copy size={15} />} onSelect={onDuplicate}>
            Duplikuj
          </MenuItem>
          <MenuItem leftSection={<FolderInput size={15} />} onSelect={onMove}>
            Przenieś do…
          </MenuItem>
          {isFolder ? null : (
            <MenuItem
              leftSection={isShared ? <EyeOff size={15} /> : <Eye size={15} />}
              onSelect={onShare}
            >
              {isShared ? "Schowaj przed graczami" : "Pokaż graczom"}
            </MenuItem>
          )}
          <MenuDivider />
          <MenuItem
            tone="danger"
            leftSection={<Trash2 size={15} />}
            onSelect={onRemove}
          >
            Usuń
          </MenuItem>
        </Menu>
      </span>
    </div>
  );
}

export interface NotesTreeProps {
  campaignId: string;
  notes: readonly CampaignNote[];
  uploads: readonly PendingUpload[];
  selectedId: string | null;
  closed: ReadonlySet<string>;
  /** The note that files in the air would go into. */
  fileTargetId: string | null;
  onClosedChange: (closed: Set<string>) => void;
  onOpen: (id: string) => void;
  onPlace: (id: string, place: TreePlace) => void;
  onShare: (note: CampaignNote, shared: boolean) => void;
  onRemove: (note: CampaignNote) => void;
  onDuplicate: (note: CampaignNote) => void;
  /** Asks where to: for touch and keyboards, where dragging is clumsy. */
  onMove: (note: CampaignNote) => void;
  onRetryUpload: (id: string) => void;
  onDismissUpload: (id: string) => void;
}

export function NotesTree({
  campaignId,
  notes,
  uploads,
  selectedId,
  closed,
  fileTargetId,
  onClosedChange,
  onOpen,
  onPlace,
  onShare,
  onRemove,
  onDuplicate,
  onMove,
  onRetryUpload,
  onDismissUpload,
}: NotesTreeProps) {
  const [query, setQuery] = useState("");
  const [focusedId, setFocusedId] = useState<string | null>(null);
  const [draggedId, setDraggedId] = useState<string | null>(null);
  const [drop, setDrop] = useState<{ id: string; part: DropPart } | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const isSearching = query.trim() !== "";
  const rows: TreeRow[] = isSearching
    ? searchNotes(notes, query).map((note) => ({
        note,
        depth: 0,
        hasChildren: false,
        isOpen: false,
      }))
    : treeRows(notes, closed);
  const ids = rows.map(({ note }) => note.id);
  const focusTarget =
    [focusedId, selectedId].find((id) => id && ids.includes(id)) ?? ids[0];
  const dragged = notes.find(({ id }) => id === draggedId);

  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 6 } }),
    useSensor(TouchSensor, {
      activationConstraint: { delay: 250, tolerance: 8 },
    }),
  );

  const setOpen = (id: string, isOpen: boolean) => {
    const next = new Set(closed);
    if (isOpen) next.delete(id);
    else next.add(id);
    onClosedChange(next);
  };
  const focusRow = (id: string | undefined) => {
    if (!id) return;
    setFocusedId(id);
    listRef.current
      ?.querySelector<HTMLElement>(`[data-note-id="${id}"]`)
      ?.focus();
  };

  // Where the pointer is while a row is in the air: the row under it decides, not the dragged one's box.
  const latest = useRef({ notes, rows });
  latest.current = { notes, rows };
  useEffect(() => {
    if (!draggedId) return;
    const own = branchIds(latest.current.notes, draggedId);
    const onMove = (event: PointerEvent | TouchEvent) => {
      const point = "touches" in event ? event.touches[0] : event;
      if (!point) return;
      const element = document
        .elementsFromPoint(point.clientX, point.clientY)
        .map((e) => e.closest<HTMLElement>("[data-note-id]"))
        .find((e) => e && listRef.current?.contains(e));
      const row = latest.current.rows.find(
        ({ note }) => note.id === element?.dataset.noteId,
      );
      if (!element || !row || own.has(row.note.id)) {
        setDrop(null);
        return;
      }
      const box = element.getBoundingClientRect();
      const part = dropPart(
        row.note.kind,
        (point.clientY - box.top) / box.height,
      );
      setDrop((current) =>
        current?.id === row.note.id && current.part === part
          ? current
          : { id: row.note.id, part },
      );
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("touchmove", onMove);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("touchmove", onMove);
    };
  }, [draggedId]);

  // Held over a folded note, it opens.
  const hovered =
    drop?.part === "inside" && closed.has(drop.id) ? drop.id : null;
  const openHovered = useRef(setOpen);
  openHovered.current = setOpen;
  useEffect(() => {
    if (!hovered) return;
    const timer = setTimeout(
      () => openHovered.current(hovered, true),
      HOVER_OPEN_MS,
    );
    return () => clearTimeout(timer);
  }, [hovered]);

  const finishDrag = () => {
    const row = rows.find(({ note }) => note.id === drop?.id);
    if (draggedId && drop && row) {
      onPlace(draggedId, placeAt(notes, row, drop.part));
      if (drop.part === "inside") setOpen(drop.id, true);
    }
    setDraggedId(null);
    setDrop(null);
  };

  const onKeyDown = (event: KeyboardEvent, { note, ...row }: TreeRow) => {
    if (event.target !== event.currentTarget) return;
    const index = ids.indexOf(note.id);
    if (event.altKey) {
      const place = isSearching ? null : placeByKey(notes, note, event.key);
      if (!place) return;
      event.preventDefault();
      onPlace(note.id, place);
      if (place.parentId) setOpen(place.parentId, true);
      requestAnimationFrame(() => focusRow(note.id));
      return;
    }
    switch (event.key) {
      case "Enter":
      case " ":
        onOpen(note.id);
        break;
      case "ArrowDown":
        focusRow(ids[index + 1]);
        break;
      case "ArrowUp":
        focusRow(ids[index - 1]);
        break;
      case "Home":
        focusRow(ids[0]);
        break;
      case "End":
        focusRow(ids.at(-1));
        break;
      case "ArrowRight":
        if (row.isOpen) focusRow(ids[index + 1]);
        else if (row.hasChildren) setOpen(note.id, true);
        break;
      case "ArrowLeft":
        if (row.isOpen) setOpen(note.id, false);
        else focusRow(note.parentId ?? undefined);
        break;
      case "Delete":
        onRemove(note);
        break;
      default:
        return;
    }
    event.preventDefault();
  };

  return (
    <div className={s.tree}>
      {notes.length > 7 || isSearching ? (
        <TextInput
          size="sm"
          type="search"
          aria-label="Szukaj w notatkach"
          placeholder="Szukaj w notatkach"
          leftSection={<Search size={15} />}
          value={query}
          onChange={(event) => setQuery(event.currentTarget.value)}
        />
      ) : null}
      <DndContext
        sensors={sensors}
        // Dragging is for the pointer; the keyboard has Alt + arrows and keeps the focus on the row.
        accessibility={{ announcements: SILENT }}
        onDragStart={({ active }) => setDraggedId(String(active.id))}
        onDragEnd={finishDrag}
        onDragCancel={() => {
          setDraggedId(null);
          setDrop(null);
        }}
      >
        <div
          ref={listRef}
          role="tree"
          aria-label="Notatki"
          className={s.list}
          data-dragging={draggedId ? true : undefined}
        >
          {rows.map((row) => {
            const { note } = row;
            return (
              <Row
                key={note.id}
                campaignId={campaignId}
                row={row}
                isSelected={note.id === selectedId}
                isFocusTarget={note.id === focusTarget}
                isDragged={note.id === draggedId}
                drop={
                  note.id === drop?.id
                    ? drop.part
                    : note.id === fileTargetId
                      ? "inside"
                      : null
                }
                path={
                  isSearching
                    ? pathOf(notes, note)
                        .map(({ title }) => title)
                        .join(" / ")
                    : undefined
                }
                onOpen={() => {
                  setFocusedId(note.id);
                  onOpen(note.id);
                }}
                onToggle={() => setOpen(note.id, !row.isOpen)}
                onShare={() => onShare(note, note.sharedAt === null)}
                onDuplicate={() => onDuplicate(note)}
                onMove={() => onMove(note)}
                onRemove={() => onRemove(note)}
                onKeyDown={(event) => onKeyDown(event, row)}
              />
            );
          })}
        </div>
        {/* Nothing to say before the search, so no "empty" there. */}
        {isSearching && !rows.length ? (
          <p className={s.none}>Nic takiego tu nie ma.</p>
        ) : null}
        <DragOverlay dropAnimation={null}>
          {dragged ? (
            <div className={s.inAir}>
              <NoteIcon campaignId={campaignId} note={dragged} />
              <span className={s.title}>{dragged.title || "Bez tytułu"}</span>
            </div>
          ) : null}
        </DragOverlay>
      </DndContext>
      {uploads.length ? (
        <ul className={s.uploads} aria-label="Wysyłane pliki">
          {uploads.map((upload) => (
            <li key={upload.id} data-failed={upload.error ? true : undefined}>
              <span className={s.title}>
                {upload.title}
                {upload.error ? (
                  <span className={s.problem} role="alert">
                    {upload.error}
                  </span>
                ) : null}
              </span>
              {upload.error ? (
                <>
                  {upload.canRetry ? (
                    <PlainButton
                      className={s.uploadButton}
                      aria-label={`Spróbuj ponownie: ${upload.title}`}
                      onClick={() => onRetryUpload(upload.id)}
                    >
                      <RotateCcw size={15} />
                    </PlainButton>
                  ) : null}
                  <PlainButton
                    className={s.uploadButton}
                    aria-label={`Porzuć: ${upload.title}`}
                    onClick={() => onDismissUpload(upload.id)}
                  >
                    <X size={16} />
                  </PlainButton>
                </>
              ) : (
                <progress
                  value={upload.progress}
                  aria-label={`Wysyłanie: ${upload.title}`}
                />
              )}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
