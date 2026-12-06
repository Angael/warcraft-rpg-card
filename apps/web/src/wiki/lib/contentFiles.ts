/**
 * Loads and caches complete wiki entries by their manifest-owned domain file.
 * Use the hooks in lazy wiki consumers or loadContentFile for prefetch and retry.
 */
import {
  type ContentData,
  type HandbookEntry,
  flattenContent,
} from "@wrpg/handbook";
import { useEffect, useSyncExternalStore } from "react";
import { type ManifestIndex, manifestIndex } from "./manifest";

const CONTENT_ROOT = "../../../../../packages/handbook/content/";
const contentLoaders = import.meta.glob<ContentData>(
  [
    "../../../../../packages/handbook/content/**/*.ts",
    "!../../../../../packages/handbook/content/index.ts",
  ],
  { import: "default" },
);
type Loader = () => Promise<ContentData>;
type Missing = { status: "missing" };
type Loading = { status: "loading" };
const missing: Missing = { status: "missing" };
const loading: Loading = { status: "loading" };

type FileResult =
  | { status: "ready"; entries: ReadonlyMap<string, HandbookEntry> }
  | Missing
  | { status: "error"; error: unknown; retry: () => Promise<FileResult> };

export type EntryResult =
  | { status: "ready"; entry: HandbookEntry }
  | Loading
  | Exclude<FileResult, { status: "ready" }>;

export function createContentFileStore(
  manifest: Pick<ManifestIndex, "files" | "byId">,
  getLoader: (path: string) => Loader | undefined,
) {
  const requests = new Map<string, Promise<FileResult>>();
  const files = new Map<string, FileResult | Loading>();
  const listeners = new Set<() => void>();
  let version = 0;

  function publish(path: string, state: FileResult | Loading) {
    files.set(path, state);
    version++;
    for (const listener of listeners) listener();
  }

  function loadContentFile(path: string): Promise<FileResult> {
    const pending = requests.get(path);
    if (pending) return pending;
    const load = getLoader(path);
    if (!load) return Promise.resolve(missing);

    const request = Promise.resolve()
      .then(load)
      .then((data): FileResult => {
        const { entries } = flattenContent([{ path, data }]);
        return {
          status: "ready",
          entries: new Map(entries.map((entry) => [entry.id, entry])),
        };
      })
      .catch(
        (error: unknown): FileResult => ({
          status: "error",
          error,
          retry: () => loadContentFile(path),
        }),
      )
      .then((result) => {
        if (result.status === "error") requests.delete(path);
        publish(path, result);
        return result;
      });
    requests.set(path, request);
    publish(path, loading);
    return request;
  }

  function pathFor(id: string): string | undefined {
    const summary = manifest.byId.get(id);
    return summary ? manifest.files[summary.file] : undefined;
  }

  function getEntry(id: string): EntryResult {
    const summary = manifest.byId.get(id);
    const path = pathFor(id);
    if (!summary || path === undefined || !getLoader(path)) return missing;
    const file = files.get(path) ?? loading;
    if (file.status !== "ready") return file;
    const entry = file.entries.get(summary.id);
    return entry ? { status: "ready", entry } : missing;
  }

  /** Start all unrequested files. Explicit retries go through loadContentFile. */
  function ensureEntries(ids: readonly string[]): Promise<FileResult[]> {
    const paths = new Set<string>();
    for (const id of ids) {
      const path = pathFor(id);
      if (path !== undefined && !files.has(path)) paths.add(path);
    }
    return Promise.all([...paths].map(loadContentFile));
  }

  function subscribe(listener: () => void) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  }

  return {
    loadContentFile,
    ensureEntries,
    getEntry,
    subscribe,
    getSnapshot: () => version,
  };
}

const store = createContentFileStore(
  manifestIndex,
  (path) => contentLoaders[`${CONTENT_ROOT}${path}`],
);

export const { loadContentFile } = store;

/** Bind the entry hooks to a file cache. The wiki uses one shared cache. */
export function createContentFileHooks(
  store: ReturnType<typeof createContentFileStore>,
) {
  function useEntry(id: string): EntryResult {
    useSyncExternalStore(store.subscribe, store.getSnapshot, store.getSnapshot);
    useEffect(() => {
      void store.ensureEntries([id]);
    }, [id, store.ensureEntries]);
    return store.getEntry(id);
  }

  /** Results align with the requested IDs, including duplicates and missing IDs. */
  function useEntries(ids: readonly string[]): EntryResult[] {
    useSyncExternalStore(store.subscribe, store.getSnapshot, store.getSnapshot);
    useEffect(() => {
      void store.ensureEntries(ids);
    }, [ids, store.ensureEntries]);
    return ids.map(store.getEntry);
  }

  return { useEntry, useEntries };
}

export const { useEntry, useEntries } = createContentFileHooks(store);
