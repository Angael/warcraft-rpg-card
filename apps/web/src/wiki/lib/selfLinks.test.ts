/// <reference types="node" />
/**
 * Why: guards against wiki links that point at the entry they sit in (a no-op link + pointless hover preview).
 * Covers linkify's selfId skipping over every string in every real handbook entry, and the same-page href check
 * EntryLink uses to render plain text instead of a link.
 */
import { sourceEntries } from "@wrpg/handbook";
import { describe, expect, it } from "vitest";
import { loadContent } from "../../../../../packages/handbook/scripts/load-content.ts";
import { buildIndex } from "./handbook";
import { entryHref, isSamePageHref } from "./kinds";
import { linkify } from "./linkify";

function loadIndex() {
  const { entries, meta } = loadContent();
  return buildIndex(sourceEntries(entries, meta));
}

function strings(value: unknown, out: string[] = []): string[] {
  if (typeof value === "string") out.push(value);
  else if (Array.isArray(value)) for (const v of value) strings(v, out);
  else if (value && typeof value === "object")
    for (const [k, v] of Object.entries(value))
      if (k !== "id" && k !== "refs") strings(v, out);
  return out;
}

describe("wiki self-links", () => {
  it("linkify never links an entry's own text back to itself", () => {
    const index = loadIndex();
    const offenders: string[] = [];
    for (const e of index.entries) {
      for (const t of strings(e)) {
        if (linkify(index, t, e.refs, e.id).some((seg) => seg.id === e.id))
          offenders.push(`${e.id}: ${t.slice(0, 60)}`);
      }
    }
    expect(offenders).toEqual([]);
  });

  it("parada ranks mention „Parada” without a self-link", () => {
    const index = loadIndex();
    const segs = linkify(
      index,
      "pierwsza akcja „Parada” w turze",
      undefined,
      "skill:parada",
    );
    expect(segs.some((s) => s.id === "skill:parada")).toBe(false);
  });

  it("detects same-page hrefs (encoded or not), but not in-page anchors", () => {
    const href = entryHref("skill:parada");
    expect(isSamePageHref(href, href)).toBe(true);
    expect(isSamePageHref(href, decodeURIComponent(href))).toBe(true);
    expect(isSamePageHref(href, entryHref("skill:unik"))).toBe(false);
    expect(
      isSamePageHref(entryHref("pathLevel:x:2"), entryHref("classPath:x")),
    ).toBe(false);
  });
});
