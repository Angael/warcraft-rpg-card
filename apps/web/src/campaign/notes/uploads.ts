/**
 * Why: the files being sent to the GM's materials, apart from the notes, so a file's progress renders only the card that
 * shows it (UploadDock) and not the whole page. A file stays here after it is sent, for the counts, until the next batch
 * or until the GM puts the card away.
 * Use in: notesStore (which sends them) and UploadDock. Keep out: sending, and how the card looks.
 */
import { create } from "zustand";

export interface Upload {
  id: string;
  campaignId: string;
  parentId: string | null;
  /** Of the note it becomes. */
  title: string;
  /** As on the disk: with the extension, which often says why it was refused. */
  fileName: string;
  size: number;
  status: "waiting" | "sending" | "done" | "failed";
  /** 0 to 1. */
  progress: number;
  doneAt?: number;
  error?: string;
  /** Can be tried again with the same file. */
  canRetry?: boolean;
}

export const useUploads = create<{ uploads: readonly Upload[] }>(() => ({
  uploads: [],
}));

export const getUploads = () => useUploads.getState().uploads;

const set = (uploads: readonly Upload[]) => useUploads.setState({ uploads });

export const isUnfinished = ({ status }: Upload) =>
  status === "waiting" || status === "sending";

/** What was sent before this batch does not count into it; what failed waits for the GM. */
export const addUploads = (added: readonly Upload[]) => {
  const before = getUploads();
  set([
    ...(before.some(isUnfinished)
      ? before
      : before.filter(({ status }) => status === "failed")),
    ...added,
  ]);
};

export const updateUpload = (id: string, change: Partial<Upload>) =>
  set(
    getUploads().map((upload) =>
      upload.id === id ? { ...upload, ...change } : upload,
    ),
  );

export const removeUploads = (ids: ReadonlySet<string>) =>
  set(getUploads().filter(({ id }) => !ids.has(id)));

/** Tried again, a file goes to the end of the queue. */
export const requeueUploads = (ids: ReadonlySet<string>) => {
  const all = getUploads();
  set([
    ...all.filter(({ id }) => !ids.has(id)),
    ...all
      .filter(({ id }) => ids.has(id))
      .map(
        (upload): Upload => ({
          ...upload,
          status: "waiting",
          progress: 0,
          error: undefined,
          canRetry: undefined,
        }),
      ),
  ]);
};

export interface UploadTotals {
  total: number;
  done: number;
  failed: number;
  waiting: number;
  isRunning: boolean;
  /** Without the failed ones. */
  bytes: number;
  sentBytes: number;
  /** 0 to 1, of everything there was to do. */
  share: number;
}

/** An empty file, or a hundred small texts beside one film, still move the bar. */
const WEIGHT_OF_ANY = 50_000;

export const uploadTotals = (uploads: readonly Upload[]): UploadTotals => {
  const totals = {
    total: uploads.length,
    done: 0,
    failed: 0,
    waiting: 0,
    isRunning: false,
    bytes: 0,
    sentBytes: 0,
    share: 0,
  };
  let work = 0;
  let worked = 0;
  for (const upload of uploads) {
    const { status, size } = upload;
    const weight = size + WEIGHT_OF_ANY;
    work += weight;
    if (isUnfinished(upload)) totals.isRunning = true;
    if (status === "waiting") totals.waiting++;
    if (status === "failed") {
      totals.failed++;
      worked += weight;
      continue;
    }
    const sent = status === "done" ? 1 : upload.progress;
    if (status === "done") totals.done++;
    totals.bytes += size;
    totals.sentBytes += size * sent;
    worked += weight * sent;
  }
  totals.share = work ? worked / work : 0;
  return totals;
};

/** The refused files by the reason, the most common first. */
export const failuresByReason = (
  uploads: readonly Upload[],
): { reason: string; uploads: Upload[] }[] => {
  const groups = new Map<string, Upload[]>();
  for (const upload of uploads) {
    if (upload.status !== "failed") continue;
    const reason = upload.error ?? "";
    const group = groups.get(reason);
    if (group) group.push(upload);
    else groups.set(reason, [upload]);
  }
  return [...groups]
    .map(([reason, uploads]) => ({ reason, uploads }))
    .sort((a, b) => b.uploads.length - a.uploads.length);
};

/* ---------- sent files leave the card one after another ---------- */

/** How many files the card shows at once. */
export const SHOWN_ROWS = 4;
/** A sent file stays this long with its tick. */
const LINGER_MS = 700;
/** How long a row takes to fold; the same in UploadDock.module.css. */
export const LEAVE_MS = 260;

/** When each sent file began to leave; 0 = gone without a show. */
export type Leaving = ReadonlyMap<string, number>;

export const isGone = (leaving: Leaving, id: string, now: number) => {
  const since = leaving.get(id);
  return since !== undefined && now - since >= LEAVE_MS;
};

/**
 * One step of the clock: the oldest sent file starts to leave. When files are sent faster than they can leave, those
 * past the shown rows go unseen, so the card never falls behind.
 */
export const leaveNext = (
  uploads: readonly Upload[],
  leaving: Leaving,
  now: number,
): Leaving => {
  const staying = uploads.filter(
    ({ id, status }) => status === "done" && !leaving.has(id),
  );
  const first = staying[0];
  if (!first) return leaving;
  const next = new Map(leaving);
  if (now - (first.doneAt ?? 0) >= LINGER_MS || staying.length > SHOWN_ROWS)
    next.set(first.id, now);
  for (const { id } of staying.slice(SHOWN_ROWS + 1)) next.set(id, 0);
  return next.size === leaving.size ? leaving : next;
};
