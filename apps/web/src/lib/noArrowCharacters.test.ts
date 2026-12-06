/**
 * Why: the app never shows arrow characters ("→", "⇒"…) in its text; a change of state is drawn with
 * an arrow icon (lucide `ArrowRight`) instead. Scans the app source (code, not comments) and the
 * handbook data, so a new string with an arrow fails here.
 */
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { describe, expect, it } from "vitest";

const ARROWS = /[←-⇿⟰-⟿⤀-⥿⬀-⬯]/u;
const SRC = join(__dirname, "..");
const HANDBOOK_CONTENT = join(
  __dirname,
  "../../../../packages/handbook/content",
);

const files = (dir: string, ext: RegExp): string[] =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return files(path, ext);
    return ext.test(name) ? [path] : [];
  });

/** Code without comments (good enough for this check: no arrows inside regex/strings with "//"). */
const stripComments = (code: string) =>
  code.replace(/\/\*[\s\S]*?\*\//g, "").replace(/(^|[^:"'`\\])\/\/.*$/gm, "$1");

const hits = (path: string, text: string) =>
  text
    .split("\n")
    .flatMap((line, i) =>
      ARROWS.test(line)
        ? [`${relative(SRC, path)}:${i + 1}: ${line.trim()}`]
        : [],
    );

describe("no arrow characters in the app's text", () => {
  it("app source (outside comments)", () => {
    const found = files(SRC, /\.tsx?$/)
      .filter((path) => !/\.test\.tsx?$/.test(path))
      .flatMap((path) => hits(path, stripComments(readFileSync(path, "utf8"))));
    expect(found).toEqual([]);
  });

  it("handbook data", () => {
    const found = files(HANDBOOK_CONTENT, /\.json$/).flatMap((path) =>
      hits(path, readFileSync(path, "utf8")),
    );
    expect(found).toEqual([]);
  });
});
