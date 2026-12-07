/** Checks the summary index mirrors the full-entry index, so listings and pages agree. */
import { expect, it } from "vitest";
import { buildBackrefs } from "./entryLookups";
import { handbook as full } from "./handbookIndex";
import { linkify, resolveName } from "./linkify";
import { buildSearchDocs } from "./search";
import { wikiIndex } from "./wikiIndex";

const ids = (entries: readonly { id: string }[]) => entries.map(({ id }) => id);
const listMap = <Key>(map: ReadonlyMap<Key, readonly { id: string }[]>) =>
  [...map].map(([key, values]) => [key, ids(values)]);

it("preserves every full index lookup, including retired IDs", () => {
  expect([...wikiIndex.byId].map(([key, entry]) => [key, entry.id])).toEqual(
    [...full.byId].map(([key, entry]) => [key, entry.id]),
  );
  expect(listMap(wikiIndex.children)).toEqual(listMap(full.children));
  expect(listMap(wikiIndex.byKind)).toEqual(listMap(full.byKind));
  expect(listMap(wikiIndex.byName)).toEqual(listMap(full.byName));

  const refs = new Set(full.entries.flatMap((entry) => entry.refs ?? []));
  const fullBackrefs = buildBackrefs(full.entries);
  expect([...wikiIndex.backrefs.keys()]).toEqual([...refs]);
  for (const id of new Set([...full.byId.keys(), ...refs]))
    expect(ids(wikiIndex.backrefs.get(id) ?? []), id).toEqual(
      ids(fullBackrefs.get(id) ?? []),
    );
});

it("resolves every name and self-link exclusion as the full index does", () => {
  for (const entry of full.entries) {
    for (const selfId of [undefined, entry.id]) {
      expect(resolveName(wikiIndex, entry.name, selfId)?.id, entry.id).toBe(
        resolveName(full, entry.name, selfId)?.id,
      );
    }
    const text = `„${entry.name}” [[cel|${entry.id}]]`;
    expect(linkify(wikiIndex, text, entry.refs)).toEqual(
      linkify(full, text, entry.refs),
    );
  }
});

it("gives summary rows the same search text and aliases as full entries", () => {
  const docs = buildSearchDocs(full.entries, full.aliases);
  const summaryDocs = new Map(
    buildSearchDocs(wikiIndex.entries, undefined, wikiIndex.searchText).map(
      (doc) => [doc.entry.id, doc],
    ),
  );
  for (const doc of docs) {
    const summary = summaryDocs.get(doc.entry.id);
    expect(summary?.text, doc.entry.id).toBe(doc.text);
    expect(summary?.aliases, doc.entry.id).toEqual(doc.aliases);
  }
});
