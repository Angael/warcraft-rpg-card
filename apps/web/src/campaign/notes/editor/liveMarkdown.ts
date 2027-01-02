/**
 * Why: Markdown that looks finished while it is written, as in Obsidian: headings, emphasis, lists, callouts and tables are
 * drawn in place, and their marks (#, **, >) show only on the line with the caret. The document itself stays plain Markdown.
 * It draws what NoteText renders, so the GM sees what the players get.
 * Use in: NoteBody. Keep out: React, saving, and how the finished text is rendered (NoteText).
 */
import { ensureSyntaxTree, syntaxTree } from "@codemirror/language";
import {
  type EditorState,
  type Extension,
  type Range,
  StateEffect,
  StateField,
} from "@codemirror/state";
import { Decoration, type DecorationSet, EditorView } from "@codemirror/view";
import type { SyntaxNode } from "@lezer/common";
import { calloutOf } from "../markdown/callouts";
import { linkTo } from "../markdown/links";
import s from "./liveMarkdown.module.css";
import {
  MarkerWidget,
  RuleWidget,
  TableWidget,
  TaskWidget,
  TitleWidget,
} from "./widgets";

/** How long one keystroke may wait for the rest of a long text to be read. */
const PARSE_MS = 50;

const HIDE = Decoration.replace({});
const INLINE: Partial<Record<string, Decoration>> = {
  StrongEmphasis: Decoration.mark({ class: s.strong }),
  Emphasis: Decoration.mark({ class: s.em }),
  Strikethrough: Decoration.mark({ class: s.del }),
  InlineCode: Decoration.mark({ class: s.code }),
};
const DIM = Decoration.mark({ class: s.mark });
const line = (name: string | undefined, attributes?: Record<string, string>) =>
  Decoration.line({ class: name, attributes });

const CALLOUT = /^>\s*\[!(\w+)\][+-]?[ \t]*/;

const depthOf = (node: SyntaxNode) => {
  let depth = 0;
  for (let at: SyntaxNode | null = node; at; at = at.parent)
    if (at.name === "ListItem") depth++;
  return depth;
};

export function decorate(state: EditorState, hasFocus: boolean): DecorationSet {
  const { doc } = state;
  const found: Range<Decoration>[] = [];
  /** Where the last replaced callout mark ends: what it holds is not replaced again. */
  let doneTo = 0;
  const isTouched = (from: number, to: number) =>
    hasFocus &&
    state.selection.ranges.some((r) => r.from <= to && r.to >= from);
  const isOpen = (from: number, to = from) =>
    isTouched(doc.lineAt(from).from, doc.lineAt(to).to);
  const replace = (from: number, to: number, by = HIDE) => {
    if (from >= doneTo && to > from) found.push(by.range(from, to));
  };
  const eachLine = (from: number, to: number, by: Decoration) => {
    for (let at = doc.lineAt(from); ; at = doc.line(at.number + 1)) {
      found.push(by.range(at.from));
      if (at.to >= to || at.number === doc.lines) return;
    }
  };
  /** A mark of its line: unseen, or faint while the caret is there. `space`: with the space after it. */
  const mark = (from: number, to: number, space = false) => {
    if (from >= to) return;
    if (isOpen(from, to)) found.push(DIM.range(from, to));
    else
      replace(from, space && doc.sliceString(to, to + 1) === " " ? to + 1 : to);
  };

  const tree =
    ensureSyntaxTree(state, doc.length, PARSE_MS) ?? syntaxTree(state);
  tree.iterate({
    enter: (ref) => {
      const { name, from, to } = ref;
      const inline = INLINE[name];
      if (inline) {
        found.push(inline.range(from, to));
        return;
      }
      const heading = /^(ATX|Setext)Heading(\d)$/.exec(name);
      if (heading) {
        found.push(
          line(s.heading, { "data-level": heading[2] ?? "1" }).range(
            doc.lineAt(from).from,
          ),
        );
        return;
      }
      switch (name) {
        case "HeaderMark":
          mark(from, to, true);
          return;
        case "EmphasisMark":
        case "StrikethroughMark":
          mark(from, to);
          return;
        case "QuoteMark":
          mark(from, to, true);
          return;
        case "CodeMark":
          if (ref.node.parent?.name === "InlineCode") mark(from, to);
          else found.push(DIM.range(from, to));
          return;
        case "CodeInfo":
          found.push(DIM.range(from, to));
          return;
        case "Escape":
          mark(from, from + 1);
          return;
        case "FencedCode":
        case "CodeBlock":
          eachLine(from, to, line(s.block));
          return;
        // Players never get these (NoteText leaves them out).
        case "HTMLBlock":
        case "HTMLTag":
        case "Comment":
        case "CommentBlock":
        case "Image":
          found.push(DIM.range(from, to));
          return false;
        case "Link": {
          const url = ref.node.getChild("URL");
          const label = ref.node.getChildren("LinkMark");
          const end = label[1];
          // Without an address it is only text in brackets.
          if (!url || !end) return;
          const href = linkTo(doc.sliceString(url.from, url.to));
          const open = isOpen(from, to);
          mark(from, from + 1);
          if (href && end.from > from + 1)
            found.push(
              Decoration.mark({
                class: s.link,
                attributes: {
                  "data-href": href,
                  ...(open ? { "data-open": "" } : {}),
                },
              }).range(from + 1, end.from),
            );
          mark(end.from, to);
          return;
        }
        case "URL": {
          if (ref.node.parent?.name === "Link") return;
          const href = linkTo(doc.sliceString(from, to));
          if (href)
            found.push(
              Decoration.mark({
                class: s.link,
                attributes: {
                  "data-href": href,
                  ...(isOpen(from) ? { "data-open": "" } : {}),
                },
              }).range(from, to),
            );
          return;
        }
        case "HorizontalRule":
          if (isOpen(from)) found.push(DIM.range(from, to));
          else
            replace(from, to, Decoration.replace({ widget: new RuleWidget() }));
          return;
        case "Blockquote": {
          const first = doc.lineAt(from);
          // It may stand inside a list, after the indent.
          const match = CALLOUT.exec(doc.sliceString(from, first.to));
          if (!match) {
            eachLine(from, to, line(s.quote));
            return;
          }
          const { tone, title } = calloutOf(match[1] ?? "");
          eachLine(from, to, line(s.callout, { "data-callout": tone }));
          found.push(line(s.calloutTitle).range(first.from));
          found.push(line(s.calloutEnd).range(doc.lineAt(to).from));
          if (isOpen(from)) return;
          const titleAt = from + match[0].length;
          replace(
            from,
            titleAt,
            titleAt < first.to
              ? HIDE
              : Decoration.replace({ widget: new TitleWidget(title) }),
          );
          doneTo = titleAt;
          return;
        }
        case "ListMark": {
          const at = doc.lineAt(from);
          let start = from;
          while (
            start > at.from &&
            /\s/.test(doc.sliceString(start - 1, start)) &&
            // The space of a quote's ">" is the quote's.
            doc.sliceString(start - 2, start - 1) !== ">"
          )
            start--;
          found.push(
            line(s.item, {
              style: `--depth: ${depthOf(ref.node)}`,
            }).range(at.from),
          );
          const box = ref.node.nextSibling?.getChild("TaskMarker");
          const end = box?.to ?? to;
          // The bullet stays while its words are written; only a caret in the mark itself opens it.
          if (isTouched(start, end)) {
            found.push(DIM.range(from, end));
            return;
          }
          const isChecked = box && /x/i.test(doc.sliceString(box.from, box.to));
          const text = doc.sliceString(from, to);
          replace(
            start,
            Math.min(end + 1, at.to),
            Decoration.replace({
              widget: box
                ? new TaskWidget(Boolean(isChecked))
                : new MarkerWidget(/\d/.test(text) ? text : "•"),
            }),
          );
          return;
        }
        case "Table":
          // In a list or a quote it is not made of whole lines; there it stays as written.
          if (isOpen(from, to) || from !== doc.lineAt(from).from) {
            eachLine(from, to, line(s.raw));
            return;
          }
          replace(
            from,
            doc.lineAt(to).to,
            Decoration.replace({
              widget: new TableWidget(doc.sliceString(from, to)),
              block: true,
            }),
          );
          return false;
      }
    },
  });
  return Decoration.set(found, true);
}

const setFocus = StateEffect.define<boolean>();
/** A menu of the format bar is open: it has the focus, but the line being written must not fold under it. */
export const setHeld = StateEffect.define<boolean>();

const live = StateField.define<{
  hasFocus: boolean;
  isHeld: boolean;
  drawn: DecorationSet;
}>({
  create: (state) => ({
    hasFocus: false,
    isHeld: false,
    drawn: decorate(state, false),
  }),
  update: (value, tr) => {
    let { hasFocus, isHeld } = value;
    for (const effect of tr.effects) {
      if (effect.is(setFocus)) hasFocus = effect.value;
      if (effect.is(setHeld)) isHeld = effect.value;
    }
    const isOpen = hasFocus || isHeld;
    return tr.docChanged ||
      tr.selection ||
      isOpen !== (value.hasFocus || value.isHeld) ||
      syntaxTree(tr.startState) !== syntaxTree(tr.state)
      ? { hasFocus, isHeld, drawn: decorate(tr.state, isOpen) }
      : hasFocus !== value.hasFocus || isHeld !== value.isHeld
        ? { ...value, hasFocus, isHeld }
        : value;
  },
  provide: (field) =>
    EditorView.decorations.from(field, (value) => value.drawn),
});

export const liveMarkdown: Extension = [
  live,
  EditorView.focusChangeEffect.of((_, hasFocus) => setFocus.of(hasFocus)),
  EditorView.domEventHandlers({
    // A link on the line being written is text; anywhere else, or with Ctrl, it is a link.
    mousedown: (event) => {
      const link =
        event.target instanceof Element
          ? event.target.closest<HTMLElement>("[data-href]")
          : null;
      if (!link || event.button !== 0) return false;
      if (link.dataset.open !== undefined && !event.ctrlKey && !event.metaKey)
        return false;
      event.preventDefault();
      window.open(link.dataset.href, "_blank", "noopener,noreferrer");
      return true;
    },
  }),
];
