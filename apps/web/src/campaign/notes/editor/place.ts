/**
 * Why: reading the syntax tree around the caret, and finding where a new table or rule may stand without running into its
 * neighbours. Use in: format and table. Keep out: the commands themselves.
 */
import { ensureSyntaxTree, syntaxTree } from "@codemirror/language";
import type { EditorState } from "@codemirror/state";
import type { SyntaxNode } from "@lezer/common";

const PARSE_MS = 50;
export const treeOf = (state: EditorState) =>
  ensureSyntaxTree(state, state.doc.length, PARSE_MS) ?? syntaxTree(state);

export const ancestor = (node: SyntaxNode | null, name: string) => {
  let at = node;
  while (at && at.name !== name) at = at.parent;
  return at;
};

export const textOfLine = (state: EditorState, number: number) =>
  number >= 1 && number <= state.doc.lines ? state.doc.line(number).text : "";

/**
 * Where a new block goes: in place of an empty line, otherwise under the caret's line, and under the whole list, quote or
 * table around it. `before` and `after` keep it apart from its neighbours and leave a line to go on writing.
 */
export function placeForBlock(state: EditorState) {
  const { doc } = state;
  const line = doc.lineAt(state.selection.main.to);
  let node: SyntaxNode | null = treeOf(state).resolveInner(line.to, -1);
  while (node?.parent && node.parent.name !== "Document") node = node.parent;
  const isInside =
    node?.parent &&
    node.to >= line.to &&
    !/Heading|^Paragraph$/.test(node.name);
  const last = isInside && node ? doc.lineAt(node.to) : line;
  const isEmpty = !isInside && !line.text.trim();
  const above = isEmpty
    ? textOfLine(state, line.number - 1).trim()
    : last.text.trim();
  const below =
    last.number < doc.lines ? textOfLine(state, last.number + 1) : null;
  return {
    from: isEmpty ? line.from : last.to,
    to: last.to,
    before: isEmpty ? (above ? "\n" : "") : "\n\n",
    after: below === null || below.trim() ? "\n" : "",
  };
}
