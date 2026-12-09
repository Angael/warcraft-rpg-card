/**
 * Why: the GM's notes at `/campaigns/:id/notes/:noteId?`: the tree on the left, the open note beside it. With nothing open,
 * everything lies on the table or under it, as on the board. Files can be dropped or pasted anywhere on the page. On a phone
 * the tree is the page and a note opens over it.
 * Use in: CampaignPage, for the GM. Keep out: saving and uploading (campaign/notes/notesStore).
 */
import { ConfirmDialog } from "@/campaign/components/ConfirmDialog";
import { HandoutGallery } from "@/campaign/notes/components/HandoutGallery";
import { NotePane } from "@/campaign/notes/components/NotePane";
import { NotesTree } from "@/campaign/notes/components/NotesTree";
import { notePath } from "@/campaign/notes/noteActions";
import {
  addFiles,
  dismissUpload,
  editNotes,
  retryUpload,
  useCampaignNotes,
} from "@/campaign/notes/notesStore";
import { useFileIntake } from "@/campaign/notes/useFileIntake";
import { Button, EmberwakeLoader, IconButton, Text, Title } from "@/ui";
import {
  type CampaignNote,
  type CampaignView,
  MAX_NOTE_TEXT,
  branchIds,
  newNoteId,
  notesForPlayers,
} from "@wrpg/campaign";
import { Eye, EyeOff, FilePlus2, ImagePlus } from "lucide-react";
import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { useNavigate } from "react-router";
import s from "./GmNotes.module.css";

const ACCEPT = "image/*,application/pdf,.txt,.md";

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
  const { notes, uploads, offline, refused } = useCampaignNotes(view);
  const navigate = useNavigate();
  // The router changes the address a moment later, but the title of a new note must take the very next key.
  const [newId, setNewId] = useState<string | null>(null);
  const [isArriving, setIsArriving] = useState(false);
  if (isArriving && addressId === newId) setIsArriving(false);
  const noteId = isArriving ? newId : addressId;
  const [closed, setClosed] = useClosed(campaignId);
  const [removing, setRemoving] = useState<CampaignNote | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const selected = notes?.find(({ id }) => id === noteId) ?? null;

  const open = (id: string | null) =>
    navigate(id ? notePath(campaignId, id) : `/campaigns/${campaignId}/notes`);
  /** New things go into the note, or beside the picture, that is meant. */
  const holderOf = (id: string | null | undefined) => {
    const note = notes?.find((other) => other.id === id);
    return note?.kind === "note" ? note.id : (note?.parentId ?? null);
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
  const share = (note: CampaignNote, shared: boolean) =>
    editNotes(campaignId, { type: "share", id: note.id, shared });
  const { isOver, overId } = useFileIntake({
    onFiles: (files, over) => void add(files, holderOf(over ?? noteId)),
    onText: (text) =>
      addNote(holderOf(noteId), "", text.slice(0, MAX_NOTE_TEXT)),
  });

  if (!notes) return <EmberwakeLoader label="Wczytywanie notatek…" />;

  const pickFiles = () => inputRef.current?.click();
  const onTable = notesForPlayers(notes);
  const under = notes.filter(
    (note) => note.kind !== "note" && note.sharedAt === null,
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
        accept={ACCEPT}
        onChange={(event) => {
          const files = [...(event.currentTarget.files ?? [])];
          event.currentTarget.value = "";
          if (files.length) void add(files, holderOf(noteId));
        }}
      />

      <aside className={s.side}>
        <div className={s.new}>
          <Button
            variant="light"
            leftSection={<FilePlus2 size={16} />}
            onClick={() => addNote(null)}
          >
            Nowa notatka
          </Button>
          <IconButton
            size={36}
            tooltip="Dodaj obrazy lub PDF"
            onClick={pickFiles}
          >
            <ImagePlus size={19} />
          </IconButton>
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
          onRetryUpload={(id) => retryUpload(campaignId, id)}
          onDismissUpload={(id) => dismissUpload(campaignId, id)}
        />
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
            onOpen={(id) => open(id)}
            onRemove={() => setRemoving(selected)}
            onAddNote={() => addNote(selected.id)}
            onAddFiles={pickFiles}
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
          <button type="button" className={s.empty} onClick={pickFiles}>
            <ImagePlus size={44} strokeWidth={1.4} />
            <strong>Upuść tu mapy i portrety</strong>
            <span>
              Możesz też wkleić obraz albo tekst (Ctrl+V). Gracze zobaczą tylko
              to, co im pokażesz.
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
