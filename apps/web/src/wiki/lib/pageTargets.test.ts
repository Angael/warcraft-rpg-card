import { describe, expect, it } from "vitest";
import { searchPages } from "./pageTargets";

const first = (q: string) => searchPages(q)[0]?.href;

describe("searchPages", () => {
  it("finds wiki sections by their label and synonyms", () => {
    expect(first("przedmioty")).toBe("/wiki/przedmioty");
    expect(first("Przedm")).toBe("/wiki/przedmioty");
    expect(first("potwory")).toBe("/wiki/istoty");
    expect(first("pochodzenia")).toBe("/wiki/pochodzenia");
  });
  it("finds sheet tabs and app pages", () => {
    expect(first("ekwipunek")).toBe("/equipment");
    expect(first("karta")).toBe("/info");
    expect(first("kreator")).toBe("/create");
  });
  it("ignores too-short queries", () => {
    expect(searchPages("k")).toEqual([]);
  });
});
