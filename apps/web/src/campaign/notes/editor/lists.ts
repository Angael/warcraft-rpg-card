/**
 * Why: lists the way people expect them: Tab puts an item under the one above, each level counts for itself, and Enter in an
 * empty item leaves the list for good. Markdown needs exact indents and empty lines for that.
 * Use in: NoteBody's keys. Keep out: making lines into lists (format).
 */
import type { Line } from "@codemirror/state";
import type { Command } from "@codemirror/view";
import { prefixOf } from "./format";
import { textOfLine } from "./place";

type Item = {
  line: Line;
  quote: string;
  indent: number;
  /** Mark and words, without the indent. */
  rest: string;
  isItem: boolean;
  number: number | null;
  isMoved: boolean;
};

/** Where the words of an item start, and so its nested items. */
const inner = ({ indent, rest, number }: Item) =>
  indent + (number === null ? 2 : (/^\S+\s/.exec(rest)?.[0].length ?? 3));

/** Tab and Shift+Tab: the chosen items one level in or out, and the numbers of the whole list put right. */
export const moveItems =
  (step: 1 | -1): Command =>
  (view) => {
    const { state } = view;
    const { doc } = state;
    const { from, to, anchor, head } = state.selection.main;
    const read = (line: Line): Item => {
      const { quote, indent, list } = prefixOf(line.text);
      const isOrdered =
        list !== null && /^\d/.test(line.text.slice(quote.length).trimStart());
      const rest = line.text.slice(quote.length + indent.length);
      return {
        line,
        quote,
        indent: indent.replace(/\t/g, "    ").length,
        rest,
        isItem: list !== null,
        number: isOrdered ? Number.parseInt(rest, 10) : null,
        isMoved: false,
      };
    };
    const first = doc.lineAt(from);
    const last = doc.lineAt(to);
    const start = read(first);
    if (!start.isItem) return false;
    const isOfList = (item: Item) =>
      item.quote.trim() === start.quote.trim() &&
      (item.isItem || item.indent > 0 || !item.rest);
    const items = [start];
    for (let at = first.number - 1; at >= 1; at--) {
      const item = read(doc.line(at));
      if (!isOfList(item)) break;
      items.unshift(item);
    }
    const index = items.length - 1;
    for (let at = first.number + 1; at <= doc.lines; at++) {
      const item = read(doc.line(at));
      if (!isOfList(item)) break;
      items.push(item);
    }

    const above = items
      .slice(0, index)
      .reverse()
      .filter((item) => item.isItem);
    const target =
      step === 1
        ? above.find((item) => item.indent <= start.indent)
        : above.find((item) => item.indent < start.indent);
    const indent =
      step === 1
        ? target && inner(target)
        : start.indent
          ? (target?.indent ?? 0)
          : undefined;
    // Nowhere to go, but Tab must not leave the list either.
    if (indent === undefined || indent === start.indent) return true;
    const wasAt = start.indent;
    const by = indent - wasAt;
    for (const [at, item] of items.entries()) {
      // What lies in a moved item goes with it.
      const isChosen = at >= index && item.line.number <= last.number;
      const isUnder =
        at > index &&
        item.line.number > last.number &&
        item.indent > wasAt &&
        items.slice(index, at).every((other) => !other.isItem || other.isMoved);
      if (!item.rest || (!isChosen && !isUnder)) continue;
      item.indent = Math.max(0, item.indent + by);
      item.isMoved = true;
    }

    /** Last numbers of the open levels. */
    let levels: { indent: number; number: number | null }[] = [];
    const changes = items.flatMap((item) => {
      if (item.isItem) {
        levels = levels.filter((level) => level.indent <= item.indent);
        const level = levels.find((l) => l.indent === item.indent);
        const was = item.number;
        if (was !== null) {
          item.number =
            level && level.number !== null
              ? level.number + 1
              : item.isMoved
                ? 1
                : was;
          item.rest = item.rest.replace(/^\d+/, String(item.number));
        }
        if (level) level.number = item.number;
        else levels.push({ indent: item.indent, number: item.number });
      }
      const text = item.rest
        ? item.quote + " ".repeat(item.indent) + item.rest
        : item.line.text;
      if (text === item.line.text) return [];
      // Only what stands before the words, so the selection stays on them.
      const same = item.rest.replace(/^\d+/, "").length;
      return {
        from: item.line.from,
        to: item.line.to - same,
        insert: text.slice(0, text.length - same),
      };
    });
    const set = state.changes(changes);
    view.dispatch({
      changes: set,
      selection: { anchor: set.mapPos(anchor, 1), head: set.mapPos(head, 1) },
      userEvent: "input",
      scrollIntoView: true,
    });
    return true;
  };

/**
 * Enter in an empty item or an empty quoted line: one level out, or out of the list or the box. An empty line is left behind,
 * because without it the next words would still belong to what has just been left.
 */
export const leaveBlock: Command = (view) => {
  const { state } = view;
  const { head, empty } = state.selection.main;
  const line = state.doc.lineAt(head);
  const { length, quote, indent, list } = prefixOf(line.text);
  if (
    !empty ||
    line.text.length !== length ||
    head !== line.to ||
    (!quote && !list)
  )
    return false;
  if (indent) return list !== null && moveItems(-1)(view);
  const outer = list ? quote : quote.replace(/>\s*$/, "");
  const above = textOfLine(state, line.number - 1);
  const isApart = above.trim() === outer.trim();
  const insert = `${isApart ? "" : `${outer.trimEnd()}\n`}${outer}`;
  view.dispatch({
    changes: { from: line.from, to: line.to, insert },
    selection: { anchor: line.from + insert.length },
    userEvent: "input",
    scrollIntoView: true,
  });
  return true;
};
