/** Covers chance bonuses on ability "Szansa:" lines (book-wide talent bonuses, #35 audit). */
import { describe, expect, it } from "vitest";
import { type FormulaSegment, resolveFormulas } from "./formula";

const flat = (segments: FormulaSegment[]) =>
  segments.map((seg) => (seg.type === "text" ? seg.text : seg.result)).join("");
const bonus = [{ label: "Talent", amount: 5 }];

describe("chance bonuses", () => {
  it("adds the bonus to a resolvable chance line only", () => {
    const text = "Zasięg: 2+1/10 AGY\nSzansa: WS + MBB + 10";
    const values = { AGY: 20, WS: 41, MBB: 30 };
    expect(flat(resolveFormulas(text, values, false, bonus))).toBe(
      "Zasięg: 4\nSzansa: 86",
    );
    expect(flat(resolveFormulas(text, values))).toBe("Zasięg: 4\nSzansa: 81");
  });
  it("finds a chance inside a paragraph (a player's own description)", () => {
    const text = "Można użyć raz na 4 tury. Zasięg: 10 Szansa: UM + 10";
    expect(flat(resolveFormulas(text, { UM: 61 }, false, bonus))).toBe(
      "Można użyć raz na 4 tury. Zasięg: 10 Szansa: 76",
    );
    expect(
      flat(resolveFormulas("PrzedSzansa: UM + 10", { UM: 61 }, false, bonus)),
    ).toBe("PrzedSzansa: 71");
  });
  it("rounds a fractional UM down", () => {
    expect(
      flat(resolveFormulas("Szansa: UM + 5", { UM: 30.5 }, false, bonus)),
    ).toBe("Szansa: 40");
  });
  it("appends the bonus to a base it can't evaluate", () => {
    expect(
      flat(resolveFormulas("Szansa: Ukrycie + 10", {}, false, bonus)),
    ).toBe("Szansa: Ukrycie + 10 + 5");
  });
  it("leaves certain actions and trailing remarks alone", () => {
    expect(flat(resolveFormulas("Szansa: pewne", {}, false, bonus))).toBe(
      "Szansa: pewne",
    );
    expect(
      flat(
        resolveFormulas(
          "Szansa: UM+10 (-5 za każde)",
          { UM: 40 },
          false,
          bonus,
        ),
      ),
    ).toBe("Szansa: 55 (-5 za każde)");
  });
  it("lists the bonus in the breakdown", () => {
    const seg = resolveFormulas("Szansa: UM + 10", { UM: 61 }, false, bonus)[1];
    expect(seg?.type === "formula" && seg.terms.at(-1)).toEqual({
      kind: "bonus",
      sign: 1,
      label: "Talent",
      value: 5,
    });
  });
});
