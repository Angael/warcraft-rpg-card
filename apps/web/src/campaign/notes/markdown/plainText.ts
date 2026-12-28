/**
 * Why: a glance at a note's Markdown on a small tile: the words without the marks (#, **, >, [!warning], - [ ], table
 * rules). Rough on purpose; the full text is rendered by NoteText.
 * Use in: HandoutGallery's paper tiles. Keep out: anything that is shown as the note itself.
 */
import { stripLinks } from "@wrpg/handbook";
export const plainText = (markdown: string) =>
  stripLinks(markdown)
    .split("\n")
    .filter((line) => !/^\s*\|?[\s:|-]*-{3,}[\s:|-]*$/.test(line))
    .map((line) =>
      line
        .replace(/^\s*(>\s*)+/, "")
        .replace(/^\[!\w+\][+-]?\s*/, "")
        .replace(/^\s*#{1,6}\s+/, "")
        .replace(/^\s*([-*+]|\d+[.)])\s+(\[[ xX]\]\s+)?/, "")
        .replace(/^\s*\|\s*|\s*\|\s*$/g, "")
        .replace(/\s*\|\s*/g, " · ")
        .replace(/(\*\*|__|~~|`)/g, "")
        .replace(/(^|\W)[*_](\S[^*_]*)[*_](?=\W|$)/g, "$1$2")
        .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1"),
    )
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
