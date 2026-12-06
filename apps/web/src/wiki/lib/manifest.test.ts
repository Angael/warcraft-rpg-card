/** Compares the generated summary lookups and shards with the full wiki index. */
import { sourceEntries } from "@wrpg/handbook";
import type { WikiSearchShard } from "@wrpg/handbook/wikiManifest";
import { expect, it } from "vitest";
import {
  loadContent,
  readSearchAliases,
} from "../../../../../packages/handbook/scripts/load-content.ts";
import { bodyText } from "./entryText";
import { backrefs, buildIndex } from "./handbook";
import { linkify, resolveName, stripMarkup } from "./linkify";
import { manifestIndex } from "./manifest";
import { buildSearchDocs } from "./search";

const { entries, meta } = loadContent();
const full = buildIndex(sourceEntries(entries, meta), readSearchAliases());

const ids = (entries: readonly { id: string }[]) => entries.map(({ id }) => id);
const listMap = <Key>(map: ReadonlyMap<Key, readonly { id: string }[]>) =>
  [...map].map(([key, values]) => [key, ids(values)]);

it("preserves every full index lookup, including retired IDs and cross-file relationships", () => {
  expect(
    [...manifestIndex.byId].map(([key, entry]) => [key, entry.id]),
  ).toEqual([...full.byId].map(([key, entry]) => [key, entry.id]));
  expect(listMap(manifestIndex.children)).toEqual(listMap(full.children));
  expect(listMap(manifestIndex.byKind)).toEqual(listMap(full.byKind));
  expect(listMap(manifestIndex.byName)).toEqual(listMap(full.byName));

  const refs = new Set(full.entries.flatMap((entry) => entry.refs ?? []));
  expect([...manifestIndex.backrefs.keys()]).toEqual([...refs]);
  for (const id of new Set([...full.byId.keys(), ...refs]))
    expect(ids(manifestIndex.backrefs.get(id) ?? []), id).toEqual(
      ids(backrefs(full, id)),
    );

  expect(
    manifestIndex.entries.some((entry) => {
      const parent = entry.parentId && manifestIndex.byId.get(entry.parentId);
      return parent && parent.file !== entry.file;
    }),
  ).toBe(true);
  expect(
    manifestIndex.entries.some((entry) =>
      manifestIndex.backrefs
        .get(entry.id)
        ?.some((referrer) => referrer.file !== entry.file),
    ),
  ).toBe(true);
});

it("resolves every name and self-link exclusion as the full index does", () => {
  for (const entry of full.entries) {
    for (const selfId of [undefined, entry.id]) {
      expect(resolveName(manifestIndex, entry.name, selfId)?.id, entry.id).toBe(
        resolveName(full, entry.name, selfId)?.id,
      );
    }
    const text = `„${entry.name}” [[cel|${entry.id}]]`;
    expect(linkify(manifestIndex, text, entry.refs)).toEqual(
      linkify(full, text, entry.refs),
    );
  }

  const text = "[[dalszy ciąg|table:widzenia_w_ciemnosci_dalszy_ciag]]";
  expect(linkify(manifestIndex, text)).toEqual(linkify(full, text));
});

it("provides legacy search text, alias matches and Quick Find snippets by kind", async () => {
  const shards = import.meta.glob<WikiSearchShard>(
    "../../../../../packages/handbook/wiki-search/*.json",
    { import: "default" },
  );
  const docs = new Map(
    buildSearchDocs(full.entries, full.aliases).map((doc) => [
      doc.entry.id,
      doc,
    ]),
  );
  let compared = 0;
  for (const [kind, summaries] of manifestIndex.byKind) {
    const shard =
      await shards[
        `../../../../../packages/handbook/wiki-search/${kind}.json`
      ]!();
    for (const [i, summary] of summaries.entries()) {
      const doc = docs.get(summary.id);
      if (!doc) continue;
      expect(shard.text[i], summary.id).toBe(doc.text);
      expect(summary.aliases ?? [], summary.id).toEqual([
        ...new Set([
          ...(doc.entry.aliases ?? []),
          ...(full.aliases.get(summary.id) ?? []),
        ]),
      ]);
      const expected = stripMarkup(bodyText(doc.entry))
        .replace(/\s+/g, " ")
        .trim();
      const clip = (text: string) =>
        text.length > 120 ? `${text.slice(0, 119).trimEnd()}…` : text;
      expect(
        shard.snippets?.[i] || clip(summary.snippet ?? ""),
        summary.id,
      ).toBe(clip(expected));
      compared++;
    }
  }
  expect(compared).toBe(docs.size);
});
