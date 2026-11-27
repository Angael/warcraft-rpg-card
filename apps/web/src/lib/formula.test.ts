import { describe, expect, it } from "vitest";
import { type FormulaSegment, resolveFormulas } from "./formula";

const v = { SPT: 45, PER: 38, INT: 31, STR: 52, UM: 42 };
const res = (t: string, standalone = false) =>
  resolveFormulas(t, v, standalone)
    .map((x) => (x.type === "formula" ? `[${x.result}]` : x.text))
    .join("");
const only = (t: string, standalone = false) =>
  resolveFormulas(t, v, standalone).find(
    (x): x is Extract<FormulaSegment, { type: "formula" }> =>
      x.type === "formula",
  )!;

describe("resolveFormulas", () => {
  it("resolves stat formulas", () => {
    expect(res("UM + 10", true)).toBe("[52]");
    expect(res("10+1/10 PER", true)).toBe("[13]");
    expect(res("1d8+1/10 INT [Błyskawica]", true)).toBe(
      "[1d8 + 3] [Błyskawica]",
    );
  });
  it("resolves formulas in prose", () => {
    expect(res("zadajesz do 4+1/15 SPT dowolnym")).toBe(
      "zadajesz do [7] dowolnym",
    );
    expect(res("koszt 1/10 INT Energii")).toBe("koszt [3] Energii");
    expect(res("Wartość pancerza: 1/20 STR")).toBe("Wartość pancerza: [2]");
  });
  it("leaves bare references and plain numbers alone", () => {
    expect(res("test PER o 2 + 3")).toBe("test PER o 2 + 3");
    expect(res("UM", true)).toBe("[42]");
  });
  it("handles subtraction and unknown tokens", () => {
    expect(res("1d6+1/10 SPT-10", true)).toBe("[1d6 - 6]");
    expect(res("1/10 CHA")).toBe("1/10 CHA");
  });
  it("explains each term", () => {
    expect(only("1d8 + 1/20 SPT + 2", true).terms).toEqual([
      { kind: "dice", sign: 1, dice: "1d8" },
      {
        kind: "stat",
        sign: 1,
        token: "SPT",
        label: "Duch",
        base: 45,
        fraction: { numerator: 1, denominator: 20 },
        value: 2,
      },
      { kind: "constant", sign: 1, value: 2 },
    ]);
    expect(only("UM - 5", true).terms[1]).toEqual({
      kind: "constant",
      sign: -1,
      value: 5,
    });
  });
});
