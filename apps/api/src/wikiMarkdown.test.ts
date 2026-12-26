import { expect, test } from "bun:test";
import { handbook } from "@/wiki/lib/handbookIndex";
/** Keep the public wiki crawlable from the index all the way to individual handbook entries without a session. */
import { linkTargets } from "@wrpg/handbook";
import { make } from "./testTable";
import { entryMarkdown } from "./wikiMarkdown";

test("Markdown alternates link to each other, not the SPA or MCP", async () => {
  const { app } = make();
  async function read(path: string) {
    const result = await app.request(path);
    expect(result.status).toBe(200);
    expect(result.headers.get("content-type")).toContain("text/markdown");
    return result.text();
  }
  expect(await (await app.request("/llms.txt")).text()).toContain("/wiki.md");
  const root = await read("/wiki.md");
  expect(root).toContain("(/wiki/klasy.md)");
  expect(await read("/wiki/klasy.md")).toContain(
    "(/wiki/wpis/class%3Awojownik.md)",
  );
  const warrior = await read("/wiki/wpis/class%3Awojownik.md");
  expect(warrior).toContain("(/wiki/wpis/ability%3Afuria%3Agniew.md)");
  expect(await read("/wiki/wpis/ability:furia:gniew.md")).toContain("# Gniew");
  expect(await read("/wiki/wierzchowce.md")).toContain("(/wiki/wpis/creature");
  for (const path of ["/wiki/unknown.md", "/wiki/wpis/unknown.md"])
    expect((await app.request(path)).status).toBe(404);
});
test("all wiki articles render with valid entry links and without raw wiki markup", () => {
  const broken = new Set<string>();
  for (const entry of handbook.entries) {
    const text = entryMarkdown(entry);
    if (linkTargets(text).length) broken.add(entry.id);
    for (const [, id] of text.matchAll(/\]\(\/wiki\/wpis\/([^)]+)\.md\)/g))
      if (!handbook.byId.has(decodeURIComponent(id))) broken.add(id);
  }
  expect([...broken]).toEqual([]);
});

test("large Markdown lists negotiate gzip", async () => {
  const { app } = make();
  const path = "/wiki/zdolnosci.md";
  const compressed = await app.request(path, {
    headers: { "accept-encoding": "gzip" },
  });
  expect(compressed.headers.get("content-encoding")).toBe("gzip");
  const plain = await app.request(path);
  expect(plain.headers.get("content-encoding")).toBeNull();
  expect(
    await new Response(
      compressed.body!.pipeThrough(new DecompressionStream("gzip")),
    ).text(),
  ).toBe(await plain.text());
});
