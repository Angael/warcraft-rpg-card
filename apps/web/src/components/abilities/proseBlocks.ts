/**
 * Why: splits handbook text (packages/handbook/FORMAT.md markup) into the blocks AbilityProse renders.
 * Use in: AbilityProse. Keep out: React, inline formatting.
 */
export type ProseBlock =
  | { kind: "heading"; text: string }
  | { kind: "paragraph"; text: string }
  | { kind: "list"; ordered: boolean; start: number; items: string[] };

export const parseProse = (text: string): ProseBlock[] => {
  const blocks: ProseBlock[] = [];
  let open: Extract<ProseBlock, { kind: "list" }> | undefined;
  for (const raw of text.split("\n")) {
    const line = raw.trim();
    const item = /^(?:(-)|(\d+)\.) (.+)$/u.exec(line);
    if (item) {
      const ordered = !item[1];
      if (!open || open.ordered !== ordered) {
        open = {
          kind: "list",
          ordered,
          start: Number(item[2] ?? 1),
          items: [],
        };
        blocks.push(open);
      }
      open.items.push(item[3]!);
      continue;
    }
    // A blank line between two items does not end the list ("1. … ⏎⏎ 2. …").
    if (!line) continue;
    open = undefined;
    blocks.push(
      line.startsWith("### ")
        ? { kind: "heading", text: line.slice(4) }
        : { kind: "paragraph", text: line },
    );
  }
  return blocks;
};
