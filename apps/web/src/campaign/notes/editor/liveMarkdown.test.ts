// @vitest-environment happy-dom
import { markdown, markdownLanguage } from "@codemirror/lang-markdown";
import { EditorSelection, EditorState } from "@codemirror/state";
import { EditorView } from "@codemirror/view";
import { describe, expect, it } from "vitest";
import { toggleStars } from "./format";
import { decorate } from "./liveMarkdown";

const stateOf = (doc: string, from = 0, to = from) =>
  EditorState.create({
    doc,
    selection: EditorSelection.single(from, to),
    extensions: markdown({ base: markdownLanguage }),
  });

/** The text as it is read: what is replaced is gone, or stands as `‹widget›`. */
const shown = (doc: string, caret: number | null = null) => {
  const state = stateOf(doc, caret ?? 0);
  let out = "";
  let at = 0;
  decorate(state, caret !== null).between(0, doc.length, (from, to, value) => {
    if (from === to || value.spec.class) return;
    out += doc.slice(at, from);
    const { widget } = value.spec;
    if (widget) out += `‹${widget.text ?? widget.isChecked ?? "—"}›`;
    at = to;
  });
  return out + doc.slice(at);
};

describe("live Markdown", () => {
  it("hides the marks except on the line with the caret", () => {
    const doc = "## Port\n**łapówki** i *cicho*";
    expect(shown(doc)).toBe("Port\nłapówki i cicho");
    expect(shown(doc, 3)).toBe("## Port\nłapówki i cicho");
    expect(shown(doc, doc.length)).toBe("Port\n**łapówki** i *cicho*");
  });

  it("draws lists, and keeps the bullet while its words are written", () => {
    const doc = "- raz\n  - dwa\n\n1. trzy\n\n- [x] cztery";
    const drawn = "‹•›raz\n‹•›dwa\n\n‹1.›trzy\n\n‹true›cztery";
    expect(shown(doc)).toBe(drawn);
    expect(shown(doc, 5)).toBe(drawn);
    expect(shown(doc, 0)).toContain("- raz");
  });

  it("titles callouts, also those without a title", () => {
    expect(shown("> [!warning] Pułapka\n> Kolce")).toBe("Pułapka\nKolce");
    expect(shown("> [!tip]\n> Tekst")).toBe("‹Wskazówka›\nTekst");
    expect(shown("- raz\n\n  > [!tip] Dwa\n  > Tekst")).toBe(
      "‹•›raz\n\n  Dwa\n  Tekst",
    );
  });

  it("hides a link's address, but not plain brackets", () => {
    expect(shown("[**Wiki**](/wiki/wpis/a) i [nic]")).toBe("Wiki i [nic]");
  });

  it("draws a table until the caret is in it", () => {
    const doc = "a\n\n| x | y |\n|---|---|\n| 1 | 2 |";
    expect(shown(doc)).toBe("a\n\n‹| x | y |\n|---|---|\n| 1 | 2 |›");
    expect(shown(doc, doc.length)).toBe(doc);
  });

  it.each([
    "",
    "#",
    "> ",
    "- ",
    "- [ ]",
    "***",
    "> - [ ] a\n> | a |\n> |---|",
    "[](x)",
    "```\nkod",
    "1. > # a",
    "\\*a\\*",
  ])("survives half-written text: %j", (doc) => {
    for (const caret of [null, 0, doc.length])
      expect(() => shown(doc, caret)).not.toThrow();
  });
});

it("Ctrl+B and Ctrl+I put the stars on and off, together too", () => {
  const view = new EditorView({ state: stateOf("zły pies", 5) });
  const press = (stars: "*" | "**") => {
    toggleStars(stars)(view);
    return view.state.doc.toString();
  };
  expect(press("**")).toBe("zły **pies**");
  expect(press("*")).toBe("zły ***pies***");
  expect(press("**")).toBe("zły *pies*");
  expect(press("*")).toBe("zły pies");
});
