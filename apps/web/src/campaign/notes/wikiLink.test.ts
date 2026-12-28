import { HANDBOOK_ENTRIES, LINK_MARKUP } from "@wrpg/handbook";
import { describe, expect, it } from "vitest";
import { insertLink, openLinkAt } from "./wikiLink";

/** `^` marks the caret. */
const at = (marked: string) => {
  const caret = marked.indexOf("^");
  return [marked.replace("^", ""), caret] as const;
};
const queryAt = (marked: string) => openLinkAt(...at(marked))?.query;

describe("openLinkAt", () => {
  it("finds the link being typed", () => {
    expect(openLinkAt(...at("Ma [[Panc^ i miecz"))).toEqual({
      start: 3,
      caret: 9,
      query: "Panc",
    });
    expect(queryAt("[[kula og^")).toBe("kula og");
    expect(queryAt("[[Pancerz|keyword:pancerz]] i [[mie^")).toBe("mie");
    expect(queryAt("[[mie^ i [[Pancerz|keyword:pancerz]]")).toBe("mie");
    expect(queryAt("[[mie^]]")).toBe("mie");
  });

  it("finds nothing without a query, on another line or in a finished link", () => {
    for (const text of [
      "[[^",
      "[[ ^",
      "[Panc^",
      "[[Panc\n^",
      "[[Panc\nerz^",
      "[[Panc]]^",
      "[[Pan^cerz|keyword:pancerz]]",
      "[[Pancerz|key^word:pancerz]]",
      "[[Pancerz|keyword:pancerz]]^",
    ])
      expect(queryAt(text), text).toBeUndefined();
  });
});

describe("insertLink", () => {
  const insert = (marked: string, name = "Pancerz") => {
    const [text, caret] = at(marked);
    const link = openLinkAt(text, caret);
    if (!link) throw new Error("no open link");
    const next = insertLink(text, link, { id: "keyword:pancerz", name });
    return `${next.text.slice(0, next.caret)}^${next.text.slice(next.caret)}`;
  };

  it("replaces what was typed and puts the caret after the link", () => {
    expect(insert("Ma [[panc^ i miecz")).toBe(
      "Ma [[Pancerz|keyword:pancerz]]^ i miecz",
    );
    expect(insert("[[panc^]].")).toBe("[[Pancerz|keyword:pancerz]]^.");
  });

  it("writes a readable link for every handbook entry", () => {
    const link = { start: 0, caret: 3, query: "x" };
    const broken = HANDBOOK_ENTRIES.filter((entry) => {
      const { text } = insertLink("[[x", link, entry);
      const [match] = text.matchAll(LINK_MARKUP);
      return match?.[0] !== text || match[2] !== entry.id;
    });
    expect(broken.map(({ id }) => id)).toEqual([]);
  });
});
