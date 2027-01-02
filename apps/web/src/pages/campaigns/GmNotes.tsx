/**
 * Why: the GM's materials ("Materiały") at `/campaigns/:id/materials/:noteId?`: the tree of folders, notes, pictures, PDFs and videos on the left,
 * the open one beside it. With nothing open it is the one worked on last, on this device. Files and folders can be dropped
 * or pasted anywhere on the page; they go into the open folder or note, and "Dodaj" adds into the open folder. A new folder is made at once, in its place, and waits there for its name.
 * Under the tree: how much space files take. The tree is as wide as the GM pulled it. Files on their way are in UploadDock.
 * On a phone the tree is the page and a note opens over it.
 * Use in: CampaignPage, for the GM, loaded only then (the editor is big). Keep out: saving and uploading (campaign/notes/notesStore).
 */
import { ConfirmDialog } from "@/campaign/components/ConfirmDialog";
import {
  ACCEPT,
  type AddFileKind,
  AddMenu,
} from "@/campaign/notes/components/AddMenu";
import { MoveDialog } from "@/campaign/notes/components/MoveDialog";
import { NotePane } from "@/campaign/notes/components/NotePane";
import { NotesTree } from "@/campaign/notes/components/NotesTree";
import { SideResizer } from "@/campaign/notes/components/SideResizer";
import { type DroppedItem, countItems } from "@/campaign/notes/droppedItems";
import { materialsPath, notePath } from "@/campaign/notes/noteActions";
import { formatBytes, newFolderTitle, pathOf } from "@/campaign/notes/noteTree";
import {
  addItems,
  editNotes,
  shareNote,
  useCampaignNotes,
} from "@/campaign/notes/notesStore";
import { useFileIntake } from "@/campaign/notes/useFileIntake";
import { useMediaQuery } from "@/lib/useMediaQuery";
import { EmberwakeLoader, Text } from "@/ui";
import {
  type CampaignNote,
  type CampaignView,
  MAX_CAMPAIGN_FILE_BYTES,
  MAX_NOTES,
  MAX_NOTE_TEXT,
  branchIds,
  canHold,
  duplicateIds,
  hasFeature,
  newNoteId,
  usedBytesOf,
} from "@wrpg/campaign";
import { ImagePlus } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { useNavigate } from "react-router";
import s from "./GmNotes.module.css";

const ACCEPT_ANY = Object.values(ACCEPT).join(",");

const closedKey = (campaignId: string) => `wrpg-notes-closed:${campaignId}`;
const readClosed = (campaignId: string): Set<string> => {
  try {
    const stored: unknown = JSON.parse(
      localStorage.getItem(closedKey(campaignId)) ?? "[]",
    );
    return new Set(
      Array.isArray(stored)
        ? stored.filter((id) => typeof id === "string")
        : [],
    );
  } catch {
    return new Set();
  }
};

const lastKey = (campaignId: string) => `wrpg-notes-last:${campaignId}`;
const readLast = (campaignId: string) => {
  try {
    return localStorage.getItem(lastKey(campaignId));
  } catch {
    return null;
  }
};

/** Which notes are folded on this device. */
function useClosed(campaignId: string) {
  const [closed, setClosed] = useState(() => readClosed(campaignId));
  return [
    closed,
    (next: Set<string>) => {
      setClosed(next);
      try {
        localStorage.setItem(closedKey(campaignId), JSON.stringify([...next]));
      } catch {
        // Then it is forgotten with the page.
      }
    },
  ] as const;
}

export function GmNotes({
  view,
  noteId: addressId,
}: { view: CampaignView; noteId: string | null }) {
  const { id: campaignId } = view;
  const { server, notes, offline, refused } = useCampaignNotes(view);
  const navigate = useNavigate();
  const [renamingId, setRenamingId] = useState<string | null>(null);
  // The router changes the address a moment later, but the title of a new note must take the very next key.
  const [newId, setNewId] = useState<string | null>(null);
  const [isArriving, setIsArriving] = useState(false);
  if (isArriving && addressId === newId) setIsArriving(false);
  // On a phone the tree without a note is a page of its own.
  const isWide = useMediaQuery("(min-width: 993px)");
  const fallback = () => {
    if (!isWide || !notes) return null;
    const last = readLast(campaignId);
    return (notes.find(({ id }) => id === last) ?? notes[0])?.id ?? null;
  };
  const noteId = isArriving ? newId : (addressId ?? fallback());
  const [closed, setClosed] = useClosed(campaignId);
  const [removing, setRemoving] = useState<CampaignNote | null>(null);
  const [moving, setMoving] = useState<CampaignNote | null>(null);
  const [problem, setProblem] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  /** Where the files being picked go. */
  const pickInto = useRef<string | null | undefined>(undefined);
  const selected = notes?.find(({ id }) => id === noteId) ?? null;
  const selectedId = selected?.id;
  useEffect(() => {
    if (!selectedId) return;
    try {
      localStorage.setItem(lastKey(campaignId), selectedId);
    } catch {
      // Then the first one opens.
    }
  }, [campaignId, selectedId]);

  const open = (id: string | null) =>
    navigate(id ? notePath(campaignId, id) : materialsPath(campaignId));
  /** New things go into the folder or note, or beside the picture, that is meant. */
  const holderOf = (id: string | null | undefined) => {
    const note = notes?.find((other) => other.id === id);
    return canHold(note?.kind) ? (note?.id ?? null) : (note?.parentId ?? null);
  };
  /** What is added into it is in sight, also when it lies in a folded one. */
  const unfold = (id: string | null) => {
    const note = notes?.find((other) => other.id === id);
    if (!notes || !note) return;
    const shut = [...pathOf(notes, note), note].filter((one) =>
      closed.has(one.id),
    );
    if (!shut.length) return;
    const next = new Set(closed);
    for (const one of shut) next.delete(one.id);
    setClosed(next);
  };
  /** What is open stays open: the GM names the folder in the tree, and can make the next one right after. */
  const addFolder = (parentId: string | null) => {
    const id = newNoteId();
    editNotes(campaignId, {
      type: "add",
      id,
      kind: "folder",
      title: newFolderTitle(notes ?? [], parentId),
      text: "",
      parentId,
      beforeId: null,
    });
    unfold(parentId);
    setRenamingId(id);
  };
  const addNote = (parentId: string | null, title = "", text = "") => {
    const id = newNoteId();
    editNotes(campaignId, {
      type: "add",
      id,
      title,
      text,
      parentId,
      beforeId: null,
    });
    unfold(parentId);
    flushSync(() => {
      setNewId(id);
      setIsArriving(true);
    });
    open(id);
  };
  const here = useRef(noteId);
  here.current = noteId;
  const add = async (
    source: DroppedItem[] | Promise<DroppedItem[]>,
    parentId: string | null,
    openIt = true,
  ) => {
    const from = noteId;
    setProblem(null);
    let items: DroppedItem[];
    try {
      items = await source;
    } catch {
      setProblem("Nie udało się odczytać folderu. Nic nie zostało dodane.");
      return;
    }
    // Half of a folder would be worse than none.
    if ((notes?.length ?? 0) + countItems(items) > MAX_NOTES) {
      setProblem(
        `Za dużo plików: kampania mieści ${MAX_NOTES} materiałów. Nic nie zostało dodane.`,
      );
      return;
    }
    const added = await addItems(campaignId, items, parentId);
    // One picked or pasted picture is there to be looked at, unless the GM has moved on meanwhile. Dropped files
    // only land in the tree: the GM is often dropping several in a row, or into a folder, and keeps what is open.
    if (openIt && items.length === 1 && added[0] && here.current === from)
      open(added[0]);
  };
  const share = (note: CampaignNote, shared: boolean, drawing?: boolean) =>
    shareNote(campaignId, note.id, shared, drawing);
  /** A copy takes as much space as the files in it; the API refuses what does not fit, so it is said here first. */
  const duplicate = (note: CampaignNote) => {
    if (!notes) return;
    const branch = branchIds(notes, note.id);
    const bytes = usedBytesOf(notes.filter(({ id }) => branch.has(id)));
    if (usedBytesOf(notes) + bytes > MAX_CAMPAIGN_FILE_BYTES) {
      setProblem("Na kopię nie ma już miejsca na pliki.");
      return;
    }
    setProblem(null);
    editNotes(campaignId, {
      type: "duplicate",
      id: note.id,
      ids: duplicateIds(notes, note.id),
    });
  };
  const { isOver, overId } = useFileIntake({
    onFiles: (items, over, how) =>
      void add(items, holderOf(over ?? noteId), how !== "drop"),
    onText: (text) =>
      addNote(holderOf(noteId), "", text.slice(0, MAX_NOTE_TEXT)),
  });

  if (!notes) return <EmberwakeLoader label="Wczytywanie materiałów…" />;

  const pickFiles = (kind?: AddFileKind, into?: string | null) => {
    const input = inputRef.current;
    if (!input) return;
    pickInto.current = into === undefined ? holderOf(noteId) : into;
    input.accept = kind ? ACCEPT[kind] : ACCEPT_ANY;
    input.click();
  };
  const usedBytes = server?.usedBytes ?? usedBytesOf(notes);
  // The menu adds into the open folder; with anything else open, at the top, as before folders.
  const folder = selected?.kind === "folder" ? selected : null;
  const target = holderOf(overId ?? noteId);
  const targetTitle = notes.find(({ id }) => id === target)?.title;
  const removedCount = removing ? branchIds(notes, removing.id).size - 1 : 0;

  return (
    <main className={s.page} data-open={selected ? true : undefined}>
      <h1 className={s.srOnly}>Materiały: {view.name}</h1>
      <input
        ref={inputRef}
        type="file"
        multiple
        hidden
        accept={ACCEPT_ANY}
        onChange={(event) => {
          const files = [...(event.currentTarget.files ?? [])];
          event.currentTarget.value = "";
          const into = pickInto.current;
          pickInto.current = undefined;
          if (files.length)
            void add(files, into === undefined ? holderOf(noteId) : into);
        }}
      />

      <aside className={s.side}>
        <div className={s.new}>
          <AddMenu
            into={folder ? folder.title || "Bez tytułu" : undefined}
            onAddNote={() => addNote(folder?.id ?? null)}
            onAddFolder={() => addFolder(folder?.id ?? null)}
            onAddFiles={(kind) => pickFiles(kind, folder?.id ?? null)}
          />
        </div>
        {offline ? (
          <Text size="sm" color="danger">
            Brak połączenia. Zapiszę zmiany, gdy wróci.
          </Text>
        ) : null}
        {refused ? (
          <Text size="sm" color="danger" role="alert">
            Nie udało się zapisać ostatniej zmiany.
          </Text>
        ) : null}
        {problem ? (
          <Text size="sm" color="danger" role="alert">
            {problem}
          </Text>
        ) : null}
        <NotesTree
          campaignId={campaignId}
          notes={notes}
          selectedId={selected?.id ?? null}
          closed={closed}
          fileTargetId={isOver ? target : null}
          onClosedChange={setClosed}
          onOpen={(id) => open(id)}
          onPlace={(id, place) =>
            editNotes(campaignId, { type: "place", id, ...place })
          }
          onShare={share}
          onRemove={setRemoving}
          onDuplicate={duplicate}
          onMove={setMoving}
          onRename={(note, title) =>
            editNotes(campaignId, { type: "update", id: note.id, title })
          }
          renamingId={renamingId}
          onRenamingChange={setRenamingId}
        />
        <Text size="xs" color="muted" className={s.storage}>
          Pliki: {formatBytes(usedBytes)} z{" "}
          {formatBytes(MAX_CAMPAIGN_FILE_BYTES)}
        </Text>
        <SideResizer />
      </aside>

      <div className={s.main}>
        {selected ? (
          <NotePane
            recipients={view.characters}
            onDeliver={(recipient) =>
              editNotes(campaignId, {
                type: "deliver",
                id: selected.id,
                recipient,
              })
            }
            key={selected.id}
            campaignId={campaignId}
            notes={notes}
            note={selected}
            isNew={newId === selected.id}
            onEdit={(change) =>
              editNotes(campaignId, {
                type: "update",
                id: selected.id,
                ...change,
              })
            }
            onShare={share}
            onDraw={(id, drawing) =>
              editNotes(campaignId, { type: "draw", id, drawing })
            }
            onMap={(id, map) => editNotes(campaignId, { type: "map", id, map })}
            onOpen={(id) => open(id)}
            onRemove={() => setRemoving(selected)}
            onAddNote={() => addNote(selected.id)}
            onAddFiles={() => pickFiles()}
            onDuplicate={() => duplicate(selected)}
            today={
              hasFeature(view.state.world, "calendar")
                ? view.state.world?.day
                : undefined
            }
            onPin={(day) =>
              editNotes(campaignId, { type: "pin", id: selected.id, day })
            }
          />
        ) : notes.length ? null : (
          <button type="button" className={s.empty} onClick={() => pickFiles()}>
            <ImagePlus size={44} strokeWidth={1.4} />
            <strong>Upuść tu mapy i portrety</strong>
            <span>
              Także PDF-y i filmy. Możesz też wkleić obraz albo tekst (Ctrl+V).
              Gracze zobaczą tylko to, co im pokażesz.
            </span>
          </button>
        )}
      </div>

      {isOver ? (
        <div className={s.dropHint}>
          {targetTitle ? (
            <>
              Upuść, żeby dodać do: <strong>{targetTitle}</strong>
            </>
          ) : (
            "Upuść, żeby dodać do materiałów"
          )}
        </div>
      ) : null}

      {moving ? (
        <MoveDialog
          notes={notes}
          note={moving}
          onMove={(parentId) =>
            editNotes(campaignId, {
              type: "place",
              id: moving.id,
              parentId,
              beforeId: null,
            })
          }
          onClose={() => setMoving(null)}
        />
      ) : null}

      {removing ? (
        <ConfirmDialog
          title={`Usunąć: ${removing.title || "Bez tytułu"}?`}
          confirm="Usuń"
          onConfirm={() => {
            const gone = branchIds(notes, removing.id);
            editNotes(campaignId, { type: "remove", id: removing.id });
            if (noteId && gone.has(noteId)) open(removing.parentId);
          }}
          onClose={() => setRemoving(null)}
        >
          {removedCount
            ? `Razem z tym, co jest w środku (${removedCount}). `
            : ""}
          Nie da się tego cofnąć.
        </ConfirmDialog>
      ) : null}
    </main>
  );
}
