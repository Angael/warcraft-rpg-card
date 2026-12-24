/**
 * Why: Obsidian's callouts (`> [!warning] Title`) in GM notes: a quote whose first line names a kind becomes a box of
 * that kind, with its own title. A remark plugin, so the text stays plain Markdown everywhere else.
 * Use in: NoteText. Keep out: rendering (NoteText's components) and links between notes (there are none).
 */
import type { Blockquote, Paragraph, Root, RootContent } from "mdast";

export type CalloutTone =
  | "info"
  | "success"
  | "warning"
  | "danger"
  | "magic"
  | "neutral";

/** Obsidian's kinds and their aliases, by the colour they take. */
const TONES: Partial<Record<string, CalloutTone>> = {
  note: "info",
  info: "info",
  todo: "info",
  abstract: "info",
  summary: "info",
  tldr: "info",
  tip: "success",
  hint: "success",
  important: "magic",
  success: "success",
  check: "success",
  done: "success",
  question: "warning",
  help: "warning",
  faq: "warning",
  warning: "warning",
  caution: "warning",
  attention: "warning",
  failure: "danger",
  fail: "danger",
  missing: "danger",
  danger: "danger",
  error: "danger",
  bug: "danger",
  example: "magic",
  quote: "neutral",
  cite: "neutral",
};

/** Polish titles of the common kinds, when the GM gives none. */
const TITLES: Partial<Record<string, string>> = {
  note: "Notatka",
  info: "Info",
  tip: "Wskazówka",
  important: "Ważne",
  warning: "Uwaga",
  caution: "Ostrożnie",
  danger: "Niebezpieczeństwo",
  question: "Pytanie",
  example: "Przykład",
  quote: "Cytat",
  success: "Udało się",
  todo: "Do zrobienia",
};

const MARKER = /^\[!(\w+)\][+-]?[ \t]*([^\n]*)\n?/;

export const calloutOf = (kind: string) => {
  const key = kind.toLowerCase();
  return {
    tone: TONES[key] ?? "info",
    title: TITLES[key] ?? key[0].toUpperCase() + key.slice(1),
  };
};

function toCallout(quote: Blockquote) {
  const first = quote.children[0];
  if (first?.type !== "paragraph") return;
  const lead = first.children[0];
  if (lead?.type !== "text") return;
  const match = MARKER.exec(lead.value);
  if (!match) return;
  const [whole, kind, ownTitle] = match;
  const { tone, title } = calloutOf(kind);
  lead.value = lead.value.slice(whole.length);
  if (!lead.value) first.children.shift();
  // A line break right after the title line.
  if (first.children[0]?.type === "break") first.children.shift();
  if (!first.children.length) quote.children.shift();
  const heading: Paragraph = {
    type: "paragraph",
    children: [{ type: "text", value: ownTitle.trim() || title }],
    data: { hProperties: { dataCalloutTitle: "" } },
  };
  quote.children.unshift(heading);
  quote.data = { ...quote.data, hProperties: { dataCallout: tone } };
}

const walk = (nodes: readonly RootContent[]) => {
  for (const node of nodes) {
    if (node.type === "blockquote") toCallout(node);
    if ("children" in node) walk(node.children);
  }
};

export const remarkCallouts = () => (tree: Root) => walk(tree.children);
