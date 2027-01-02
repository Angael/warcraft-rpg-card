/**
 * Why: the notes of the campaigns on screen. The GM's edits show at once and go to the API one by one in the order they
 * were made; typing is sent when it pauses. Without a connection edits wait and are tried again, so no text is lost
 * while the page is open, and closing it with something unsent asks first. A player's copy is read only.
 * Files are sent one at a time; how far they are is in `uploads`.
 * Use in: the notes page, the campaign page and the cards about shared things.
 * Keep out: HTTP (notesApi), the list of files being sent (uploads), the rules of the tree (packages/campaign), the live connection (campaignStore).
 */
import {
  type CampaignNote,
  type CampaignNotes,
  type CampaignView,
  MAX_NOTE_TITLE,
  type NoteEdit,
  applyNoteEdit,
  newNoteId,
  usedBytesOf,
} from "@wrpg/campaign";
import { useEffect } from "react";
import { create } from "zustand";
import { CampaignApiError } from "../campaignApi";
import type { DroppedItem } from "./droppedItems";
import { type NoteUpload, notesApi } from "./notesApi";
import { prepareFile, titleFromFileName } from "./prepareFile";
import {
  type Upload,
  addUploads,
  getUploads,
  isUnfinished,
  removeUploads,
  requeueUploads,
  updateUpload,
} from "./uploads";

const TYPING_PAUSE_MS = 600;
const RETRY_MS = 3_000;

export interface NotesState {
  server: CampaignNotes | null;
  /** The server's notes with the pending edits in them; null until the first answer. */
  notes: CampaignNote[] | null;
  pending: NoteEdit[];
  /** No connection: the pending edits are waiting for it. */
  offline: boolean;
  /** The API refused the last edit. */
  refused: boolean;
}

const EMPTY: NotesState = {
  server: null,
  notes: null,
  pending: [],
  offline: false,
  refused: false,
};

/** By `notesKey`. */
const useNotesStore = create<Record<string, NotesState>>(() => ({}));

/** A GM who signs out and comes back as a player must not see the GM's copy. */
const notesKey = ({ id, role }: Pick<CampaignView, "id" | "role">) =>
  `${role}:${id}`;
const gmKey = (campaignId: string) => notesKey({ id: campaignId, role: "gm" });
const stateOf = (key: string) => useNotesStore.getState()[key] ?? EMPTY;

const update = (
  key: string,
  change: (current: NotesState) => Partial<NotesState>,
) =>
  useNotesStore.setState((all) => {
    const current = all[key] ?? EMPTY;
    const next = { ...current, ...change(current) };
    const now = new Date().toISOString();
    const added = next.pending.at(-1);
    if (
      added &&
      current.notes &&
      next.server === current.server &&
      next.pending.length === current.pending.length + 1
    )
      // One more edit on top: a folder of a few hundred texts would otherwise apply them all again for each of them.
      next.notes = applyNoteEdit(current.notes, added, now);
    else if (
      next.server !== current.server ||
      next.pending !== current.pending
    ) {
      next.notes =
        next.server &&
        next.pending.reduce(
          (notes, edit) => applyNoteEdit(notes, edit, now),
          next.server.notes,
        );
    }
    return { [key]: next };
  });

const loading = new Map<string, { wanted: number; done: Promise<void> }>();
/** Reads the notes until they are at least at `version`, a number the API gave. */
const load = (
  campaignId: string,
  key: string,
  version: number,
): Promise<void> => {
  const running = loading.get(key);
  if (running) {
    running.wanted = Math.max(running.wanted, version);
    return running.done;
  }
  const entry = { wanted: version, done: Promise.resolve() };
  const run = async () => {
    for (;;) {
      try {
        const server = await notesApi.get(campaignId);
        update(key, (current) =>
          current.server && current.server.version > server.version
            ? {}
            : { server, offline: false },
        );
        if (server.version >= entry.wanted) return;
      } catch (error) {
        // No access any more: the campaign page says so.
        if (error instanceof CampaignApiError && error.status < 500) return;
        update(key, () => ({ offline: true }));
        await new Promise((resolve) => setTimeout(resolve, RETRY_MS));
      }
    }
  };
  loading.set(key, entry);
  entry.done = run().finally(() => loading.delete(key));
  return entry.done;
};

/** The notes of an open campaign, as its GM or as a player; read again whenever the campaign says they changed. */
export const useCampaignNotes = (
  view:
    | (Pick<CampaignView, "id" | "role" | "notesVersion"> &
        Partial<Pick<CampaignView, "characters">>)
    | null,
): NotesState => {
  const audience =
    view?.role === "player"
      ? JSON.stringify(
          view.characters
            ?.filter((c) => c.isMine)
            .map((c) => c.participantId)
            .sort(),
        )
      : "";
  const key = view ? notesKey(view) + audience : "";
  const state = useNotesStore((all) => all[key] ?? EMPTY);
  const version = state.server?.version ?? -1;
  const id = view?.id;
  const latest = view?.notesVersion ?? -1;
  useEffect(() => {
    if (id && latest > version) void load(id, key, latest);
  }, [id, key, latest, version]);
  return state;
};

/* ---------- edits ---------- */

interface Sender {
  running: Promise<void> | null;
  /** The first pending edit is on its way and must not change any more. */
  sending: boolean;
  lastChange: number;
  /** Ends a pause early. */
  wake: () => void;
}
const senders = new Map<string, Sender>();
const senderOf = (campaignId: string) => {
  let sender = senders.get(campaignId);
  if (!sender) {
    sender = { running: null, sending: false, lastChange: 0, wake: () => {} };
    senders.set(campaignId, sender);
  }
  return sender;
};

const pause = (sender: Sender, ms: number) =>
  new Promise<void>((resolve) => {
    const timer = setTimeout(resolve, ms);
    sender.wake = () => {
      clearTimeout(timer);
      resolve();
    };
  });

/** The API's answer, worked out here: a copy or a removal changes how much the files take. */
const withNotes = (version: number, notes: CampaignNote[]): CampaignNotes => ({
  version,
  notes,
  usedBytes: usedBytesOf(notes),
});

/** Edits that come one after another while the GM works; sent after a pause, joined. */
const isTyping = (edit: NoteEdit) =>
  edit.type === "update" || edit.type === "draw";

/** Who waits for the API's answer to an edit: null = saved, otherwise why it was refused. */
const answers = new Map<NoteEdit, (refusal: unknown) => void>();
const answer = (edit: NoteEdit, refusal: unknown) => {
  answers.get(edit)?.(refusal);
  return answers.delete(edit);
};

const sendAll = async (campaignId: string, sender: Sender) => {
  const key = gmKey(campaignId);
  for (;;) {
    const [edit, ...rest] = stateOf(key).pending;
    if (!edit) return;
    const quiet = Date.now() - sender.lastChange;
    if (isTyping(edit) && !rest.length && quiet < TYPING_PAUSE_MS) {
      await pause(sender, TYPING_PAUSE_MS - quiet);
      continue;
    }
    sender.sending = true;
    try {
      const version = await notesApi.edit(campaignId, edit);
      update(key, ({ server, pending }) => ({
        pending: pending.slice(1),
        offline: false,
        refused: false,
        server:
          server && version === server.version + 1
            ? withNotes(
                version,
                applyNoteEdit(server.notes, edit, new Date().toISOString()),
              )
            : server,
      }));
      answer(edit, null);
      // Somebody else (another tab) changed something in between.
      if ((stateOf(key).server?.version ?? -1) < version)
        await load(campaignId, key, version);
    } catch (error) {
      const status = error instanceof CampaignApiError ? error.status : 0;
      // Signed out (401) is not a refusal: the text waits for the sign-in.
      if (status >= 400 && status < 500 && ![401, 429].includes(status)) {
        // Whoever waits for the answer says it in their own place.
        const isHeard = answer(edit, error);
        update(key, (current) => ({
          pending: current.pending.slice(1),
          refused: isHeard ? current.refused : true,
        }));
      } else {
        update(key, () => ({ offline: true }));
        sender.sending = false;
        await pause(sender, RETRY_MS);
      }
    }
    sender.sending = false;
  }
};

/** Resolves when nothing is waiting to be sent. */
const send = (campaignId: string): Promise<void> => {
  const sender = senderOf(campaignId);
  sender.running ??= sendAll(campaignId, sender).finally(() => {
    sender.running = null;
  });
  return sender.running;
};

/** The GM's change: on screen now, at the API as soon as possible. */
export const editNotes = (campaignId: string, edit: NoteEdit) => {
  const sender = senderOf(campaignId);
  sender.lastChange = Date.now();
  update(gmKey(campaignId), ({ pending }) => {
    const last = pending.at(-1);
    // Typing or drawing goes on in the same note: one edit with the latest text or drawing.
    const canJoin =
      isTyping(edit) &&
      last?.type === edit.type &&
      last.id === edit.id &&
      !(sender.sending && pending.length === 1);
    return {
      pending: canJoin
        ? [...pending.slice(0, -1), { ...last, ...edit } as NoteEdit]
        : [...pending, edit],
    };
  });
  if (!isTyping(edit)) sender.wake();
  void send(campaignId);
};

/** Shows a note to the players or hides it; `drawing` does the same for what the GM drew on it. */
export const shareNote = (
  campaignId: string,
  id: string,
  shared: boolean,
  drawing?: boolean,
) =>
  editNotes(campaignId, {
    type: "share",
    id,
    shared,
    ...(drawing === undefined ? {} : { drawing }),
  });

/* ---------- files ---------- */

let queue: Promise<unknown> = Promise.resolve();
const waitingFiles = new Map<string, { campaignId: string; file: File }>();

const uploadProblem = (error: unknown) => {
  const status = error instanceof CampaignApiError ? error.status : 0;
  if (status === 507)
    return { error: "Kampania nie ma już miejsca na pliki.", canRetry: false };
  if (status === 409)
    return { error: "Kampania ma już za dużo notatek.", canRetry: false };
  if (status === 413) return { error: "Plik jest za duży.", canRetry: false };
  if (status === 415)
    return { error: "Tego pliku nie można dodać.", canRetry: false };
  return { error: "Nie udało się wysłać.", canRetry: true };
};

const sendFile = async (id: string): Promise<boolean> => {
  const waiting = waitingFiles.get(id);
  const upload = getUploads().find((other) => other.id === id);
  if (!waiting || !upload) return false;
  const { campaignId, file } = waiting;
  const { parentId, title } = upload;
  const refuse = (problem: { error: string; canRetry: boolean }) => {
    if (!problem.canRetry) waitingFiles.delete(id);
    updateUpload(id, { status: "failed", ...problem });
    return false;
  };
  const finish = () => {
    waitingFiles.delete(id);
    updateUpload(id, { status: "done", progress: 1, doneAt: Date.now() });
    return true;
  };
  updateUpload(id, { status: "sending" });
  // Moved or removed from the disk in the meantime, or not a file at all.
  const prepared = await prepareFile(file).catch(() => null);
  if (!prepared)
    return refuse({ error: "Nie udało się odczytać pliku.", canRetry: true });
  if (prepared.kind === "refused")
    return refuse({ error: prepared.reason, canRetry: false });
  if (prepared.kind === "text") {
    const edit: NoteEdit = {
      type: "add",
      id,
      title,
      text: prepared.text,
      parentId,
      beforeId: null,
    };
    // It is in the tree at once, but sent only when the API has it.
    const refusal = await new Promise((resolve) => {
      answers.set(edit, resolve);
      editNotes(campaignId, edit);
    });
    return refusal ? refuse(uploadProblem(refusal)) : finish();
  }
  let version: number;
  try {
    // The note it goes into may still be on its way.
    await send(campaignId);
    const request: NoteUpload = { id, parentId, title, ...prepared };
    version = await notesApi.upload(campaignId, request, (progress) =>
      updateUpload(id, { progress }),
    );
  } catch (error) {
    return refuse(uploadProblem(error));
  }
  await load(campaignId, gmKey(campaignId), version);
  return finish();
};

const enqueueFile = (id: string) => {
  const result = queue.then(() => sendFile(id));
  queue = result.catch(() => {});
  return result;
};

/** Returns the ids of the notes that were made, in the order of the files. */
const addFiles = async (
  campaignId: string,
  files: readonly File[],
  parentId: string | null,
): Promise<string[]> => {
  const uploads = files.map((file): Upload => {
    const id = newNoteId();
    waitingFiles.set(id, { campaignId, file });
    return {
      id,
      campaignId,
      parentId,
      title: titleFromFileName(file.name),
      fileName: file.name,
      size: file.size,
      status: "waiting",
      progress: 0,
    };
  });
  if (uploads.length) addUploads(uploads);
  const done = await Promise.all(uploads.map(({ id }) => enqueueFile(id)));
  return uploads.filter((_, i) => done[i]).map(({ id }) => id);
};

/** Files and whole folders, each folder with its files in it. Returns what `addFiles` does, for the loose files. */
export const addItems = (
  campaignId: string,
  items: readonly DroppedItem[],
  parentId: string | null,
): Promise<string[]> => {
  const files: File[] = [];
  for (const item of items) {
    if (item instanceof File) {
      files.push(item);
      continue;
    }
    const id = newNoteId();
    editNotes(campaignId, {
      type: "add",
      id,
      kind: "folder",
      title: item.name.slice(0, MAX_NOTE_TITLE),
      text: "",
      parentId,
      beforeId: null,
    });
    void addItems(campaignId, item.items, id);
  }
  return addFiles(campaignId, files, parentId);
};

export const retryUploads = (ids: readonly string[]) => {
  requeueUploads(new Set(ids));
  for (const id of ids) void enqueueFile(id);
};

/** Takes files off the list; one that is waiting is not sent any more. */
export const dismissUploads = (ids: readonly string[]) => {
  for (const id of ids) waitingFiles.delete(id);
  removeUploads(new Set(ids));
};

/* ---------- leaving the page ---------- */

const hasUnsent = () =>
  getUploads().some(isUnfinished) ||
  Object.values(useNotesStore.getState()).some(
    ({ pending }) => pending.length > 0,
  );

if (typeof window !== "undefined") {
  window.addEventListener("beforeunload", (event) => {
    if (hasUnsent()) event.preventDefault();
  });
  // Out of sight may mean closed: do not wait for the pause in typing.
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState !== "hidden") return;
    for (const sender of senders.values()) {
      sender.lastChange = 0;
      sender.wake();
    }
  });
  window.addEventListener("online", () => {
    for (const sender of senders.values()) sender.wake();
  });
}
