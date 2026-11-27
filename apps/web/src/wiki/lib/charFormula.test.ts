import { describe, expect, it } from "vitest";
import { resolveFormulas } from "./charFormula";

const v = { SPT: 45, PER: 38, INT: 31, UM: 42 };
const res = (t: string, standalone = false) =>
  resolveFormulas(t, v, standalone)
    .map((x) => (x.type === "formula" ? `[${x.result}]` : x.text))
    .join("");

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
  });
  it("leaves bare references and plain numbers alone", () => {
    expect(res("test PER o 2 + 3")).toBe("test PER o 2 + 3");
    expect(res("UM", true)).toBe("[42]");
  });
});
