import type { HandbookEntry } from "@wrpg/handbook";
import { describe, expect, it } from "vitest";
import { buildIndex, crumbTrail, entryContext, groupLabel } from "./handbook";

const e = (
  x: Partial<HandbookEntry> & Pick<HandbookEntry, "id" | "kind" | "name">,
) => ({ page: 1, text: "", ...x }) as HandbookEntry;

const index = buildIndex([
  {
    chunkId: "t",
    pageStart: 1,
    pageEnd: 1,
    entries: [
      e({
        id: "rule:slowa_kluczowe",
        kind: "rule",
        name: "Słowa kluczowe",
        text: "Wstęp.",
      }),
      e({
        id: "keyword:dotyk",
        kind: "keyword",
        name: "Dotyk",
        parentId: "rule:slowa_kluczowe",
        group: "Główne (decydujące o rodzaju akcji)",
      } as Partial<HandbookEntry> as HandbookEntry),
      e({ id: "rule:a", kind: "rule", name: "Sekcja" }),
      e({ id: "rule:b", kind: "rule", name: "Sekcja", parentId: "rule:a" }),
      e({ id: "rule:c", kind: "rule", name: "Punkt", parentId: "rule:b" }),
    ],
  },
]);

describe("crumbTrail", () => {
  it("drops the kind crumb when the section repeats its label", () => {
    const t = crumbTrail(
      index,
      index.byId.get("keyword:dotyk")!,
      "Słowa kluczowe",
    );
    expect(t.showKind).toBe(false);
    expect(t.ancestors.map((a) => a.id)).toEqual(["rule:slowa_kluczowe"]);
  });

  it("keeps only the deeper of two equally named ancestors", () => {
    const t = crumbTrail(index, index.byId.get("rule:c")!, "Zasady");
    expect(t.showKind).toBe(true);
    expect(t.ancestors.map((a) => a.id)).toEqual(["rule:b"]);
  });
});

describe("groupLabel", () => {
  it("splits the parenthesised description", () => {
    expect(groupLabel("Główne (decydujące o rodzaju akcji)")).toEqual({
      title: "Główne",
      note: "decydujące o rodzaju akcji",
    });
  });
  it("sentence-cases all-caps headings", () => {
    expect(groupLabel("WIERZCHOWCE")).toEqual({ title: "Wierzchowce" });
  });
});

it("keyword context is its group", () => {
  expect(entryContext(index, index.byId.get("keyword:dotyk")!)).toBe("Główne");
});
