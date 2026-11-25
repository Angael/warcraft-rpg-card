/**
 * Splits the handbook into per-page text files for extraction agents and the validator.
 * Writes packages/handbook/.pages/NNN.txt (reading order, from the committed .txt)
 * NNN.layout.txt (pdftotext -layout, helps with tables/columns) and NNN.columns.txt
 * (true column reading order, see columns.ts). Gitignored.
 * Usage: node packages/handbook/scripts/pages.ts
 */
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { columnsText } from "./columns.ts";

const root = path.resolve(import.meta.dirname, "../../..");
const out = path.resolve(import.meta.dirname, "../.pages");
mkdirSync(out, { recursive: true });

const pages = readFileSync(
  path.join(root, "apps/web/public/warcraft-rpg-10.1.0.txt"),
  "utf8",
).split("\f");
const pdf = path.join(root, "apps/web/public/Warcraft-RPG-10.1.0.pdf");

for (let i = 0; i < pages.length; i++) {
  const n = i + 1;
  const id = String(n).padStart(3, "0");
  writeFileSync(path.join(out, `${id}.txt`), pages[i]);
  if (n <= 573) {
    const layout = execFileSync(
      "pdftotext",
      ["-layout", "-f", String(n), "-l", String(n), pdf, "-"],
      {
        encoding: "utf8",
      },
    );
    writeFileSync(path.join(out, `${id}.layout.txt`), layout);
    writeFileSync(path.join(out, `${id}.columns.txt`), columnsText(layout));
  }
}
console.log(`wrote ${pages.length} pages to ${out}`);
