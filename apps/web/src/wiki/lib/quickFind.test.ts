import { describe, expect, it } from "vitest";
import { handbook } from "./handbookIndex";
import { quickFind } from "./quickFind";
import { buildSearchDocs } from "./search";

const docs = buildSearchDocs(handbook.entries, handbook.aliases);
/** Row names in the order the dialog shows them. */
const rows = (query: string) => {
  const r = quickFind(docs, query);
  return [
    ...r.best.map((h) => h.entry.name),
    ...r.pages.map((p) => p.label),
    ...r.entries.map((h) => h.entry.name),
  ];
};

describe("quickFind on the real handbook", () => {
  it.each([
    "Pech",
    "Mag",
    "Walka",
    "Wilk",
    "Woda",
    "Stan",
    "Zasadzka",
    "Pancerz",
    "Pochodnia",
    "Ścieżki klasowe",
  ])("puts the entry called „%s” first", (name) => {
    expect(rows(name.toLowerCase())[0]).toBe(name);
  });

  it("does not guess typos when the query is a real name", () => {
    const pech = rows("pech");
    for (const noise of ["Pochodzenia", "Zasady", "Majster", "Technomancja"])
      expect(pech).not.toContain(noise);
  });

  it("keeps a page first when the query names it", () => {
    expect(rows("przedmioty")[0]).toBe("Przedmioty");
    expect(rows("klasy")[0]).toBe("Klasy");
    expect(rows("ekwipunek")[0]).toBe("Karta postaci — Ekwipunek");
    expect(rows("czary")[0]).toBe("Zdolności");
  });

  it("still finds pages by a typo when nothing is called that", () => {
    expect(rows("przedmoity")[0]).toBe("Przedmioty");
  });

  it("lists every hit once", () => {
    const r = quickFind(docs, "mag");
    const ids = [...r.best, ...r.entries].map((h) => h.entry.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});
