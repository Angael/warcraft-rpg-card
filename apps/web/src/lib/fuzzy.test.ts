import { describe, expect, it } from "vitest";
import {
  editDistance,
  fuzzyComboboxFilter,
  fuzzySearch,
  typoMatch,
} from "./fuzzy";

const items = [
  { name: "Kula Ognia", text: "Zadaje obrażenia od ognia." },
  { name: "Żelazny Pancerz", text: "Chroni przed ciosami." },
  { name: "Fireball", text: "" },
  { name: "Lodowa Strzała", text: "Spowalnia cel, kula lodu." },
];
const find = (q: string) =>
  fuzzySearch(items, q, (i) => [i.name, i.text]).map((i) => i.name);

describe("fuzzy", () => {
  it("bounds edit distance with swaps", () => {
    expect(editDistance("kual", "kula", 1)).toBe(1);
    expect(editDistance("abcdef", "x", 2)).toBe(3);
  });

  it("matches typos only on long-enough tokens", () => {
    expect(typoMatch("fierball", "fireball")).toBe(true);
    expect(typoMatch("ognai", "ognia")).toBe(true);
    expect(typoMatch("kul", "kot")).toBe(false);
  });

  it("forgives diacritics, partial words, initials and typos", () => {
    expect(find("zelazny")).toEqual(["Żelazny Pancerz"]);
    expect(find("kul og")[0]).toBe("Kula Ognia");
    expect(find("ko")[0]).toBe("Kula Ognia");
    expect(find("fierbal")).toEqual(["Fireball"]);
    expect(find("kual ognai")).toEqual(["Kula Ognia"]);
  });

  it("ranks name hits above body text and keeps order on request", () => {
    expect(find("kula")).toEqual(["Kula Ognia", "Lodowa Strzała"]);
    expect(
      fuzzySearch(items, "kula", (i) => [i.name, i.text], { keepOrder: true })
        .length,
    ).toBe(2);
    expect(find("")).toHaveLength(items.length);
  });

  it("does not match typos in body text", () => {
    expect(find("ciosamy")).toEqual([]);
  });

  it("filters Mantine options and groups", () => {
    const out = fuzzyComboboxFilter({
      search: "czlowek",
      options: [
        { value: "orc", label: "Ork" },
        { group: "Sojusz", items: [{ value: "human", label: "Człowiek" }] },
      ],
    });
    expect(out).toEqual([
      { group: "Sojusz", items: [{ value: "human", label: "Człowiek" }] },
    ]);
  });
});
