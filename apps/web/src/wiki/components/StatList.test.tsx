// Why: stat rows ("Typ: [[przywołanie|keyword:przywolanie]]") once showed the raw link markup.
import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router";
import { describe, expect, it } from "vitest";
import { StatList } from "./Entry";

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
