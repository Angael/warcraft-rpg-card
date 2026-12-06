// @vitest-environment happy-dom
import { expect, it } from "vitest";
import { findNewVersion } from "./appVersion";

const page = (...assets: string[]) =>
  `<!doctype html><html><head><link rel="icon" href="/icon.png">${assets
    .map((a) =>
      a.endsWith(".css")
        ? `<link rel="stylesheet" href="/assets/${a}">`
        : `<link rel="modulepreload" href="/assets/${a}">`,
    )
    .join("")}</head><body></body></html>`;
const doc = (html: string) =>
  new DOMParser().parseFromString(html, "text/html");

it("ignores the same build, also after lazy chunks were added to the page", () => {
  const running = doc(page("index-a.js", "index-a.css", "lazy-a.js"));
  expect(findNewVersion(page("index-a.js", "index-a.css"), running)).toBeNull();
});

it("reports a build with a changed script or stylesheet", () => {
  const running = doc(page("index-a.js", "index-a.css"));
  expect(findNewVersion(page("index-b.js", "index-a.css"), running)).toContain(
    "index-b.js",
  );
  expect(findNewVersion(page("index-a.js", "index-b.css"), running)).toContain(
    "index-b.css",
  );
});

it("ignores pages that are not a build of the app", () => {
  expect(
    findNewVersion("<h1>Maintenance</h1>", doc(page("index-a.js"))),
  ).toBeNull();
});
