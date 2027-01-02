/**
 * Why: tables are the hardest Markdown to write by hand. This reads the table at the caret, changes its rows, columns and
 * alignment, writes it back in even columns, and moves between cells with Tab and Enter.
 * Use in: actions and FormatBar. Keep out: drawing the finished table (liveMarkdown, NoteText).
 */
import type { EditorState } from "@codemirror/state";
import type { Command, EditorView } from "@codemirror/view";
import { ancestor, placeForBlock, treeOf } from "./place";

export type Align = "left" | "center" | "right" | null;

type Table = {
  from: number;
  to: number;
  /** The first row is the header; the rule under it is not a row. */
  rows: string[][];
  aligns: Align[];
  row: number;
  col: number;
};

/** Wider than this, even columns would only make the raw lines wrap. */
const MAX_EVEN_WIDTH = 72;
const PIPE = /(?<!\\)\|/;

const cellsOf = (line: string) =>
  line
    .trim()
    .replace(/^\|/, "")
    .replace(/(?<!\\)\|$/, "")
    .split(PIPE)
    .map((cell) => cell.trim());

const alignOf = (rule: string): Align => {
  const left = rule.startsWith(":");
  const right = rule.endsWith(":");
  return left && right ? "center" : right ? "right" : left ? "left" : null;
};

/** The table at the caret; null in a list or a quote, where it is not made of whole lines. */
export function tableAt(state: EditorState): Table | null {
  const { doc } = state;
  const { head } = state.selection.main;
  const line = doc.lineAt(head);
  if (!line.text.includes("|")) return null;
  const node = ancestor(treeOf(state).resolveInner(line.to, -1), "Table");
  if (!node) return null;
  const first = doc.lineAt(node.from);
  if (first.from !== node.from) return null;
  const last = doc.lineAt(node.to);
  const lines: string[] = [];
  for (let at = first.number; at <= last.number; at++)
    lines.push(doc.line(at).text);
  const aligns = cellsOf(lines[1] ?? "").map(alignOf);
  const rows = lines
    .filter((_, index) => index !== 1)
    .map(cellsOf)
    .map((cells) => aligns.map((_, col) => cells[col] ?? ""));
  const before = line.text.slice(0, head - line.from);
  const col =
    before.split(PIPE).length - (line.text.trimStart().startsWith("|") ? 2 : 1);
  return {
    from: first.from,
    to: last.to,
    rows,
    aligns,
    row: Math.max(0, line.number - first.number - 1),
    col: Math.min(aligns.length - 1, Math.max(0, col)),
  };
}

/** The Markdown of a table, and where the words of one of its cells stand in it. */
export function writeTable(
  { rows, aligns }: Pick<Table, "rows" | "aligns">,
  row = 0,
  col = 0,
) {
  const widths = aligns.map((_, at) =>
    Math.max(3, ...rows.map((cells) => cells[at]?.length ?? 0)),
  );
  const isEven = widths.reduce((sum, w) => sum + w + 3, 1) <= MAX_EVEN_WIDTH;
  const lines = rows.map(
    (cells) =>
      `| ${cells.map((cell, at) => (isEven ? cell.padEnd(widths[at] ?? 0) : cell)).join(" | ")} |`,
  );
  const rule = aligns.map((align, at) => {
    const dashes = "-".repeat((isEven ? (widths[at] ?? 3) : 3) - 2);
    const start = align === "left" || align === "center" ? ":" : "-";
    return `${start}${dashes}${align === "right" || align === "center" ? ":" : "-"}`;
  });
  lines.splice(1, 0, `| ${rule.join(" | ")} |`);
  const lineAt = row ? row + 1 : 0;
  let from = lines.slice(0, lineAt).join("\n").length + (lineAt ? 1 : 0) + 2;
  for (let at = 0; at < col; at++)
    from += (isEven ? (widths[at] ?? 0) : (rows[row]?.[at]?.length ?? 0)) + 3;
  return {
    text: lines.join("\n"),
    from,
    to: from + (rows[row]?.[col]?.length ?? 0),
  };
}

const put = (
  view: EditorView,
  table: Pick<Table, "rows" | "aligns" | "from" | "to">,
  row: number,
  col: number,
) => {
  const { text, from, to } = writeTable(table, row, col);
  const was = view.state.doc.sliceString(table.from, table.to);
  view.dispatch({
    // Going to another cell of a tidy table is not a change to save or undo.
    changes:
      was === text
        ? undefined
        : { from: table.from, to: table.to, insert: text },
    selection: { anchor: table.from + from, head: table.from + to },
    userEvent: was === text ? "select" : "input",
    scrollIntoView: true,
  });
  return true;
};

/** A new table with the lines chosen in the text as its first rows (cells split by tabs or semicolons). */
export const insertTable =
  (columns: number, bodyRows: number): Command =>
  (view) => {
    const { state } = view;
    const { doc } = state;
    const { from, to, empty } = state.selection.main;
    const first = doc.lineAt(from);
    const last = doc.lineAt(
      to > first.to && doc.lineAt(to).from === to ? to - 1 : to,
    );
    const given = empty
      ? []
      : doc
          .sliceString(first.from, last.to)
          .split("\n")
          .filter((line) => line.trim())
          .map((line) =>
            line
              .replace(/^\s*([-*+]|\d+[.)])\s+(\[[ xX]\]\s+)?/, "")
              .split(/\t|;/)
              .map((cell) => cell.trim().replace(PIPE, "\\|")),
          );
    const width = Math.max(columns, ...given.map((cells) => cells.length));
    const height = Math.max(bodyRows + 1, given.length);
    const rows = Array.from({ length: height }, (_, row) =>
      Array.from(
        { length: width },
        (_, col) =>
          given[row]?.[col] ??
          (row === 0 && !given.length ? `Kolumna ${col + 1}` : ""),
      ),
    );
    const aligns = Array.from({ length: width }, (): Align => null);
    const place = given.length
      ? {
          from: first.from,
          to: last.to,
          before:
            first.number > 1 && doc.line(first.number - 1).text.trim()
              ? "\n"
              : "",
          after:
            last.number === doc.lines || doc.line(last.number + 1).text.trim()
              ? "\n"
              : "",
        }
      : placeForBlock(state);
    const cell = writeTable({ rows, aligns });
    const start = place.from + place.before.length;
    view.dispatch({
      changes: {
        from: place.from,
        to: place.to,
        insert:
          place.before +
          cell.text +
          place.after +
          // Right under a table a line is still its row.
          (place.to === doc.length ? "\n" : ""),
      },
      selection: { anchor: start + cell.from, head: start + cell.to },
      userEvent: "input",
      scrollIntoView: true,
    });
    return true;
  };

const withTable =
  (change: (table: Table, view: EditorView) => boolean): Command =>
  (view) => {
    const table = tableAt(view.state);
    return table ? change(table, view) : false;
  };

const inserted = <T>(list: readonly T[], at: number, item: T) => [
  ...list.slice(0, at),
  item,
  ...list.slice(at),
];
const without = <T>(list: readonly T[], at: number) =>
  list.filter((_, index) => index !== at);
const emptyRow = ({ aligns }: Table) => aligns.map(() => "");

/** The header stays first: above it there is no row. */
export const addRow = (side: 0 | 1) =>
  withTable((table, view) => {
    const at = Math.max(1, table.row + side);
    const rows = inserted(table.rows, at, emptyRow(table));
    return put(view, { ...table, rows }, at, table.col);
  });

export const addColumn = (side: 0 | 1) =>
  withTable((table, view) => {
    const at = table.col + side;
    return put(
      view,
      {
        ...table,
        rows: table.rows.map((cells) => inserted(cells, at, "")),
        aligns: inserted(table.aligns, at, null),
      },
      table.row,
      at,
    );
  });

const removeWhole = (view: EditorView, { from, to }: Table) => {
  view.dispatch({
    changes: { from, to },
    selection: { anchor: from },
    userEvent: "delete",
  });
  return true;
};
export const removeTable = withTable((table, view) => removeWhole(view, table));

/** Without its header row the next one becomes the header. */
export const removeRow = withTable((table, view) =>
  table.rows.length === 1
    ? removeWhole(view, table)
    : put(
        view,
        { ...table, rows: without(table.rows, table.row) },
        Math.min(table.row, table.rows.length - 2),
        table.col,
      ),
);

export const removeColumn = withTable((table, view) =>
  table.aligns.length === 1
    ? removeWhole(view, table)
    : put(
        view,
        {
          ...table,
          rows: table.rows.map((cells) => without(cells, table.col)),
          aligns: without(table.aligns, table.col),
        },
        table.row,
        Math.min(table.col, table.aligns.length - 2),
      ),
);

export const alignColumn = (align: Align) =>
  withTable((table, view) =>
    put(
      view,
      {
        ...table,
        aligns: table.aligns.map((was, col) =>
          col === table.col ? align : was,
        ),
      },
      table.row,
      table.col,
    ),
  );

/** Tab and Shift+Tab: the next or the previous cell; Tab in the last one adds a row. */
export const moveCell = (step: 1 | -1) =>
  withTable((table, view) => {
    const width = table.aligns.length;
    const at = table.row * width + table.col + step;
    if (at < 0) return true;
    const row = Math.floor(at / width);
    const rows =
      row < table.rows.length ? table.rows : [...table.rows, emptyRow(table)];
    return put(view, { ...table, rows }, row, at % width);
  });

/** Enter: the cell below, in a new row under the last one. In an empty last row it leaves the table, as in a list. */
export const nextRow = withTable((table, view) => {
  const row = table.row + 1;
  const isLast = row === table.rows.length;
  if (!isLast || table.rows[table.row]?.some(Boolean) || table.row === 0)
    return put(
      view,
      {
        ...table,
        rows: isLast ? [...table.rows, emptyRow(table)] : table.rows,
      },
      row,
      table.col,
    );
  const { text } = writeTable({ ...table, rows: table.rows.slice(0, -1) });
  const { doc } = view.state;
  // Right under a table a line is still its row: one is left empty, and the next is for writing.
  const below = doc.sliceString(table.to, table.to + 2);
  const insert = `${text}${"\n".repeat(below === "\n\n" ? 0 : below === "\n" ? 1 : 2)}`;
  view.dispatch({
    changes: { from: table.from, to: table.to, insert },
    selection: { anchor: table.from + text.length + 2 },
    userEvent: "input",
    scrollIntoView: true,
  });
  return true;
});
