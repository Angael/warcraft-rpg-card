import type { HandbookChunk } from "@wrpg/handbook";
import { describe, expect, it } from "vitest";
import { breadcrumb, buildIndex } from "./handbook";
import { linkify, splitBold, stripMarkup, toBlocks } from "./linkify";

const chunk = {
  chunkId: "t",
  pageStart: 1,
  pageEnd: 2,
  entries: [
    {
      id: "class:wojownik",
      kind: "class",
      name: "Wojownik",
      page: 1,
      text: "",
    },
    {
      id: "abilitySchool:wojownik:orez",
      kind: "abilitySchool",
      name: "Oręż",
      page: 1,
      text: "",
      parentId: "class:wojownik",
    },
    {
      id: "ability:gniew",
      kind: "ability",
      name: "Gniew",
      page: 1,
      text: "",
      parentId: "abilitySchool:wojownik:orez",
    },
    { id: "rule:gniew", kind: "rule", name: "Gniew", page: 2, text: "" },
    {
      id: "keyword:ogluszenie",
      kind: "keyword",
      name: "Ogłuszenie",
      page: 2,
      text: "",
    },
  ],
} as unknown as HandbookChunk;
const index = buildIndex([chunk]);

describe("linkify", () => {
  it("links „quoted” names, preferring abilities over rules", () => {
    const segs = linkify(index, "Zyskujesz „Gniew” na 3 tury.");
    expect(segs).toEqual([
      { text: "Zyskujesz " },
      { text: "„Gniew”", id: "ability:gniew" },
      { text: " na 3 tury." },
    ]);
  });

  it("links first mention of explicit refs (case-insensitive)", () => {
    const segs = linkify(index, "Cel ma ogłuszenie i ogłuszenie.", [
      "keyword:ogluszenie",
    ]);
    expect(segs.filter((s) => s.id)).toEqual([
      { text: "ogłuszenie", id: "keyword:ogluszenie" },
    ]);
  });

  it("never links an entry to itself", () => {
    expect(linkify(index, "„Gniew”", undefined, "ability:gniew")[0]?.id).toBe(
      "rule:gniew",
    );
  });
});

describe("toBlocks", () => {
  it("splits paragraphs and list items", () => {
    expect(toBlocks("Wstęp\n- a\n- b\n\nKoniec")).toEqual([
      { type: "p", text: "Wstęp" },
      { type: "ul", items: ["a", "b"] },
      { type: "p", text: "Koniec" },
    ]);
  });

  // Real extracted texts (packages/handbook/data/c03-races-a.json) with the PDF's hard line breaks.
  it("unwraps hard line breaks mid-sentence", () => {
    const t =
      "jeżeli postać nie zda testu, otrzymuje\nładunek „Determinacji” [maksymalnie 7 ładunków].\nPostać może zużyć (jako darmową akcję) wszystkie\nzebrane przez siebie ładunki, gdy ma nie zdać\nwybranego testu, by obniżyć wyrzucony wynik o\n2 x liczba ładunków. Obniżenie wartości rzutu nie\nmoże wywołać krytycznego sukcesu.";
    expect(toBlocks(t)).toEqual([
      {
        type: "p",
        text: "jeżeli postać nie zda testu, otrzymuje ładunek „Determinacji” [maksymalnie 7 ładunków]. Postać może zużyć (jako darmową akcję) wszystkie zebrane przez siebie ładunki, gdy ma nie zdać wybranego testu, by obniżyć wyrzucony wynik o 2 x liczba ładunków. Obniżenie wartości rzutu nie może wywołać krytycznego sukcesu.",
      },
    ]);
    expect(
      toBlocks(
        "kiedy twoje Życie spadnie poniżej 1/3\nwartości maksymalnej, otrzymujesz 1d6+2 Energii/\nGniewu, oraz +1 Odporności na Magię do końca walki.",
      )[0],
    ).toEqual({
      type: "p",
      text: "kiedy twoje Życie spadnie poniżej 1/3 wartości maksymalnej, otrzymujesz 1d6+2 Energii/Gniewu, oraz +1 Odporności na Magię do końca walki.",
    });
  });

  it("keeps field lines, headings and indented lines on their own line", () => {
    expect(
      toBlocks(
        "BONUSY RASOWE\nRozmiar: średni [1,6 - 1,9]\nJęzyki: wspólny, ludzki\nPrzynależność: Przymierze\nCechy rasowe: +2 STA\nZdolności rasowe:",
      ),
    ).toEqual([
      {
        type: "p",
        text: "BONUSY RASOWE\nRozmiar: średni [1,6 - 1,9]\nJęzyki: wspólny, ludzki\nPrzynależność: Przymierze\nCechy rasowe: +2 STA\nZdolności rasowe:",
      },
    ]);
    expect(
      toBlocks(
        "Ludzie z Królestwa Stormwind stanowi trzon Przymierza.\nJego rycerze, kapłani, paladyni i magowie walczyli we\nwszystkich trzech wojnach.\nBONUSY DODATKOWE\n +3 CHA\n Otrzymuje: „Zbieranie informacji (1)”",
      ),
    ).toEqual([
      {
        type: "p",
        text: "Ludzie z Królestwa Stormwind stanowi trzon Przymierza. Jego rycerze, kapłani, paladyni i magowie walczyli we wszystkich trzech wojnach.\nBONUSY DODATKOWE\n+3 CHA\nOtrzymuje: „Zbieranie informacji (1)”",
      },
    ]);
  });

  it("joins wrapped list items and keeps numbered lines", () => {
    expect(
      toBlocks(
        "Zasady:\n- pierwszy punkt który\nzawija się\n- drugi\n\n1. raz\n2. dwa",
      ),
    ).toEqual([
      { type: "p", text: "Zasady:" },
      { type: "ul", items: ["pierwszy punkt który zawija się", "drugi"] },
      { type: "ol", items: ["raz", "dwa"], start: 1 },
    ]);
  });

  it("renders the FORMAT.md markup: sub-headings, lists, paragraphs", () => {
    expect(
      toBlocks(
        "Wstęp akapitu.\n\n### Testy przeciwstawne\n\nDruga część.\n- a\n- b\n3. trzy\n4. cztery",
      ),
    ).toEqual([
      { type: "p", text: "Wstęp akapitu." },
      { type: "h", text: "Testy przeciwstawne" },
      { type: "p", text: "Druga część." },
      { type: "ul", items: ["a", "b"] },
      { type: "ol", items: ["trzy", "cztery"], start: 3 },
    ]);
  });

  it("treats PDF private-use bullet glyphs as list items", () => {
    expect(toBlocks("\uF0B7 jeden\n\uF0A7 dwa")).toEqual([
      { type: "ul", items: ["jeden", "dwa"] },
    ]);
  });
});

describe("splitBold / stripMarkup", () => {
  it("splits bold terms", () => {
    expect(splitBold("**Walka wręcz (WS)** odzwierciedla")).toEqual([
      { text: "Walka wręcz (WS)", bold: true },
      { text: " odzwierciedla" },
    ]);
    expect(splitBold("bez **zamknięcia")).toEqual([
      { text: "bez **zamknięcia" },
    ]);
  });
  it("strips markup", () => {
    expect(stripMarkup("### Tytuł\n**A** b")).toBe("Tytuł\nA b");
  });
});

describe("breadcrumb", () => {
  it("walks parents root-first", () => {
    const e = index.byId.get("ability:gniew")!;
    expect(breadcrumb(index, e).map((x) => x.id)).toEqual([
      "class:wojownik",
      "abilitySchool:wojownik:orez",
    ]);
  });
});

describe("manual [[label|id]] links", () => {
  const index = buildIndex([chunk]);
  it("links the label to the id, inflected or not", () => {
    expect(linkify(index, "poza [[Gniewem|ability:gniew]] i reszta")).toEqual([
      { text: "poza " },
      { text: "Gniewem", id: "ability:gniew" },
      { text: " i reszta" },
    ]);
  });
  it("renders an unknown id as plain label", () => {
    expect(linkify(index, "[[Coś|keyword:brak]]")).toEqual([{ text: "Coś" }]);
  });
  it("is stripped from plain text", () => {
    expect(stripMarkup("a [[Gniewem|ability:gniew]] b")).toBe("a Gniewem b");
  });
});
