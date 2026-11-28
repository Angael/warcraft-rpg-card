import type { HandbookEntry } from "@wrpg/handbook";
import { describe, expect, it } from "vitest";
import { buildSearchDocs, highlightRanges, normalize, search } from "./search";

const e = (
  id: string,
  kind: HandbookEntry["kind"],
  name: string,
  text = "",
): HandbookEntry => ({ id, kind, name, text, page: 1 }) as HandbookEntry;

const docs = buildSearchDocs([
  e("rule:zrecznosc", "rule", "Zręczność", "Cecha opisująca gibkość."),
  e(
    "ability:heroiczny_cios",
    "ability",
    "Heroiczny Cios",
    "Potężne uderzenie.",
  ),
  e(
    "rule:walka",
    "rule",
    "Walka",
    "W walce możesz użyć zdolności Heroiczny Cios.",
  ),
  e("keyword:ogluszenie", "keyword", "Ogłuszenie", "Postać traci akcję."),
  e("pathLevel:x", "pathLevel", "Poziom 2 Heroiczny", ""),
  e("skill:lucznictwo", "skill", "Łucznictwo", ""),
]);

describe("normalize", () => {
  it("folds Polish diacritics including ł", () => {
    expect(normalize("Zażółć gęślą jaźń ŁÓDŹ")).toBe("zazolc gesla jazn lodz");
  });
});

describe("search", () => {
  it("is diacritics-insensitive", () => {
    expect(search(docs, "zrecznosc")[0]?.entry.id).toBe("rule:zrecznosc");
    expect(search(docs, "ogluszenie")[0]?.entry.id).toBe("keyword:ogluszenie");
    expect(search(docs, "lucz")[0]?.entry.id).toBe("skill:lucznictwo");
  });

  it("ranks name hits above body mentions and penalizes level headings", () => {
    const ids = search(docs, "heroiczny cios").map((h) => h.entry.id);
    expect(ids[0]).toBe("ability:heroiczny_cios");
    expect(ids).toContain("rule:walka");
    expect(ids.indexOf("rule:walka")).toBeGreaterThan(0);
    const single = search(docs, "heroiczny").map((h) => h.entry.id);
    expect(single).toContain("ability:heroiczny_cios");
    expect(single).not.toContain("pathLevel:x");
  });

  it("shows level containers only when nothing else matches", () => {
    expect(search(docs, "poziom 2").map((h) => h.entry.id)).toEqual([
      "pathLevel:x",
    ]);
  });

  it("finds school abilities by structured stats and distinguishes different stats", () => {
    const ability = {
      kind: "ability",
      name: "Pocisk",
      text: "Wystrzeliwujesz we wroga pocisk z magicznej energii.",
      page: 1,
      parentId: "abilitySchool:test",
    } as const;
    const d = buildSearchDocs([
      { ...ability, id: "ability:a", fields: { Obrażenia: "1d10 [Krew]" } },
      { ...ability, id: "ability:b", fields: { Obrażenia: "1d10 [Lód]" } },
    ]);
    expect(search(d, "pocisk obrazenia krew").map((h) => h.entry.id)).toEqual([
      "ability:a",
    ]);
    expect(search(d, "pocisk")).toHaveLength(2);
  });

  it("dedupes identical options and demotes generic numeric names", () => {
    const d = buildSearchDocs([
      e("pathOption:a", "pathOption", "+2 STR, +2 CHA", "+2 STR, +2 CHA"),
      e("pathOption:b", "pathOption", "+2 STR, +2 CHA", "+2 STR, +2 CHA"),
      e("talent:c", "talent", "Strateg", "Zwiększa INT."),
    ]);
    const ids = search(d, "str").map((h) => h.entry.id);
    expect(ids).toEqual(["talent:c", "pathOption:a"]);
  });

  it("requires every token (AND) and supports kind filters", () => {
    expect(search(docs, "heroiczny zrecznosc")).toHaveLength(0);
    expect(
      search(docs, "cios", { kinds: ["rule"] }).map((h) => h.entry.id),
    ).toEqual(["rule:walka"]);
    expect(search(docs, "   ")).toEqual([]);
  });

  it("highlights tokens in the original (accented) text", () => {
    expect(highlightRanges("Zręczność", "zrecz")).toEqual([[0, 5]]);
  });

  it("highlights a short token as its own word, not inside a longer match", () => {
    expect(highlightRanges("Burza z piorunami", "burza z piorunami")).toEqual([
      [0, 5],
      [6, 7],
      [8, 17],
    ]);
  });

  it("does not highlight short tokens mid-word", () => {
    expect(highlightRanges("Deszcz i Pioruny", "burza z")).toEqual([]);
    // "burza" ≈ "Burzy" is a typo-level (inflection) word match; "z" still never lights up mid-word.
    expect(highlightRanges("Furia Burzy", "burza z")).toEqual([[6, 11]]);
  });

  it("prefers word-start matches for longer tokens", () => {
    expect(highlightRanges("Wichura burzowa", "burz")).toEqual([[8, 12]]);
  });
});

describe("creature children", () => {
  it("hides stat fragments but keeps named creature abilities searchable", () => {
    const d = buildSearchDocs([
      {
        ...e("ability:a", "ability", "Szansa na Blok: 20%"),
        parentId: "creature:x",
      } as HandbookEntry,
      {
        ...e("ability:b", "ability", "Zmiana Pozycji"),
        parentId: "creature:x",
      } as HandbookEntry,
    ]);
    expect(search(d, "blok")).toEqual([]);
    expect(search(d, "zmiana pozycji")[0]?.entry.id).toBe("ability:b");
  });
});

describe("aliases", () => {
  const d = buildSearchDocs(
    [
      {
        ...e("table:bronie", "table", "Bronie jednoręczne", "Nazwa Cena"),
        aliases: ["sklep", "przedmioty", "cennik broni"],
      } as HandbookEntry,
      e("item:miecz", "item", "Miecz Jednoręczny", "Parada."),
      e("rule:sklepienie", "rule", "Sklepienie niebieskie", ""),
      e("rule:handel", "rule", "Handel", "Kupujesz w sklepie."),
    ],
    new Map([["item:miecz", ["przedmiot", "oręż"]]]),
  );

  it("matches entry.aliases and the alias file", () => {
    // Exact alias first; "przedmiot" (one letter off) follows as a fuzzy hit.
    expect(search(d, "przedmioty").map((h) => h.entry.id)).toEqual([
      "table:bronie",
      "item:miecz",
    ]);
    expect(
      search(d, "przedm")
        .map((h) => h.entry.id)
        .sort(),
    ).toEqual(["item:miecz", "table:bronie"]);
    expect(search(d, "orez")[0]?.entry.id).toBe("item:miecz");
    expect(search(d, "cennik broni")[0]?.entry.id).toBe("table:bronie");
  });

  it("ranks alias hits below real name hits but above body text", () => {
    const ids = search(d, "sklep").map((h) => h.entry.id);
    expect(ids).toEqual(["rule:sklepienie", "table:bronie", "rule:handel"]);
  });

  it("never highlights alias text in the shown name", () => {
    expect(highlightRanges("Bronie jednoręczne", "sklep")).toEqual([]);
  });
});

describe("fuzzy tiers", () => {
  it("finds names with typos and initials, below literal hits", () => {
    expect(search(docs, "heroicny cois")[0]?.entry.id).toBe(
      "ability:heroiczny_cios",
    );
    expect(search(docs, "hc")[0]?.entry.id).toBe("ability:heroiczny_cios");
    expect(search(docs, "zrecznsoc")[0]?.entry.id).toBe("rule:zrecznosc");
  });

  it("highlights a typo-matched word", () => {
    expect(highlightRanges("Heroiczny Cios", "heroicny")).toEqual([[0, 9]]);
  });
});
