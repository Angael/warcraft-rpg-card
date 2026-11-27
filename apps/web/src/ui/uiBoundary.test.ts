/// <reference types="node" />
/**
 * Why: keeps src/ui a real design system: domain-free, Mantine-free and colouring only through
 * semantic tokens, so it can be themed (accent swap) and lifted out without dragging the app along.
 * Use in: CI (vitest). Exceptions: ui/legacy (Mantine wrappers being removed), tokens.css and the
 * Foundations/Tokens story (they are where the palette is defined and shown).
 */
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { describe, expect, it } from "vitest";

const UI_DIR = join(process.cwd(), "src/ui");

const walk = (dir: string): string[] =>
  readdirSync(dir)
    .sort()
    .flatMap((entry) => {
      const p = join(dir, entry);
      return statSync(p).isDirectory() ? walk(p) : [p];
    });

const files = walk(UI_DIR)
  .filter((p) => /\.(tsx?|css)$/.test(p) && !p.endsWith(".test.ts"))
  .map((p) => ({
    path: relative(process.cwd(), p),
    src: readFileSync(p, "utf8"),
  }))
  .filter((f) => !f.path.startsWith("src/ui/legacy/"));

const FORBIDDEN_IMPORT =
  /from\s+"(@mantine\/[^"]+|@\/(?:store|lib|data|wiki|components|pages|hooks)(?:\/[^"]*)?)"/;
const PALETTE_ALLOWED = new Set([
  "src/ui/tokens.css",
  "src/ui/Tokens.stories.tsx",
]);

describe("src/ui boundary", () => {
  it("imports nothing from Mantine or app/domain code", () => {
    const bad = files
      .map((f) => [f.path, FORBIDDEN_IMPORT.exec(f.src)?.[1]] as const)
      .filter(([, hit]) => hit)
      .map(([path, hit]) => `${path}: imports ${hit}`);
    expect(bad).toEqual([]);
  });

  it("colours only through semantic tokens (no --palette-*, no --mantine-*)", () => {
    const bad = files
      .filter((f) => !PALETTE_ALLOWED.has(f.path))
      .filter((f) => /var\(--(palette|mantine)-/.test(f.src))
      .map((f) => `${f.path}: use --text-*/--bg-*/--border*/--tone-* instead`);
    expect(bad).toEqual([]);
  });
});
