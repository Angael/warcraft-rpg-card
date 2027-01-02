/**
 * Why: the GM's materials as a tree, like files in an editor: a click opens, Ctrl/Cmd-click adds or takes a row from the
 * selection, Shift-click selects a range; dragging moves the row (or the whole selection) before, after or into a folder or
 * a note. The eye shows it to the players; the "…" menu and a right click rename, duplicate, move (for touch and keyboards)
 * or remove. With the keyboard: arrows walk and fold, Alt + arrows move the row, F2 renames, Delete removes, Escape
 * clears the selection. Only the rows on screen are drawn. The search stays above, and the rows scroll in the height
 * the page leaves (on a phone with the page).
 * Use in: the notes page. Keep out: where a row lands (noteTree), sending the change (callers), files being sent (UploadDock).
 */
import { ghostAtPointer } from "@/lib/dragGhost";
import { useMediaQuery } from "@/lib/useMediaQuery";
import { useVisibleRows } from "@/lib/useVisibleRows";
import {
  Menu,
  MenuDivider,
  MenuItem,
  PlainButton,
  ScrollShade,
  TextInput,
  Tooltip,
  cx,
} from "@/ui";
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
import { type CampaignNote, MAX_NOTE_TITLE, branchIds } from "@wrpg/campaign";
import {
  ChevronRight,
  Copy,
  Eye,
  EyeOff,
  FolderInput,
  Mail,
  MoreHorizontal,
  Pencil,
  Search,
  Trash2,
  X,
} from "lucide-react";
import {
  type CSSProperties,
  type KeyboardEvent,
  type MouseEvent,
  useEffect,
  useLayoutEffect,
  useMemo,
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
import { NoteKindIcon } from "./NoteKindIcon";
import s from "./NotesTree.module.css";

const HOVER_OPEN_MS = 600;
/** Px: for a mouse and for fingers; a found note has its place under its name. */
const ROW = { mouse: 32, touch: 44, foundMouse: 44, foundTouch: 52 };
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

/** The title written in place; Enter or leaving keeps it, Escape drops it. `byKey`: the focus should stay in the tree. */
function RenameField({
  title,
  onDone,
}: { title: string; onDone: (title: string | null, byKey: boolean) => void }) {
  const done = useRef(false);
  const hasFocus = useRef(false);
  const ref = useRef<HTMLInputElement>(null);
  // After the menu that asked for it has closed and given the focus back to its trigger.
  useEffect(() => {
    const timer = setTimeout(() => ref.current?.focus(), 0);
    return () => clearTimeout(timer);
  }, []);
  const finish = (value: string | null, byKey: boolean) => {
    if (done.current) return;
    done.current = true;
    onDone(value, byKey);
  };
  return (
    <input
      ref={ref}
      className={s.rename}
      data-naming
      aria-label="Nowa nazwa"
      defaultValue={title}
      maxLength={MAX_NOTE_TITLE}
      onFocus={(event) => {
        hasFocus.current = true;
        event.currentTarget.select();
      }}
      onClick={(event) => event.stopPropagation()}
      onPointerDown={(event) => event.stopPropagation()}
      onMouseDown={(event) => event.stopPropagation()}
      onKeyDown={(event) => {
        event.stopPropagation();
        if (event.key === "Enter") finish(event.currentTarget.value, true);
        if (event.key === "Escape") finish(null, true);
      }}
      onBlur={(event) => {
        if (hasFocus.current) finish(event.currentTarget.value, false);
      }}
    />
  );
}

const rowOf = (list: HTMLElement | null, id: string) =>
  list?.querySelector<HTMLElement>(`[data-note-id="${CSS.escape(id)}"]`);

type RowProps = {
  campaignId: string;
  row: TreeRow;
  /** From the top of the list, px. */
  top: number;
  isSelected: boolean;
  /** Beside the tree now; not always among the picked ones. */
  isCurrent: boolean;
  isFocusTarget: boolean;
  drop: DropPart | null;
  isDragged: boolean;
  isRenaming: boolean;
  isMenuOpen: boolean;
  onClick: (event: MouseEvent) => void;
  onContextMenu: (event: MouseEvent) => void;
  /** The "…" button was pressed. */
  onMore: (button: HTMLElement) => void;
  onRenamed: (title: string | null, byKey: boolean) => void;
  onToggle: () => void;
  onShare: () => void;
  onKeyDown: (event: KeyboardEvent) => void;
  /** Where a found note lies. */
  path?: string;
};

function Row({
  campaignId,
  row: { note, depth, hasChildren, isOpen, position, siblings },
  top,
  isSelected,
  isCurrent,
  isFocusTarget,
  drop,
  isDragged,
  isRenaming,
  isMenuOpen,
  onClick,
  onContextMenu,
  onMore,
  onRenamed,
  onToggle,
  onShare,
  onKeyDown,
  path,
}: RowProps) {
  const { setNodeRef, listeners } = useDraggable({
    id: note.id,
    disabled: path !== undefined || isRenaming,
  });
  const nameRef = useRef<HTMLSpanElement>(null);
  /** The name does not fit: a tooltip has all of it. */
  const [isCut, setIsCut] = useState(false);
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
      aria-posinset={position}
      aria-setsize={siblings}
      aria-selected={isSelected}
      aria-current={isCurrent || undefined}
      aria-expanded={hasChildren ? isOpen : undefined}
      tabIndex={isFocusTarget ? 0 : -1}
      data-note-id={note.id}
      data-drop={drop ?? undefined}
      data-dragged={isDragged || undefined}
      data-menu={isMenuOpen || undefined}
      className={s.row}
      style={{ "--depth": depth, top } as CSSProperties}
      onClick={onClick}
      onContextMenu={onContextMenu}
      onKeyDown={onKeyDown}
      onMouseEnter={() => {
        const box = nameRef.current;
        setIsCut(box !== null && box.scrollWidth > box.clientWidth);
      }}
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
        // Always here: a name replaced under the mouse between its press and release would lose the click.
        <Tooltip
          label={title}
          placement="top-start"
          openDelay={450}
          disabled={!isCut}
        >
          <span
            ref={nameRef}
            className={cx(s.title, !note.title && s.untitled)}
          >
            {title}
            {path ? <small>{path}</small> : null}
          </span>
        </Tooltip>
      )}
      {isRenaming ? null : (
        <PlainButton
          className={s.more}
          tabIndex={-1}
          aria-label={`Więcej: ${title}`}
          aria-haspopup="menu"
          aria-expanded={isMenuOpen}
          onClick={(event) => {
            event.stopPropagation();
            onMore(event.currentTarget);
          }}
        >
          <MoreHorizontal size={16} />
        </PlainButton>
      )}
      {isFolder || isRenaming ? null : (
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
    </div>
  );
}

export interface NotesTreeProps {
  campaignId: string;
  notes: readonly CampaignNote[];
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
  /** The row whose name is being written; a new folder starts like this. */
  renamingId: string | null;
  onRenamingChange: (id: string | null) => void;
}

export function NotesTree({
  campaignId,
  notes,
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
  renamingId,
  onRenamingChange,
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
  const [context, setContext] = useState<{
    note: CampaignNote;
    x: number;
    y: number;
    /** From the "…" button; otherwise a right click. */
    fromButton?: boolean;
  } | null>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const [focusedId, setFocusedId] = useState<string | null>(null);
  /** A new object each time: the same row can be asked for again. */
  const [focusAsk, setFocusAsk] = useState<{ id: string } | null>(null);
  const [draggedId, setDraggedId] = useState<string | null>(null);
  const [drop, setDrop] = useState<{ id: string; part: DropPart } | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const isSearching = query.trim() !== "";
  const rows = useMemo(
    (): TreeRow[] =>
      query.trim()
        ? searchNotes(notes, query).map((note, index, found) => ({
            note,
            depth: 0,
            hasChildren: false,
            isOpen: false,
            position: index + 1,
            siblings: found.length,
          }))
        : treeRows(notes, closed),
    [notes, closed, query],
  );
  const deepest = useMemo(
    () => rows.reduce((most, { depth }) => Math.max(most, depth), 1),
    [rows],
  );
  const ids = useMemo(() => rows.map(({ note }) => note.id), [rows]);
  const focusTarget =
    [focusedId, selectedId].find((id) => id && ids.includes(id)) ?? ids[0];
  // A new folder is not among the found ones.
  if (renamingId && isSearching && !ids.includes(renamingId)) setQuery("");

  const isTouch = useMediaQuery("(pointer: coarse)");
  const rowHeight = isSearching
    ? isTouch
      ? ROW.foundTouch
      : ROW.foundMouse
    : isTouch
      ? ROW.touch
      : ROW.mouse;
  const { from, to } = useVisibleRows(listRef, rows.length, rowHeight);
  // These stay drawn out of sight: without its row a focus, a name being written or a drag by touch would be lost.
  const kept = new Set([focusTarget, selectedId, renamingId, draggedId]);
  const drawn = rows.flatMap((row, index) =>
    (index >= from && index < to) || kept.has(row.note.id)
      ? [{ row, index }]
      : [],
  );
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
    setFocusAsk({ id });
  };
  // After the row is drawn: it may have been out of sight until now.
  useLayoutEffect(() => {
    const row = focusAsk && rowOf(listRef.current, focusAsk.id);
    row?.focus();
    // A moved row has the focus already, and a second one scrolls nothing.
    row?.scrollIntoView({ block: "nearest" });
  }, [focusAsk]);
  // What was just made or opened from elsewhere is in sight. On a phone the page would jump under the finger instead.
  const isWide = useMediaQuery("(min-width: 993px)");
  useLayoutEffect(() => {
    if (isWide && selectedId)
      rowOf(listRef.current, selectedId)?.scrollIntoView({ block: "nearest" });
  }, [isWide, selectedId]);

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
    let last: { clientX: number; clientY: number } | undefined;
    const onMove = (event: PointerEvent | TouchEvent) => {
      last = "touches" in event ? event.touches[0] : event;
      look();
    };
    // The list also scrolls by itself under a pointer held at its edge.
    const look = () => {
      const point = last;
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
    window.addEventListener("scroll", look, true);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("touchmove", onMove);
      window.removeEventListener("scroll", look, true);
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
      focusRow(note.id);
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
        onRenamingChange(note.id);
        break;
      case "Escape":
        if (picked.size < 2 && (!selectedId || picked.has(selectedId))) return;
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
    onRename: () => onRenamingChange(note.id),
    onShare: () => onShare(note, note.sharedAt === null),
    onDuplicate: () => onDuplicate(note),
    onMove: () => onMove(note),
    onRemove: () => onRemove(note),
  });

  return (
    <div className={s.tree}>
      {notes.length ? (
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
          onChange={(event) => {
            setQuery(event.currentTarget.value);
            // The best matches are at the top.
            scrollerRef.current?.scrollTo({ top: 0 });
          }}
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
        <ScrollShade
          className={s.scroll}
          scrollerClassName={s.scroller}
          scrollerRef={scrollerRef}
        >
          <div
            ref={listRef}
            role="tree"
            aria-label="Materiały"
            aria-multiselectable
            className={s.list}
            data-dragging={draggedId ? true : undefined}
            style={
              {
                height: rows.length * rowHeight,
                "--row": `${rowHeight}px`,
                "--deepest": deepest,
              } as CSSProperties
            }
          >
            {drawn.map(({ row, index }) => {
              const { note } = row;
              return (
                <Row
                  key={note.id}
                  campaignId={campaignId}
                  row={row}
                  top={index * rowHeight}
                  isSelected={picked.has(note.id)}
                  isCurrent={note.id === selectedId}
                  isRenaming={note.id === renamingId}
                  isFocusTarget={note.id === focusTarget}
                  isDragged={note.id === draggedId}
                  isMenuOpen={note.id === context?.note.id}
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
                  onMore={(button) => {
                    const { right, bottom } = button.getBoundingClientRect();
                    setContext({ note, x: right, y: bottom, fromButton: true });
                  }}
                  onRenamed={(title, byKey) => {
                    onRenamingChange(null);
                    const next = title?.trim();
                    // A folder is nothing but its name: left empty, it keeps the one it had.
                    if (
                      next !== undefined &&
                      next !== note.title &&
                      (next || note.kind !== "folder")
                    )
                      onRename(note, next);
                    // Left by a click, the focus is already where it was clicked.
                    if (byKey) focusRow(note.id);
                  }}
                  onToggle={() => setOpen(note.id, !row.isOpen)}
                  onShare={() => onShare(note, note.sharedAt === null)}
                  onKeyDown={(event) => onKeyDown(event, row)}
                />
              );
            })}
          </div>
        </ScrollShade>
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
          placement={context.fromButton ? "bottom-end" : "bottom-start"}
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
    </div>
  );
}
