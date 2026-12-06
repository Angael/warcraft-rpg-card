/** Exercises the domain-file cache and its manifest-driven loading boundary. */
import type { ContentData } from "@wrpg/handbook";
import { expect, it, vi } from "vitest";
import { readContentFiles } from "../../../../../packages/handbook/scripts/load-content.ts";
import { createContentFileStore, loadContentFile } from "./contentFiles";
import { manifestIndex } from "./manifest";

const raceId = "race:gnomy";
const raceFile = "races/gnomy.json";
const files = readContentFiles();
const raceData = files.find(({ path }) => path === raceFile)!.data;

it("deduplicates concurrent and later requests to the same file", async () => {
  const load = vi.fn(async () => raceData);
  const store = createContentFileStore(manifestIndex, () => load);

  const first = store.loadContentFile(raceFile);
  expect(store.loadContentFile(raceFile)).toBe(first);
  expect(store.getEntry(raceId)).toEqual({ status: "loading" });

  const result = await first;
  expect(result.status).toBe("ready");
  expect(await store.loadContentFile(raceFile)).toBe(result);
  expect(load).toHaveBeenCalledTimes(1);
});

it("imports exactly one domain file for one entry, and batches IDs in the same file", async () => {
  const load = vi.fn(async () => raceData);
  const getLoader = vi.fn((path: string) =>
    path === raceFile ? load : undefined,
  );
  const store = createContentFileStore(manifestIndex, getLoader);
  const child = manifestIndex.children
    .get(raceId)
    ?.find((entry) => manifestIndex.files[entry.file] === raceFile);
  expect(child).toBeDefined();

  await store.ensureEntries([child!.id]);
  expect(getLoader.mock.calls).toEqual([[raceFile]]);
  expect(store.getEntry(child!.id)).toMatchObject({
    status: "ready",
    entry: { id: child!.id, parentId: raceId },
  });
  await store.ensureEntries([raceId, child!.id, child!.id]);
  expect(load).toHaveBeenCalledTimes(1);
});

it("publishes load errors and retries only the affected file on demand", async () => {
  const error = new Error("offline");
  const load = vi
    .fn<() => Promise<ContentData>>()
    .mockRejectedValueOnce(error)
    .mockResolvedValueOnce(raceData);
  const store = createContentFileStore(manifestIndex, () => load);
  const states: string[] = [];
  const unsubscribe = store.subscribe(() =>
    states.push(store.getEntry(raceId).status),
  );

  await store.ensureEntries([raceId]);
  const failure = store.getEntry(raceId);
  expect(failure).toMatchObject({ status: "error", error });
  if (failure.status !== "error") throw new Error("Expected an error state");
  await store.ensureEntries([raceId]);
  expect(load).toHaveBeenCalledTimes(1);

  const retry = failure.retry();
  expect(failure.retry()).toBe(retry);
  await retry;
  unsubscribe();

  expect(load).toHaveBeenCalledTimes(2);
  expect(store.getEntry(raceId)).toMatchObject({
    status: "ready",
    entry: { id: raceId },
  });
  expect(states).toEqual(["loading", "error", "loading", "ready"]);
});

it("distinguishes unknown IDs, missing files and missing entries from failures", async () => {
  const store = createContentFileStore(manifestIndex, () => undefined);
  expect(store.getEntry("race:unknown")).toEqual({ status: "missing" });
  expect(store.getEntry(raceId)).toEqual({ status: "missing" });
  expect(await store.loadContentFile(raceFile)).toEqual({ status: "missing" });

  const empty = createContentFileStore(manifestIndex, () => async () => ({
    entries: [],
  }));
  await empty.ensureEntries([raceId]);
  expect(empty.getEntry(raceId)).toEqual({ status: "missing" });
});

it("loads a real Vite glob entry and resolves a retired ID through the canonical row", async () => {
  const result = await loadContentFile(raceFile);
  expect(result).toMatchObject({ status: "ready" });
  if (result.status !== "ready") throw new Error("Expected a loaded file");
  expect(result.entries.get(raceId)).toMatchObject({
    id: raceId,
    text: expect.any(String),
  });
  expect(result.entries.get(raceId)).not.toHaveProperty("grants");

  const retired = "origin:plemiona_trolli:trolle_zandalari";
  const canonical = "race:trolle_zandalari";
  const load = vi.fn(
    async () =>
      files.find(({ path }) => path === "races/trolle_zandalari.json")!.data,
  );
  const store = createContentFileStore(manifestIndex, (path) =>
    path === "races/trolle_zandalari.json" ? load : undefined,
  );
  await store.ensureEntries([retired]);
  expect(load).toHaveBeenCalledTimes(1);
  expect(store.getEntry(retired)).toEqual(store.getEntry(canonical));
  expect(store.getEntry(retired)).toMatchObject({
    status: "ready",
    entry: { id: canonical },
  });
});
