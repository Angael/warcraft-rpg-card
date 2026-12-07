/** Covers chance bonuses on ability "Szansa:" lines (book-wide talent bonuses, #35 audit). */
import { describe, expect, it } from "vitest";
import { type FormulaSegment, resolveChance, resolveFormulas } from "./formula";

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

describe("chance based on a skill", () => {
  const values = {
    INT: 50,
    skillChances: { Ukrycie: 35, "Pierwsza Pomoc i Medycyna": 40 },
  };
  it("adds to the character's chance in that skill", () => {
    expect(flat(resolveChance("Ukrycie + 10", values))).toBe("45");
    expect(flat(resolveChance("Ukrycie + 10", values, bonus))).toBe("50");
    expect(flat(resolveChance("„Ukrycie”+20", values))).toBe("55");
    expect(flat(resolveChance("Ukrycie", values))).toBe("35");
    expect(flat(resolveChance("„Ukrycie”+1/5 INT + 10", values))).toBe("55");
    expect(flat(resolveChance("Pierwsza Pomoc & Medycyna + 20", values))).toBe(
      "60",
    );
  });
  it("names the skill in the breakdown", () => {
    const [seg] = resolveChance("Ukrycie + 10", values, bonus);
    expect(seg?.type === "formula" && seg.terms).toEqual([
      { kind: "bonus", sign: 1, label: "Ukrycie", value: 35 },
      { kind: "constant", sign: 1, value: 10 },
      { kind: "bonus", sign: 1, label: "Talent", value: 5 },
    ]);
  });
  it("leaves unknown names and remarks as text", () => {
    expect(flat(resolveChance("test przeciwstawny", values))).toBe(
      "test przeciwstawny",
    );
    expect(flat(resolveChance("Targowanie (Kapłana) + 10", values))).toBe(
      "Targowanie (Kapłana) + 10",
    );
  });
});

it("reads the whole level, unless it is someone else's", () => {
  expect(flat(resolveChance("60+poziom", { LVL: 10 }))).toBe("70");
  expect(flat(resolveFormulas("60+poziom celu", { LVL: 10 }))).toBe(
    "60+poziom celu",
  );
});
