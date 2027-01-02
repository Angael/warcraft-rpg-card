/**
 * Why: what the format bar and its shortcuts do to a note's Markdown. Each command works on the selection, or on the word or
 * line at the caret, and takes off what it has put on. The marks are read from the syntax tree, never guessed from the text.
 * Use in: actions (buttons and keys) and FormatBar (what is on at the caret). Keep out: drawing (liveMarkdown), tables (table).
 */
import { redoDepth, undoDepth } from "@codemirror/commands";
import {
  type ChangeSpec,
  EditorSelection,
  type EditorState,
  type Line,
  type Text,
} from "@codemirror/state";
import type { Command } from "@codemirror/view";
import type { SyntaxNode } from "@lezer/common";
import { ancestor, placeForBlock, textOfLine, treeOf } from "./place";
import { type Align, tableAt } from "./table";

/* ---------- Inside a line: bold, italic, struck out, code ---------- */

const INLINE = {
  bold: { node: "StrongEmphasis", mark: "**" },
  italic: { node: "Emphasis", mark: "*" },
  strike: { node: "Strikethrough", mark: "~~" },
  code: { node: "InlineCode", mark: "`" },
} as const;
export type Inline = keyof typeof INLINE;

/** What stands before a line's words: quote marks, the indent, then a heading's or a list item's mark. */
const PREFIX =
  /^((?:[ \t]*>[ ]?)*)([ \t]*)(?:(#{1,6})(?:[ \t]+|$)|([-*+]|\d+[.)])(?:[ \t]+(\[[ xX]\])(?:[ \t]+|$)|[ \t]+|$))?/;
const CALLOUT = /^\[!(\w+)\][+-]?[ \t]*/;

export const prefixOf = (text: string) => {
  const [whole = "", quote = "", indent = "", hashes, bullet, box] =
    PREFIX.exec(text) ?? [];
  return {
    length: whole.length,
    quote,
    indent,
    level: hashes?.length ?? 0,
    list: box
      ? ("task" as const)
      : bullet
        ? /\d/.test(bullet)
          ? ("ordered" as const)
          : ("bullet" as const)
        : null,
    number: Number.parseInt(bullet ?? "", 10),
  };
};
type Prefix = ReturnType<typeof prefixOf>;
export type ListKind = NonNullable<Prefix["list"]>;

const linesIn = (state: EditorState, from: number, to: number) => {
  const lines: Line[] = [];
  for (let at = state.doc.lineAt(from); ; at = state.doc.line(at.number + 1)) {
    lines.push(at);
    if (at.to >= to || at.number === state.doc.lines) return lines;
  }
};

/** The words of a selection, line by line and cell by cell: marks never reach over those, nor over outer spaces. */
function wordsIn(state: EditorState, from: number, to: number) {
  const parts: { from: number; to: number }[] = [];
  for (const line of linesIn(state, from, to)) {
    const { length } = prefixOf(line.text);
    const words =
      line.from +
      length +
      (CALLOUT.exec(line.text.slice(length))?.[0].length ?? 0);
    const start = Math.max(from, words);
    const end = Math.min(to, line.to);
    if (start >= end) continue;
    const inTable = ancestor(treeOf(state).resolveInner(line.to, -1), "Table");
    if (inTable && /^[\s|:-]+$/.test(line.text)) continue;
    let at = start;
    const text = state.doc.sliceString(start, end);
    for (const part of inTable ? text.split(/(?<!\\)\|/) : [text]) {
      const trimmed = part.trim();
      const first = at + part.length - part.trimStart().length;
      if (trimmed) parts.push({ from: first, to: first + trimmed.length });
      at += part.length + 1;
    }
  }
  return parts;
}

/** The marked run around the whole of `from`–`to`. A caret counts only inside the marks. */
function runAround(state: EditorState, kind: Inline, from: number, to: number) {
  for (const side of [1, -1] as const) {
    const run = ancestor(
      treeOf(state).resolveInner(from, side),
      INLINE[kind].node,
    );
    if (!run || run.to < to) continue;
    if (from < to || (from > run.from && from < run.to)) return run;
  }
  return null;
}

const unmark = ({ from, to }: SyntaxNode, size: number): ChangeSpec[] => [
  { from, to: from + size },
  { from: to - size, to },
];

/** A caret between marks with nothing in them yet, which the tree does not know. */
function isInEmptyMarks({ doc }: EditorState, kind: Inline, at: number) {
  const { mark } = INLINE[kind];
  const char = mark[0];
  const around = doc.sliceString(Math.max(0, at - 6), at + 6);
  const middle = Math.min(6, at);
  let count = 0;
  while (around[middle - count - 1] === char && around[middle + count] === char)
    count++;
  // Three stars are both; one is only italic, two only bold.
  return kind === "italic" ? count % 2 === 1 : count >= mark.length;
}

/** "**word |**": the marks stop working after a space, yet it is still bold for whoever writes it. */
function spaceBeforeMarks({ doc }: EditorState, kind: Inline, at: number) {
  const { mark } = INLINE[kind];
  const line = doc.lineAt(at);
  const before = line.text.slice(0, at - line.from);
  const after = line.text.slice(at - line.from);
  const spaces = before.length - before.trimEnd().length;
  if (!spaces || !after.startsWith(mark) || after[mark.length] === mark[0])
    return 0;
  const words = before.trimEnd();
  const open = words.lastIndexOf(mark);
  return open >= 0 &&
    open + mark.length < words.length &&
    (words.split(mark).length - 1) % 2 === 1
    ? spaces
    : 0;
}

/** Texts in which a word has just been marked: the same button once more takes the marks off. */
const justMarked = new WeakSet<Text>();

/** "***words*|**": out of the italics, still in the bold; until something is written the tree sees both. */
const justLeft = new WeakMap<Text, { kind: Inline; at: number }>();
const isJustLeft = (doc: Text, kind: Inline, at: number) => {
  const left = justLeft.get(doc);
  return left?.kind === kind && left.at === at;
};

/** Closes one mark at the end of its words. The marks that end there too stay open, so this one must be the inner one. */
function leaveRun(
  state: EditorState,
  kind: Inline,
  run: SyntaxNode,
  head: number,
): { changes?: ChangeSpec; at: number; isInside: boolean } {
  const { mark } = INLINE[kind];
  const others = (Object.keys(INLINE) as Inline[])
    .filter((other) => other !== kind)
    .flatMap((other) => {
      const around = runAround(state, other, head, head);
      const isEnding =
        around && /^[*~`]*$/.test(state.doc.sliceString(head, around.to));
      return isEnding ? [{ run: around, mark: INLINE[other].mark }] : [];
    })
    .sort((a, b) => a.run.from - b.run.from);
  const sizes = others.reduce((sum, other) => sum + other.mark.length, 0);
  const from = Math.min(run.from, ...others.map((other) => other.run.from));
  const start = Math.max(
    run.from + mark.length,
    ...others.map((other) => other.run.from + other.mark.length),
  );
  const end = Math.max(run.to, ...others.map((other) => other.run.to));
  // Only marks standing together can change places.
  if (
    !others.length ||
    start - from !== sizes + mark.length ||
    end - head !== sizes + mark.length
  )
    return { at: run.to, isInside: false };
  const outer = others.map((other) => other.mark);
  return {
    changes: [
      { from, to: start, insert: outer.join("") + mark },
      { from: head, to: end, insert: mark + outer.reverse().join("") },
    ],
    at: head + mark.length,
    isInside: true,
  };
}

export const toggleInline =
  (kind: Inline): Command =>
  (view) => {
    const { state } = view;
    const { mark, node } = INLINE[kind];
    const size = mark.length;
    let hasMarkedWord = false;
    let left: number | null = null;
    const change = state.changeByRange((range) => {
      const { from, to, head } = range;
      const moved = (changes: ChangeSpec[], start = from, end = to) => {
        const set = state.changes(changes);
        const a = set.mapPos(start, 1);
        const b = Math.max(a, set.mapPos(end, -1));
        return {
          changes: set,
          range: range.empty
            ? EditorSelection.cursor(set.mapPos(head, head === end ? -1 : 1))
            : range.anchor <= head
              ? EditorSelection.range(a, b)
              : EditorSelection.range(b, a),
        };
      };
      if (range.empty) {
        const run = runAround(state, kind, head, head);
        if (run) {
          const rest = state.doc.sliceString(head, run.to);
          const isLeft = isJustLeft(state.doc, kind, head);
          if (isLeft) return { range: EditorSelection.cursor(head - size) };
          if (!/^[*~`]+$/.test(rest) || justMarked.has(state.doc))
            return moved(unmark(run, size));
          // At the end of the marked words: what comes next is without this mark, and keeps the others.
          const { changes, at, isInside } = leaveRun(state, kind, run, head);
          if (isInside) left = at;
          return { changes, range: EditorSelection.cursor(at) };
        }
        if (isInEmptyMarks(state, kind, head))
          return moved([
            { from: head - size, to: head },
            { from: head, to: head + size },
          ]);
        const spaces = spaceBeforeMarks(state, kind, head);
        if (spaces)
          return {
            changes: [
              { from: head - spaces, insert: mark },
              { from: head, to: head + size },
            ],
            range: EditorSelection.cursor(head + size),
          };
        const word = state.wordAt(head);
        if (!word)
          return {
            changes: { from: head, insert: mark + mark },
            range: EditorSelection.cursor(head + size),
          };
        hasMarkedWord = true;
        return moved(
          [
            { from: word.from, insert: mark },
            { from: word.to, insert: mark },
          ],
          word.from,
          word.to,
        );
      }
      const parts = wordsIn(state, from, to);
      const runs = parts.map((part) =>
        runAround(state, kind, part.from, part.to),
      );
      if (parts.length && runs.every((run) => run !== null)) {
        const once = new Map(runs.map((run) => [run.from, run]));
        return moved([...once.values()].flatMap((run) => unmark(run, size)));
      }
      const changes: ChangeSpec[] = [];
      for (const part of parts) {
        let { from: start, to: end } = part;
        // Runs inside or beside the words become one with them.
        treeOf(state).iterate({
          from: start,
          to: end,
          enter: (ref) => {
            if (ref.name !== node) return;
            start = Math.min(start, ref.from);
            end = Math.max(end, ref.to);
            changes.push(...unmark(ref.node, size));
          },
        });
        changes.push(
          { from: start, insert: mark },
          { from: end, insert: mark },
        );
      }
      return moved(changes);
    });
    const transaction = state.update(change, {
      userEvent: "input",
      scrollIntoView: true,
    });
    if (hasMarkedWord) justMarked.add(transaction.newDoc);
    if (left !== null) justLeft.set(transaction.newDoc, { kind, at: left });
    else justLeft.delete(transaction.newDoc);
    view.dispatch(transaction);
    return true;
  };

/* ---------- Whole lines: headings and lists ---------- */

export type LineKind = ListKind | 0 | 1 | 2 | 3;

const isKind = (prefix: Prefix, kind: LineKind) =>
  typeof kind === "string"
    ? prefix.list === kind
    : !prefix.list && prefix.level === kind;

/** The lines a selection touches; a line it only reaches the start of is not meant. */
const chosenLines = (state: EditorState) => {
  const { from, to } = state.selection.main;
  const lines = linesIn(state, from, to);
  const last = lines.at(-1);
  if (lines.length > 1 && last?.from === to) lines.pop();
  const written = lines.filter(({ text }) => text.trim());
  return written.length ? written : lines.slice(0, 1);
};

/** Makes the lines headings, a list or plain text (0); once more makes them plain. */
export const setLines =
  (kind: LineKind): Command =>
  (view) => {
    const { state } = view;
    const lines = chosenLines(state).filter(({ text, to }) => {
      const words = text.slice(prefixOf(text).length);
      return (
        !CALLOUT.test(words) &&
        !ancestor(treeOf(state).resolveInner(to, -1), "Table")
      );
    });
    const first = lines[0];
    const last = lines.at(-1);
    if (!first || !last) return true;
    const prefixes = lines.map(({ text }) => prefixOf(text));
    const next = prefixes.every((prefix) => isKind(prefix, kind)) ? 0 : kind;
    const changes: ChangeSpec[] = [];

    const above = textOfLine(state, first.number - 1);
    const abovePrefix = prefixOf(above);
    const firstPrefix = prefixes[0];
    const isSameQuote =
      abovePrefix.quote.trim() === (firstPrefix?.quote.trim() ?? "");
    // A plain line right under a list would still belong to its last item, and "-" under a text makes that a heading.
    if (
      (next === 0 && firstPrefix?.list && abovePrefix.list && isSameQuote) ||
      (typeof next === "string" &&
        first.text.length === firstPrefix?.length &&
        above.length > abovePrefix.length &&
        !abovePrefix.list)
    )
      changes.push({
        from: first.from,
        insert: `${firstPrefix?.quote.trimEnd() ?? ""}\n`,
      });

    /** The last number given at each indent. */
    const numbers = new Map<string, number>();
    if (abovePrefix.list === "ordered")
      numbers.set(abovePrefix.indent, abovePrefix.number);
    lines.forEach((line, index) => {
      const { quote, indent, length } = prefixes[index] ?? prefixOf("");
      const number = (numbers.get(indent) ?? 0) + 1;
      numbers.set(indent, number);
      const mark =
        next === "ordered"
          ? `${number}. `
          : next === "bullet"
            ? "- "
            : next === "task"
              ? "- [ ] "
              : next
                ? `${"#".repeat(next)} `
                : "";
      changes.push({
        from: line.from + quote.length,
        to: line.from + length,
        insert: (typeof next === "string" ? indent : "") + mark,
      });
    });
    if (next === 0 && prefixOf(textOfLine(state, last.number + 1)).list)
      changes.push({
        from: last.to,
        insert: `\n${prefixes.at(-1)?.quote.trimEnd() ?? ""}`,
      });

    const set = state.changes(changes);
    const { anchor, head, empty } = state.selection.main;
    view.dispatch({
      changes: set,
      selection: empty
        ? // A line break put in after the line must not take the caret along.
          {
            anchor: set.mapPos(
              head,
              head === last.to &&
                head > last.from + (prefixes.at(-1)?.length ?? 0)
                ? -1
                : 1,
            ),
          }
        : {
            anchor: set.mapPos(anchor, anchor < head ? 1 : -1),
            head: set.mapPos(head, anchor < head ? -1 : 1),
          },
      userEvent: "input",
      scrollIntoView: true,
    });
    return true;
  };

/* ---------- Quotes and callouts ---------- */

/** "quote" is a quote without a kind. */
export type BoxKind = string;

function boxAt(state: EditorState) {
  const line = state.doc.lineAt(state.selection.main.head);
  const { quote } = prefixOf(line.text);
  const depth = quote.split(">").length - 1;
  if (!depth) return null;
  const box = ancestor(
    treeOf(state).resolveInner(line.from + quote.trimEnd().length, -1),
    "Blockquote",
  );
  if (!box) return null;
  const first = state.doc.lineAt(box.from);
  const at = first.from + prefixOf(first.text).quote.length;
  const callout = CALLOUT.exec(state.doc.sliceString(at, first.to));
  return {
    from: box.from,
    to: box.to,
    depth,
    /** Where "[!kind]" stands, or would. */
    at,
    mark: callout?.[0] ?? "",
    hasTitle: at + (callout?.[0].length ?? 0) < first.to,
    kind: callout?.[1]?.toLowerCase() ?? "quote",
  };
}

/** Where the `depth`th ">" of a line stands, with the space after it. */
const quoteMark = (line: Line, depth: number) => {
  const { quote } = prefixOf(line.text);
  let at = -1;
  for (let count = 0; count < depth; count++) {
    at = quote.indexOf(">", at + 1);
    if (at < 0) return null;
  }
  return {
    from: line.from + at,
    to: line.from + at + (quote[at + 1] === " " ? 2 : 1),
  };
};

/** Puts the lines in a box of this kind, changes the kind of the box at the caret, or takes that box off. */
export const toggleBox =
  (kind: BoxKind): Command =>
  (view) => {
    const { state } = view;
    const { doc } = state;
    const box = boxAt(state);
    const changes: ChangeSpec[] = [];
    if (box) {
      const first = doc.lineAt(box.from);
      const isOff = kind === box.kind;
      const dropsTitle =
        box.mark &&
        !box.hasTitle &&
        (isOff || kind === "quote") &&
        box.to > first.to;
      if (dropsTitle) changes.push({ from: first.from, to: first.to + 1 });
      else if (isOff || kind === "quote")
        changes.push({ from: box.at, to: box.at + box.mark.length });
      else if (box.mark)
        changes.push({
          from: box.at,
          to: box.at + box.mark.length,
          insert: `[!${kind}]${box.hasTitle ? " " : ""}`,
        });
      else
        changes.push({
          from: box.at,
          insert: `[!${kind}]\n${first.text.slice(0, box.at - first.from)}`,
        });
      if (isOff)
        for (const line of linesIn(state, box.from, box.to)) {
          const mark = quoteMark(line, box.depth);
          if (mark && !(dropsTitle && line.number === first.number))
            changes.push(mark);
        }
    } else {
      const chosen = chosenLines(state);
      const first = chosen[0];
      const last = chosen.at(-1);
      if (!first || !last) return true;
      const lines = linesIn(state, first.from, last.to);
      const indent = Math.min(
        ...chosen.map(({ text }) => text.length - text.trimStart().length),
      );
      const pad = first.text.slice(0, indent);
      if (textOfLine(state, first.number - 1).trim())
        changes.push({ from: first.from, insert: "\n" });
      lines.forEach((line, index) => {
        const title = index || kind === "quote" ? "" : `> [!${kind}]\n${pad}`;
        changes.push({
          from: Math.min(line.to, line.from + indent),
          insert: `${title}> `,
        });
      });
      // The line under a quote would be taken into it.
      if (textOfLine(state, last.number + 1).trim())
        changes.push({ from: last.to, insert: "\n" });
    }
    const set = state.changes(changes);
    const { anchor, head, empty } = state.selection.main;
    const line = doc.lineAt(head);
    view.dispatch({
      changes: set,
      selection: empty
        ? { anchor: set.mapPos(head, head === line.to && line.text ? -1 : 1) }
        : {
            anchor: set.mapPos(anchor, anchor < head ? 1 : -1),
            head: set.mapPos(head, anchor < head ? -1 : 1),
          },
      userEvent: "input",
      scrollIntoView: true,
    });
    return true;
  };

/* ---------- Things that stand on their own lines ---------- */

export const insertRule: Command = (view) => {
  const { from, to, before, after } = placeForBlock(view.state);
  const insert = `${before}---${after}`;
  view.dispatch({
    changes: { from, to, insert },
    // On to the line under it.
    selection: { anchor: from + insert.length + (after ? 0 : 1) },
    userEvent: "input",
    scrollIntoView: true,
  });
  return true;
};

const fencedAt = (state: EditorState) =>
  ancestor(
    treeOf(state).resolveInner(
      state.doc.lineAt(state.selection.main.head).to,
      -1,
    ),
    "FencedCode",
  );

export const toggleCodeBlock: Command = (view) => {
  const { state } = view;
  const { doc } = state;
  const fenced = fencedAt(state);
  const changes: ChangeSpec[] = [];
  if (fenced) {
    const first = doc.lineAt(fenced.from);
    const last = doc.lineAt(fenced.to);
    changes.push({ from: first.from, to: Math.min(doc.length, first.to + 1) });
    if (last.number > first.number && /^\s*(```|~~~)/.test(last.text))
      changes.push({
        from: last.number > first.number + 1 ? last.from - 1 : last.from,
        to: last.to,
      });
  } else {
    const lines = chosenLines(state);
    const first = lines[0];
    const last = lines.at(-1);
    if (!first || !last) return true;
    changes.push(
      { from: first.from, insert: "```\n" },
      {
        from: last.to,
        insert: `\n\`\`\`${last.number === doc.lines ? "\n" : ""}`,
      },
    );
  }
  const set = state.changes(changes);
  const { anchor, head, empty } = state.selection.main;
  const isAtStart = head === doc.lineAt(head).from;
  const caret = set.mapPos(head, isAtStart ? 1 : -1);
  view.dispatch({
    changes: set,
    selection: empty
      ? // On an empty line both fences come in at the caret; it goes between them.
        { anchor: !fenced && !doc.lineAt(head).text ? head + 4 : caret }
      : {
          anchor: set.mapPos(anchor, anchor < head ? 1 : -1),
          head: set.mapPos(head, anchor < head ? -1 : 1),
        },
    userEvent: "input",
    scrollIntoView: true,
  });
  return true;
};

/* ---------- Links ---------- */

const ADDRESS = "https://";

const linkAt = (state: EditorState) => {
  const { head } = state.selection.main;
  for (const side of [1, -1] as const) {
    const link = ancestor(treeOf(state).resolveInner(head, side), "Link");
    if (link?.getChild("URL")) return link;
  }
  return null;
};

/** Makes the chosen words a link and picks its address, ready to be pasted over. In a link: picks its address. */
export const insertLink: Command = (view) => {
  const { state } = view;
  const url = linkAt(state)?.getChild("URL");
  if (url) {
    view.dispatch({
      selection: { anchor: url.from, head: url.to },
      scrollIntoView: true,
    });
    return true;
  }
  const { main } = state.selection;
  const word = main.empty ? state.wordAt(main.head) : null;
  const at = word ??
    wordsIn(state, main.from, main.to)[0] ?? { from: main.head, to: main.head };
  const chosen = state.doc.sliceString(at.from, at.to);
  const isAddress = /^(https?:\/\/|www\.)\S+$/i.test(chosen);
  const label = isAddress || !chosen ? "tekst" : chosen;
  const address = isAddress ? chosen : ADDRESS;
  // First what is missing: the words, or the address.
  const pickLabel = label !== chosen;
  const start = at.from + 1 + (pickLabel ? 0 : label.length + 2);
  view.dispatch({
    changes: { from: at.from, to: at.to, insert: `[${label}](${address})` },
    selection: {
      anchor: start,
      head: start + (pickLabel ? label.length : address.length),
    },
    userEvent: "input",
    scrollIntoView: true,
  });
  return true;
};

/**
 * Enter and Tab while a link is written: from its words to its address, and from the address out of the link. Enter then also
 * starts the new line it stands for.
 */
export const leaveLink =
  (key: "Enter" | "Tab"): Command =>
  (view) => {
    const { from, to } = view.state.selection.main;
    const link = linkAt(view.state);
    const url = link?.getChild("URL");
    const label = link?.getChildren("LinkMark")[1];
    if (!link || !url || !label || from <= link.from || to >= link.to)
      return false;
    const isInAddress = from >= url.from;
    // Enter in the middle of the words breaks them, as anywhere.
    if (!isInAddress && key === "Enter" && from !== label.from) return false;
    view.dispatch({
      selection: isInAddress
        ? { anchor: link.to }
        : { anchor: url.from, head: url.to },
      scrollIntoView: true,
    });
    return !isInAddress || key === "Tab";
  };

/* ---------- What is on at the caret ---------- */

export type Format = Record<Inline, boolean> & {
  level: number;
  list: ListKind | null;
  box: BoxKind | null;
  link: boolean;
  codeBlock: boolean;
  table: { align: Align } | null;
  canUndo: boolean;
  canRedo: boolean;
};

export function formatOf(state: EditorState): Format {
  const { from, to, head, empty } = state.selection.main;
  const words = empty ? [] : wordsIn(state, from, to);
  const isOn = (kind: Inline) =>
    empty
      ? !isJustLeft(state.doc, kind, head) &&
        (Boolean(runAround(state, kind, head, head)) ||
          isInEmptyMarks(state, kind, head) ||
          spaceBeforeMarks(state, kind, head) > 0)
      : words.length > 0 &&
        words.every((part) => runAround(state, kind, part.from, part.to));
  const lines = chosenLines(state).map(({ text }) => prefixOf(text));
  const first = lines[0];
  const table = tableAt(state);
  return {
    bold: isOn("bold"),
    italic: isOn("italic"),
    strike: isOn("strike"),
    code: isOn("code"),
    level: lines.every(({ level }) => level === first?.level)
      ? (first?.level ?? 0)
      : 0,
    list: lines.every(({ list }) => list === first?.list)
      ? (first?.list ?? null)
      : null,
    box: boxAt(state)?.kind ?? null,
    link: Boolean(linkAt(state)),
    codeBlock: Boolean(fencedAt(state)),
    table: table ? { align: table.aligns[table.col] ?? null } : null,
    canUndo: undoDepth(state) > 0,
    canRedo: redoDepth(state) > 0,
  };
}
