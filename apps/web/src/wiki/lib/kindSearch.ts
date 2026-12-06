/** Loads only the active kind's full-text shard for the wiki list filters. */
import type { EntryKind } from "@wrpg/handbook";
import type { WikiSearchShard } from "@wrpg/handbook/wikiManifest";
import { useEffect, useState } from "react";

const root = "../../../../../packages/handbook/wiki-search/";
const loaders = import.meta.glob<WikiSearchShard>(
  "../../../../../packages/handbook/wiki-search/*.json",
  { import: "default" },
);
const cache = new Map<EntryKind, Promise<WikiSearchShard>>();

export function useKindSearch(kind: EntryKind | undefined, query: string) {
  const active = query ? kind : undefined;
  const [shard, setShard] = useState<{
    kind: EntryKind;
    data: WikiSearchShard;
  }>();
  const [failed, setFailed] = useState<EntryKind>();
  const [attempt, setAttempt] = useState(0);
  // biome-ignore lint/correctness/useExhaustiveDependencies: attempt restarts a failed request
  useEffect(() => {
    if (!active) return;
    const load = loaders[`${root}${active}.json`];
    if (!load) return;
    const request = cache.get(active) ?? load();
    cache.set(active, request);
    let current = true;
    void request.then(
      (data) => {
        if (current) setShard({ kind: active, data });
      },
      () => {
        if (cache.get(active) === request) cache.delete(active);
        if (current) setFailed(active);
      },
    );
    return () => {
      current = false;
    };
  }, [active, attempt]);

  const text = active && shard?.kind === active ? shard.data.text : undefined;
  const retry =
    active && failed === active
      ? () => {
          setFailed(undefined);
          setAttempt((n) => n + 1);
        }
      : undefined;
  return { text, pending: Boolean(active && !text && !retry), retry };
}
