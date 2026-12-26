import { resolveFormulas } from "@/lib/formula";
/** Covers FormulaText rendering: resolved numbers replace formulas, plain text without a character. */
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { FormulaSource } from "./FormulaSource";
import { FormulaBreakdown, FormulaText } from "./FormulaText";

const values = { STR: 52, SPT: 45 };
const text = (html: string) => html.replace(/<[^>]+>/g, "");

describe("FormulaText", () => {
  it("replaces formulas with the character's numbers", () => {
    const html = renderToStaticMarkup(
      <FormulaText
        text="Pancerz: 1/20 STR, obrażenia 1d8+1/10 SPT"
        values={values}
      />,
    );
    expect(text(html)).toBe("Pancerz: 2, obrażenia 1d8 + 4");
  });
  it("renders the raw text without character values", () => {
    const html = renderToStaticMarkup(
      <FormulaText text="Pancerz: 1/20 STR" values={null} />,
    );
    expect(html).toBe("Pancerz: 1/20 STR");
  });
  it("breaks a formula into labelled rows", () => {
    const seg = resolveFormulas("1d8 + 1/20 STR", values, true)[0]!;
    if (seg.type !== "formula") throw new Error("expected formula");
    const html = text(renderToStaticMarkup(<FormulaBreakdown segment={seg} />));
    expect(html).toContain("Rzut kością+ 1d8");
    expect(html).toContain("1/20 STR 52+ 2,6");
    expect(html).toContain("Wynik1d8 + 2");
  });
  it("gives a whole stat's value once", () => {
    const seg = resolveFormulas("STR + 10", values, true)[0]!;
    if (seg.type !== "formula") throw new Error("expected formula");
    const html = text(renderToStaticMarkup(<FormulaBreakdown segment={seg} />));
    expect(html).toContain("STR+ 52Stała+ 10Wynik62");
  });
  it.each([
    [31, "+ 1,6", "Wynik1"],
    [39, "+ 1,9", "Wynik1"],
    [40, "+ 2", "Wynik2"],
  ])("shows 1/20 of %s to one decimal", (AGY, shown, result) => {
    const seg = resolveFormulas("1/20 AGY", { AGY }, true)[0]!;
    if (seg.type !== "formula") throw new Error("expected formula");
    const html = text(renderToStaticMarkup(<FormulaBreakdown segment={seg} />));
    expect(html).toContain(shown + result);
  });
  it.each([
    ["3+1/20 CHA", "3 + 1/20 CHA"],
    ["1d6+1/15 SPT-1/20 AGY", "1d6 + 1/15 SPT − 1/20 AGY"],
    ["UM - 5", "UM − 5"],
    ["Zbroja + premie", "Zbroja + premie"],
    ["Lodowo-ognisty + 10", "Lodowo-ognisty + 10"],
  ])("sets %s as %s", (source, set) => {
    expect(text(renderToStaticMarkup(<FormulaSource text={source} />))).toBe(
      set,
    );
  });
});
