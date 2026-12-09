/**
 * Why: the GM's notes at `/campaigns/:id/notes/:noteId?`: the tree of folders, notes, pictures, PDFs and videos on the left,
 * the open one beside it. With nothing open, everything lies on the table or under it, as on the board. Files can be dropped
 * or pasted anywhere on the page; they go into the open folder or note, and "Dodaj" adds into the open folder. Under the tree: how much space files take.
 * On a phone the tree is the page and a note opens over it.
 * Use in: CampaignPage, for the GM. Keep out: saving and uploading (campaign/notes/notesStore).
 */
import { ConfirmDialog } from "@/campaign/components/ConfirmDialog";
import {
  ACCEPT,
  type AddFileKind,
  AddMenu,
} from "@/campaign/notes/components/AddMenu";
import { HandoutGallery } from "@/campaign/notes/components/HandoutGallery";
import { MoveDialog } from "@/campaign/notes/components/MoveDialog";
import { NotePane } from "@/campaign/notes/components/NotePane";
import { NotesTree } from "@/campaign/notes/components/NotesTree";
import { notePath } from "@/campaign/notes/noteActions";
import { formatBytes } from "@/campaign/notes/noteTree";
import {
  addFiles,
  dismissUpload,
  editNotes,
  retryUpload,
  useCampaignNotes,
} from "@/campaign/notes/notesStore";
import { useFileIntake } from "@/campaign/notes/useFileIntake";
import { EmberwakeLoader, Text, Title } from "@/ui";
import {
  type CampaignNote,
  type CampaignView,
  MAX_CAMPAIGN_FILE_BYTES,
  MAX_NOTE_TEXT,
  branchIds,
  canHold,
  duplicateIds,
  newNoteId,
  notesForPlayers,
  usedBytesOf,
} from "@wrpg/campaign";
import { Eye, EyeOff, ImagePlus } from "lucide-react";
import { useRef, useState } from "react";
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
  const { server, notes, uploads, offline, refused } = useCampaignNotes(view);
  const navigate = useNavigate();
  // The router changes the address a moment later, but the title of a new note must take the very next key.
  const [newId, setNewId] = useState<string | null>(null);
  const [isArriving, setIsArriving] = useState(false);
  if (isArriving && addressId === newId) setIsArriving(false);
  const noteId = isArriving ? newId : addressId;
  const [closed, setClosed] = useClosed(campaignId);
  const [removing, setRemoving] = useState<CampaignNote | null>(null);
  const [moving, setMoving] = useState<CampaignNote | null>(null);
  const [problem, setProblem] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  /** Where the files being picked go. */
  const pickInto = useRef<string | null | undefined>(undefined);
  const selected = notes?.find(({ id }) => id === noteId) ?? null;

  const open = (id: string | null) =>
    navigate(id ? notePath(campaignId, id) : `/campaigns/${campaignId}/notes`);
  /** New things go into the folder or note, or beside the picture, that is meant. */
  const holderOf = (id: string | null | undefined) => {
    const note = notes?.find((other) => other.id === id);
    return canHold(note?.kind) ? (note?.id ?? null) : (note?.parentId ?? null);
  };
  const addNote = (
    parentId: string | null,
    title = "",
    text = "",
    kind: "note" | "folder" = "note",
  ) => {
    const id = newNoteId();
    editNotes(campaignId, {
      type: "add",
      id,
      ...(kind === "folder" ? { kind } : {}),
      title,
      text,
      parentId,
      beforeId: null,
    });
    if (parentId && closed.has(parentId))
      setClosed(new Set([...closed].filter((other) => other !== parentId)));
    flushSync(() => {
      setNewId(id);
      setIsArriving(true);
    });
    open(id);
  };
  const here = useRef(noteId);
  here.current = noteId;
  const add = async (files: File[], parentId: string | null) => {
    const from = noteId;
    const added = await addFiles(campaignId, files, parentId);
    // One picture is there to be looked at, unless the GM has moved on meanwhile.
    if (files.length === 1 && added[0] && here.current === from) open(added[0]);
  };
  const share = (note: CampaignNote, shared: boolean, drawing?: boolean) =>
    editNotes(campaignId, {
      type: "share",
      id: note.id,
      shared,
      ...(drawing === undefined ? {} : { drawing }),
    });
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
    onFiles: (files, over) => void add(files, holderOf(over ?? noteId)),
    onText: (text) =>
      addNote(holderOf(noteId), "", text.slice(0, MAX_NOTE_TEXT)),
  });

  if (!notes) return <EmberwakeLoader label="Wczytywanie notatek…" />;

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
  const onTable = notesForPlayers(notes);
  const under = notes.filter(
    (note) =>
      (note.kind === "image" || note.kind === "file") && note.sharedAt === null,
  );
  const target = holderOf(overId ?? noteId);
  const targetTitle = notes.find(({ id }) => id === target)?.title;
  const removedCount = removing ? branchIds(notes, removing.id).size - 1 : 0;

  return (
    <main className={s.page} data-open={selected ? true : undefined}>
      <h1 className={s.srOnly}>Notatki: {view.name}</h1>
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
            onAddFolder={() => addNote(folder?.id ?? null, "", "", "folder")}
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
          uploads={uploads}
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
          onRetryUpload={(id) => retryUpload(campaignId, id)}
          onDismissUpload={(id) => dismissUpload(campaignId, id)}
        />
        <Text size="xs" color="muted" className={s.storage}>
          Pliki: {formatBytes(usedBytes)} z{" "}
          {formatBytes(MAX_CAMPAIGN_FILE_BYTES)}
        </Text>
      </aside>

      <div className={s.main}>
        {selected ? (
          <NotePane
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
            onDraw={(drawing) =>
              editNotes(campaignId, { type: "draw", id: selected.id, drawing })
            }
            onMap={(map) =>
              editNotes(campaignId, { type: "map", id: selected.id, map })
            }
            onOpen={(id) => open(id)}
            onRemove={() => setRemoving(selected)}
            onAddNote={() => addNote(selected.id)}
            onAddFiles={() => pickFiles()}
            onDuplicate={() => duplicate(selected)}
          />
        ) : notes.length ? (
          <div className={s.overview}>
            {[
              {
                title: "Na stole",
                hint: onTable.length
                  ? "Gracze to widzą"
                  : "Nic jeszcze nie leży przed graczami",
                icon: <Eye size={18} />,
                list: onTable,
              },
              {
                title: "Pod stołem",
                hint: "Obrazy i pliki, których gracze nie widzą",
                icon: <EyeOff size={18} />,
                list: under,
              },
            ].map(({ title, hint, icon, list }) =>
              title === "Na stole" || list.length ? (
                <section key={title}>
                  <header className={s.sectionHead}>
                    {icon}
                    <Title order={2}>{title}</Title>
                    <Text as="span" color="muted" size="sm">
                      {hint}
                    </Text>
                  </header>
                  <HandoutGallery
                    campaignId={campaignId}
                    notes={list}
                    label={title}
                    onOpen={({ id }) => open(id)}
                    onShare={share}
                  />
                </section>
              ) : null,
            )}
          </div>
        ) : (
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
            "Upuść, żeby dodać do notatek"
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
