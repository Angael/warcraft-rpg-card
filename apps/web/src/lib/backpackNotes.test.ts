import { describe, expect, it } from "vitest";
import {
  parseBackpackNotes,
  sumInventoryWeightsFromNotes,
} from "./backpackNotes";

const values = { INT: 45, STR: 30 };
const pick = (notes: string) =>
  parseBackpackNotes(notes, values).map((t) => ({
    text: notes.slice(t.start, t.end),
    kind: t.kind,
    result: t.kind === "formula" ? t.segment.result : undefined,
  }));

describe("parseBackpackNotes", () => {
  it("finds weights in the forms players write", () => {
    expect(
      pick("Kostur 1j, czapka 0,5 j. i 2 jednostki, 1 J, 1.5j, 2 jabłka").map(
        (t) => t.text,
      ),
    ).toEqual(["1j", "0,5 j", "2 jednostki", "1 J", "1.5j"]);
  });

  it("computes formulas and bare stats, names item bonuses", () => {
    expect(pick("INT/15 h, 6+1/10 INT godzin, STR, czapka +7 INT")).toEqual([
      { text: "INT/15", kind: "formula", result: "3" },
      { text: "6+1/10 INT", kind: "formula", result: "10" },
      { text: "STR", kind: "formula", result: "30" },
      { text: "+7 INT", kind: "bonus", result: undefined },
    ]);
  });

  it("keeps the spacing before an unsigned bonus outside the editable range", () => {
    expect(pick("Pas:  2 STR\n  3 STA").map((t) => t.text)).toEqual([
      "2 STR",
      "3 STA",
    ]);
  });

  it("leaves stats alone without a character, keeps weights", () => {
    expect(parseBackpackNotes("INT/15 0,5 j", null).map((t) => t.kind)).toEqual(
      ["weight"],
    );
  });
});

describe("sumInventoryWeightsFromNotes", () => {
  it("sums to one decimal", () => {
    expect(sumInventoryWeightsFromNotes("0,7j 0.1j 2 jednostki")).toBe(2.8);
  });
});
