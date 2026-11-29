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

describe("retired entry ids", () => {
  it("resolve to the entry that absorbed them without duplicating it", () => {
    const idx = buildIndex([
      {
        chunkId: "x",
        pageStart: 522,
        pageEnd: 523,
        entries: [
          e({
            id: "table:widzenia_w_ciemnosci",
            kind: "table",
            name: "Tabela Widzenia w Ciemności",
            page: 522,
            pageEnd: 523,
          }),
        ],
      },
    ]);
    expect(idx.byId.get("table:widzenia_w_ciemnosci_dalszy_ciag")?.id).toBe(
      "table:widzenia_w_ciemnosci",
    );
    expect(idx.entries).toHaveLength(1);
  });
});

it("legacy entry ids resolve to the moved entry", async () => {
  const { readFileSync } = await import("node:fs");
  const chunk = JSON.parse(
    readFileSync(
      new URL(
        "../../../../../packages/handbook/data/c04-races-b.json",
        import.meta.url,
      ),
      "utf8",
    ),
  );
  const index = buildIndex([chunk]);
  const zandalari = index.byId.get("race:trolle_zandalari");
  expect(zandalari?.kind).toBe("race");
  expect(zandalari?.parentId).toBeUndefined();
  expect(index.byId.get("origin:plemiona_trolli:trolle_zandalari")).toBe(
    zandalari,
  );
  expect(index.entries.filter((e) => e === zandalari)).toHaveLength(1);
  expect(
    index.children.get("race:trolle_zandalari")?.map((c) => c.id),
  ).toContain("ability:plemiona_trolli_trolle_zandalari:kraina_bogow");
});
