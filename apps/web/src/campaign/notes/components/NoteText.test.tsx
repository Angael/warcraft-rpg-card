import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { NoteText } from "./NoteText";

const html = (text: string) => renderToStaticMarkup(<NoteText text={text} />);

describe("NoteText", () => {
  it("renders Obsidian-style Markdown", () => {
    const out = html(
      "# Port\n**łapówki** i ~~straż~~ *cicho*\n\n- [x] zrobione\n- [ ] nie\n\n1. raz\n\n`kod`\n\n| a | b |\n|---|---|\n| 1 | 2 |\n\n---",
    );
    expect(out).toContain("<h1>Port</h1>");
    expect(out).toContain("<strong>łapówki</strong>");
    expect(out).toContain("<del>straż</del>");
    expect(out).toContain("<em>cicho</em>");
    expect(out).toMatch(/<input type="checkbox"[^>]*checked/);
    expect(out).toContain("<ol>");
    expect(out).toContain("<code>kod</code>");
    expect(out).toContain("<td>2</td>");
    expect(out).toContain("<hr/>");
  });

  it("keeps single line breaks", () => {
    expect(html("raz\ndwa")).toContain("<br/>");
  });

  it("turns a callout quote into a box with a title", () => {
    const out = html("> [!warning] Pułapka\n> Podłoga się zapada");
    expect(out).toContain('data-callout="warning"');
    expect(out).toMatch(/data-callout-title="">Pułapka</);
    expect(out).toContain("Podłoga się zapada");
    expect(out).not.toContain("[!warning]");
    expect(html("> [!tip]\n> tekst")).toMatch(/>Wskazówka</);
    expect(html("> zwykły cytat")).not.toContain("data-callout");
  });

  it("never renders HTML, pictures or script links", () => {
    const out = html(
      '<img src=x onerror="alert(1)"><script>alert(1)</script>\n\n[x](javascript:alert(1)) ![p](https://e.com/p.png)',
    );
    expect(out).not.toContain("<img");
    expect(out).not.toContain("<script");
    expect(out).not.toContain("javascript:");
    expect(out).not.toContain("onerror");
  });

  it("links bare addresses in a new tab", () => {
    expect(html("https://example.com/a")).toContain(
      'href="https://example.com/a" target="_blank"',
    );
  });
});

it("resolves handbook IDs in prose without rewriting code, unknown IDs or existing links", () => {
  const ref = "[[Pancerz|keyword:pancerz]]";
  const out = html(
    `**${ref}** i ${ref}\n\n\`${ref}\` [[x|keyword:missing]] [${ref}](https://example.com)`,
  );
  expect(out.match(/href="\/wiki\/wpis\/keyword%3Apancerz"/g)).toHaveLength(2);
  expect(out).toContain(`<code>${ref}</code>`);
  expect(out).toContain("[[x|keyword:missing]]");
  expect(out).toContain(`>${ref}</a>`);
});
