/** Resolve handbook references in Markdown prose for NoteText. Leave code and existing links alone. */
import { handbook } from "@/wiki/lib/handbookIndex";
import { entryHref } from "@/wiki/lib/kinds";
import { LINK_MARKUP } from "@wrpg/handbook";
import type { PhrasingContent, Root, RootContent } from "mdast";

function expand(node: RootContent): RootContent[] {
  if (node.type === "link" || node.type === "linkReference") return [node];
  if ("children" in node) {
    const children: RootContent[] = node.children;
    for (let i = children.length - 1; i >= 0; i--) {
      const child = children[i];
      if (child) children.splice(i, 1, ...expand(child));
    }
  }
  if (node.type !== "text" || !node.value.includes("[[")) return [node];
  const parts: PhrasingContent[] = [];
  let start = 0;
  for (const match of node.value.matchAll(LINK_MARKUP)) {
    const [markup, label, id] = match;
    if (!handbook.byId.has(id)) continue;
    if (match.index > start)
      parts.push({ type: "text", value: node.value.slice(start, match.index) });
    parts.push({
      type: "link",
      url: entryHref(id),
      children: [{ type: "text", value: label }],
    });
    start = match.index + markup.length;
  }
  if (!start) return [node];
  if (start < node.value.length)
    parts.push({ type: "text", value: node.value.slice(start) });
  return parts;
}

export const remarkHandbookLinks = () => (tree: Root) => {
  tree.children.forEach(expand);
};
