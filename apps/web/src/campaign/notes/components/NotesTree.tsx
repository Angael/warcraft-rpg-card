/**
 * Why: the GM's materials as a tree, like files in an editor: a click opens, Ctrl/Cmd-click adds or takes a row from the
 * selection, Shift-click selects a range; dragging moves the row (or the whole selection) before, after or into a folder or
 * a note. The eye shows it to the players; the "…" menu and a right click rename, duplicate, move (for touch and keyboards)
 * or remove. With the keyboard: arrows walk and fold, Alt + arrows move the row, F2 renames, Delete removes, Escape
 * clears the selection. Files still being sent are rows too.
 * Use in: the notes page. Keep out: where a row lands (noteTree) and sending the change (callers).
 */
import { ghostAtPointer } from "@/lib/dragGhost";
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
  Mail,
  MoreHorizontal,
  Pencil,
  RotateCcw,
  Search,
  Trash2,
  X,
} from "lucide-react";
import {
  type CSSProperties,
  type KeyboardEvent,
  type MouseEvent,
  useEffect,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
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
/** The ghost is held by its icon, wherever the row was grabbed. */
const HOLD = [ghostAtPointer({ x: 22, y: 18 })];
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
        loading="eager"
        draggable={false}
      />
    );
  return (
    <span className={s.icon} data-kind={note.kind}>
      <NoteKindIcon note={note} isOpen={isOpen} size={16} />
    </span>
  );
}

/** What can be done to one row: the same in its "…" menu and on a right click. */
function RowActions({
  note,
  onRename,
  onShare,
  onDuplicate,
  onMove,
  onRemove,
}: {
  note: CampaignNote;
  onRename: () => void;
  onShare: () => void;
  onDuplicate: () => void;
  onMove: () => void;
  onRemove: () => void;
}) {
  const isShared = note.sharedAt !== null;
  return (
    <>
      <MenuItem leftSection={<Pencil size={15} />} onSelect={onRename}>
        Zmień nazwę
      </MenuItem>
      <MenuItem leftSection={<Copy size={15} />} onSelect={onDuplicate}>
        Duplikuj
      </MenuItem>
      <MenuItem leftSection={<FolderInput size={15} />} onSelect={onMove}>
        Przenieś do…
      </MenuItem>
      {note.kind === "folder" ? null : (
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
    </>
  );
}

/** The title written in place; Enter or leaving keeps it, Escape drops it. */
function RenameField({
  title,
  onDone,
}: { title: string; onDone: (title: string | null) => void }) {
  const done = useRef(false);
  const hasFocus = useRef(false);
  const ref = useRef<HTMLInputElement>(null);
  // After the menu that asked for it has closed and given the focus back to its trigger.
  useEffect(() => {
    const timer = setTimeout(() => ref.current?.focus(), 0);
    return () => clearTimeout(timer);
  }, []);
  const finish = (value: string | null) => {
    if (done.current) return;
    done.current = true;
    onDone(value);
  };
  return (
    <input
      ref={ref}
      className={s.rename}
      aria-label="Nowa nazwa"
      defaultValue={title}
      onFocus={(event) => {
        hasFocus.current = true;
        event.currentTarget.select();
      }}
      onClick={(event) => event.stopPropagation()}
      onPointerDown={(event) => event.stopPropagation()}
      onMouseDown={(event) => event.stopPropagation()}
      onKeyDown={(event) => {
        event.stopPropagation();
        if (event.key === "Enter") finish(event.currentTarget.value);
        if (event.key === "Escape") finish(null);
      }}
      onBlur={(event) => {
        if (hasFocus.current) finish(event.currentTarget.value);
      }}
    />
  );
}

type RowProps = {
  campaignId: string;
  row: TreeRow;
  isSelected: boolean;
  isFocusTarget: boolean;
  drop: DropPart | null;
  isDragged: boolean;
  isRenaming: boolean;
  onClick: (event: MouseEvent) => void;
  onContextMenu: (event: MouseEvent) => void;
  onRename: () => void;
  onRenamed: (title: string | null) => void;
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
  isRenaming,
  onClick,
  onContextMenu,
  onRename,
  onRenamed,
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
    disabled: path !== undefined || isRenaming,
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
      onClick={onClick}
      onContextMenu={onContextMenu}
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
      {isRenaming ? (
        <RenameField title={note.title} onDone={onRenamed} />
      ) : (
        <span className={cx(s.title, !note.title && s.untitled)}>
          {title}
          {path ? <small>{path}</small> : null}
        </span>
      )}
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
          {note.recipient ? (
            <Mail size={16} />
          ) : isShared ? (
            <Eye size={16} />
          ) : (
            <EyeOff size={16} />
          )}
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
          <RowActions
            note={note}
            onRename={onRename}
            onShare={onShare}
            onDuplicate={onDuplicate}
            onMove={onMove}
            onRemove={onRemove}
          />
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
  onRename: (note: CampaignNote, title: string) => void;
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
  onRename,
  onRetryUpload,
  onDismissUpload,
}: NotesTreeProps) {
  const [query, setQuery] = useState("");
  // The rows picked with Ctrl/Cmd or Shift; a plain click picks only the one it opens.
  const [picked, setPicked] = useState<ReadonlySet<string>>(
    () => new Set(selectedId ? [selectedId] : []),
  );
  const [anchorId, setAnchorId] = useState<string | null>(selectedId);
  const [seenSelected, setSeenSelected] = useState(selectedId);
  if (seenSelected !== selectedId) {
    setSeenSelected(selectedId);
    setPicked(new Set(selectedId ? [selectedId] : []));
    setAnchorId(selectedId);
  }
  const [renamingId, setRenamingId] = useState<string | null>(null);
  const [context, setContext] = useState<{
    note: CampaignNote;
    x: number;
    y: number;
  } | null>(null);
  const searchRef = useRef<HTMLInputElement>(null);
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

  const carriedRef = useRef((id: string): string[] => [id]);
  // Where the pointer is while a row is in the air: the row under it decides, not the dragged one's box.
  const latest = useRef({ notes, rows });
  latest.current = { notes, rows };
  useEffect(() => {
    if (!draggedId) return;
    const own = new Set(
      carriedRef
        .current(draggedId)
        .flatMap((id) => [...branchIds(latest.current.notes, id)]),
    );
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

  /** What a drag carries: the picked rows when it starts on one of them, without those inside another picked one. */
  const carried = (id: string): string[] => {
    if (!picked.has(id) || picked.size < 2) return [id];
    const inside = new Set(
      [...picked].flatMap((other) =>
        [...branchIds(notes, other)].filter((child) => child !== other),
      ),
    );
    return treeRows(notes, new Set())
      .map(({ note }) => note.id)
      .filter((other) => picked.has(other) && !inside.has(other));
  };
  carriedRef.current = carried;
  const finishDrag = () => {
    const row = rows.find(({ note }) => note.id === drop?.id);
    if (draggedId && drop && row) {
      const moving = carried(draggedId);
      const target = row.note.id;
      // Nothing lands inside itself.
      if (
        !moving.some((id) => branchIds(notes, id).has(target)) ||
        moving.length === 1
      ) {
        const place = placeAt(notes, row, drop.part);
        for (const id of moving) onPlace(id, place);
        if (drop.part === "inside") setOpen(drop.id, true);
      }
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
      case "F2":
        setRenamingId(note.id);
        break;
      case "Escape":
        if (picked.size < 2) return;
        setPicked(new Set(selectedId ? [selectedId] : []));
        break;
      default:
        return;
    }
    event.preventDefault();
  };

  const onRowClick = (event: MouseEvent, id: string) => {
    if (event.metaKey || event.ctrlKey) {
      const next = new Set(picked);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      setPicked(next);
      setAnchorId(id);
      setFocusedId(id);
      return;
    }
    if (event.shiftKey && anchorId && ids.includes(anchorId)) {
      const [from, to] = [ids.indexOf(anchorId), ids.indexOf(id)].sort(
        (a, b) => a - b,
      );
      setPicked(new Set(ids.slice(from, to + 1)));
      setFocusedId(id);
      return;
    }
    setPicked(new Set([id]));
    setAnchorId(id);
    setFocusedId(id);
    onOpen(id);
  };
  const actionsFor = (note: CampaignNote) => ({
    onRename: () => setRenamingId(note.id),
    onShare: () => onShare(note, note.sharedAt === null),
    onDuplicate: () => onDuplicate(note),
    onMove: () => onMove(note),
    onRemove: () => onRemove(note),
  });

  return (
    <div className={s.tree}>
      {notes.length > 7 || isSearching ? (
        <TextInput
          size="sm"
          type="search"
          aria-label="Szukaj w materiałach"
          placeholder="Szukaj w materiałach"
          ref={searchRef}
          leftSection={<Search size={15} />}
          rightSection={
            query ? (
              <PlainButton
                className={s.clear}
                aria-label="Wyczyść wyszukiwanie"
                onClick={() => {
                  setQuery("");
                  searchRef.current?.focus();
                }}
              >
                <X size={14} />
              </PlainButton>
            ) : null
          }
          value={query}
          onFocus={(event) => event.currentTarget.select()}
          onClick={(event) => event.currentTarget.select()}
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
          aria-label="Materiały"
          aria-multiselectable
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
                isSelected={note.id === selectedId || picked.has(note.id)}
                isRenaming={note.id === renamingId}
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
                onClick={(event) => onRowClick(event, note.id)}
                onContextMenu={(event) => {
                  event.preventDefault();
                  if (!picked.has(note.id)) setPicked(new Set([note.id]));
                  setContext({ note, x: event.clientX, y: event.clientY });
                }}
                onRenamed={(title) => {
                  setRenamingId(null);
                  if (title !== null && title.trim() !== note.title)
                    onRename(note, title.trim());
                  requestAnimationFrame(() => focusRow(note.id));
                }}
                onToggle={() => setOpen(note.id, !row.isOpen)}
                {...actionsFor(note)}
                onKeyDown={(event) => onKeyDown(event, row)}
              />
            );
          })}
        </div>
        {/* Nothing to say before the search, so no "empty" there. */}
        {isSearching && !rows.length ? (
          <p className={s.none}>Nic takiego tu nie ma.</p>
        ) : null}
        {createPortal(
          <DragOverlay dropAnimation={null} modifiers={HOLD}>
            {dragged ? (
              <div className={s.inAir}>
                <NoteIcon campaignId={campaignId} note={dragged} />
                <span className={s.title}>{dragged.title || "Bez tytułu"}</span>
                {carried(dragged.id).length > 1 ? (
                  <span className={s.count}>
                    +{carried(dragged.id).length - 1}
                  </span>
                ) : null}
              </div>
            ) : null}
          </DragOverlay>,
          document.body,
        )}
      </DndContext>
      {context ? (
        <Menu
          opened
          onChange={(opened) => {
            if (!opened) setContext(null);
          }}
          placement="bottom-start"
          offset={2}
          width={210}
          trigger={
            <span
              aria-hidden
              className={s.contextAnchor}
              style={{ left: context.x, top: context.y }}
            />
          }
        >
          <RowActions note={context.note} {...actionsFor(context.note)} />
        </Menu>
      ) : null}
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
