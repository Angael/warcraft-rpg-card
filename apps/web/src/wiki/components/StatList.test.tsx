// Why: stat rows ("Typ: [[przywołanie|keyword:przywolanie]]") once showed the raw link markup.
import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";
import { StatList, TableView } from "./Entry";

const html = (inline: boolean) =>
  renderToStaticMarkup(
    <MemoryRouter>
      <StatList
        fields={{ Typ: "[[przywołanie|keyword:przywolanie]], pocisk" }}
        inline={inline}
      />
    </MemoryRouter>,
  );

describe("StatList manual links", () => {
  it("links the entry on full pages and shows plain text in cards", () => {
    expect(html(false)).toMatch(/<a [^>]*>przywołanie<\/a>/);
    expect(html(true)).toContain("przywołanie, pocisk");
    expect(html(false) + html(true)).not.toContain("[[");
  });
});

// Why: line breaks inside a value collapse in HTML, so a split cell would still read as one wall of text.
describe("paragraphs and lists inside values", () => {
  const text = "Wybierz 1 z poniższych:\n- pierwsza\n- druga\n\nRaz na dzień.";

  it.each([
    ["a table cell", <TableView key="t" columns={["Efekt"]} rows={[[text]]} />],
    ["a field", <StatList key="s" fields={{ Efekt: text }} inline />],
  ])("renders them in %s", (_, element) => {
    const out = renderToStaticMarkup(<MemoryRouter>{element}</MemoryRouter>);
    expect(out).toContain("<li>pierwsza</li><li>druga</li>");
    expect(out).toContain("<p>Raz na dzień.</p>");
  });
});
