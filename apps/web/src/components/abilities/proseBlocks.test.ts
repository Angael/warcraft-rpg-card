import { describe, expect, it } from "vitest";
import { parseProse } from "./proseBlocks";

describe("parseProse", () => {
  it("splits headings, paragraphs and lists", () => {
    expect(
      parseProse("Wstęp.\n\n### Awanse (3)\n\nopis\n- a\n- b\nKoniec\n3. x"),
    ).toEqual([
      { kind: "paragraph", text: "Wstęp." },
      { kind: "heading", text: "Awanse (3)" },
      { kind: "paragraph", text: "opis" },
      { kind: "list", ordered: false, start: 1, items: ["a", "b"] },
      { kind: "paragraph", text: "Koniec" },
      { kind: "list", ordered: true, start: 3, items: ["x"] },
    ]);
  });

  it("leaves a negative number at a line start alone", () => {
    expect(parseProse("-10 do Odwagi")).toEqual([
      { kind: "paragraph", text: "-10 do Odwagi" },
    ]);
  });
});
