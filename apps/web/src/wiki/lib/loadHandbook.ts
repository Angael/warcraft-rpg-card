/**
 * Why: lazy-load the ~3 MB handbook content modules (plus optional search-aliases.json) once (one Vite chunk per domain file) and expose it to React.
 * Use in: wiki pages and the quick-find dialog via `useHandbook()`; call `loadHandbook()` to prefetch.
 * Keep out: rendering and search ranking. Never import this from the sheet's eager code paths.
 */
import {
  type ContentData,
  flattenContent,
  sourceEntries,
} from "@wrpg/handbook";
import { useSyncExternalStore } from "react";
import { type HandbookIndex, buildIndex } from "./handbook";

const contentLoaders = import.meta.glob<ContentData>(
  [
    "../../../../../packages/handbook/content/**/*.ts",
    "!../../../../../packages/handbook/content/index.ts",
  ],
  { import: "default" },
);
// Optional (may not exist yet): `{ [entryId]: string[] }` hidden search synonyms. A glob keeps a missing
// file from breaking the build.
const aliasLoaders = import.meta.glob<Record<string, string[]>>(
  "../../../../../packages/handbook/search-aliases.json",
  { import: "default" },
);

let index: HandbookIndex | undefined;
let loadPromise: Promise<HandbookIndex> | undefined;
let loadError: unknown;
const listeners = new Set<() => void>();
const notify = () => {
  for (const listener of listeners) listener();
};

/**
 * Starts loading (idempotent) and resolves with the cached index.
 * A failed load is not cached: the error is published and the next call retries.
 */
export function loadHandbook(): Promise<HandbookIndex> {
  if (!loadPromise) {
    loadError = undefined;
    loadPromise = Promise.all([
      Promise.all(
        Object.entries(contentLoaders).map(async ([file, load]) => ({
          path: file.split("/content/")[1],
          data: await load(),
        })),
      ),
      Promise.all(Object.values(aliasLoaders).map((load) => load())),
    ])
      .then(([files, aliasFiles]) => {
        const { entries, meta } = flattenContent(files);
        index = buildIndex(
          sourceEntries(entries, meta),
          Object.assign({}, ...aliasFiles),
        );
        notify();
        return index;
      })
      .catch((error: unknown) => {
        loadPromise = undefined;
        loadError = error;
        notify();
        throw error;
      });
  }
  return loadPromise;
}

/** Explicit retry after a failed load (button, or the browser coming back online). */
export function retryHandbook(): void {
  if (index || loadPromise) return;
  loadHandbook().catch(() => {});
}

if (typeof window !== "undefined") {
  window.addEventListener("online", () => {
    if (loadError) retryHandbook();
  });
}

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};
const getSnapshot = () => index;
const getError = () => loadError;

/**
 * Handbook index, `undefined` until loaded. Mounting the hook starts the load,
 * but never auto-retries after a failure (that would loop); see `retryHandbook`.
 */
export function useHandbook(): HandbookIndex | undefined {
  const value = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
  if (!value && !loadError) loadHandbook().catch(() => {});
  return value;
}

/** Last load error, `undefined` while loading or after success. */
export function useHandbookError(): unknown {
  return useSyncExternalStore(subscribe, getError, getError);
}
