/**
 * Why: a note's text, written the way it will look: live Markdown (editor/liveMarkdown) in place, with no separate reading
 * and writing. Every change goes out at once; a change from elsewhere (another device) comes in without moving the caret.
 * Use in: NotePane (a note's content, a picture's or a file's caption), only on the GM's lazily loaded page: the editor is
 * big and players never need it. Keep out: saving (callers pass `onChange`) and the read-only text (NoteText).
 */
import { cx } from "@/ui";
import {
  defaultKeymap,
  history,
  historyKeymap,
  redo,
} from "@codemirror/commands";
import { markdown, markdownLanguage } from "@codemirror/lang-markdown";
import { Annotation, EditorState, Prec, Transaction } from "@codemirror/state";
import {
  EditorView,
  keymap,
  placeholder as placeholderText,
} from "@codemirror/view";
import { MAX_NOTE_TEXT } from "@wrpg/campaign";
import { useEffect, useRef, useState } from "react";
import { formatKeys } from "../editor/actions";
import { type Format, formatOf, leaveLink } from "../editor/format";
import { leaveBlock, moveItems } from "../editor/lists";
import { liveMarkdown } from "../editor/liveMarkdown";
import { moveCell, nextRow } from "../editor/table";
import { FormatBar } from "./FormatBar";
import s from "./NoteBody.module.css";

/** A change that came from outside: not to be sent back. */
const isIncoming = Annotation.define<true>();

const theme = EditorView.theme({
  "&.cm-focused": { outline: "none" },
  ".cm-scroller": { fontFamily: "inherit", lineHeight: "inherit" },
  ".cm-content": { padding: "0", caretColor: "var(--tone-accent)" },
  // Each kind of line (liveMarkdown.module.css) says its own; the editor's rule would win over a plain `padding` there.
  ".cm-line": {
    padding:
      "var(--line-top, 0) var(--line-end, 0) var(--line-bottom, 0) var(--line-start, 0)",
  },
  ".cm-placeholder": { color: "var(--text-faint)" },
});

const hasFiles = (data: DataTransfer | null) => Boolean(data?.files.length);

const extensionsOf = (label: string, placeholder: string) => [
  history(),
  markdown({ base: markdownLanguage, completeHTMLTags: false }),
  liveMarkdown,
  theme,
  EditorView.lineWrapping,
  placeholderText(placeholder),
  // The caret stays clear of what covers the page: NoteBody.module.css says how much.
  EditorView.scrollMargins.of(({ dom }) => {
    if (!dom.parentElement) return null;
    const { scrollMarginTop, scrollMarginBottom } = getComputedStyle(
      dom.parentElement,
    );
    return {
      top: Number.parseFloat(scrollMarginTop) || 0,
      bottom: Number.parseFloat(scrollMarginBottom) || 0,
    };
  }),
  EditorView.contentAttributes.of({
    "aria-label": label,
    "data-note-body": "",
    spellcheck: "true",
    autocapitalize: "sentences",
  }),
  // Before the Markdown's own Enter.
  Prec.highest(
    keymap.of([
      { key: "Tab", run: moveCell(1), shift: moveCell(-1) },
      { key: "Enter", run: nextRow, shift: nextRow },
      { key: "Tab", run: leaveLink("Tab") },
      { key: "Tab", run: moveItems(1), shift: moveItems(-1) },
      { key: "Enter", run: leaveLink("Enter") },
      { key: "Enter", run: leaveBlock },
      // The history has it on Linux and Mac only.
      { key: "Mod-Shift-z", run: redo, preventDefault: true },
      ...formatKeys,
    ]),
  ),
  keymap.of([...historyKeymap, ...defaultKeymap]),
  // The API refuses a longer text.
  EditorState.changeFilter.of(
    (tr) =>
      tr.annotation(isIncoming) === true ||
      tr.newDoc.length <= MAX_NOTE_TEXT ||
      tr.newDoc.length <= tr.startState.doc.length,
  ),
  // Files go to the page (useFileIntake), which takes them from the window. Office programs put a picture beside a text.
  EditorView.domEventHandlers({
    paste: ({ clipboardData }) =>
      hasFiles(clipboardData) && !clipboardData?.getData("text/plain").trim(),
    drop: ({ dataTransfer }) => hasFiles(dataTransfer),
  }),
];

export function NoteBody({
  text,
  label,
  placeholder,
  className,
  hasBar = false,
  onChange,
}: {
  text: string;
  /** Accessible name of the field. */
  label: string;
  placeholder: string;
  /** Of the text, without the bar. */
  className?: string;
  /** With the format bar over the text; the shortcuts work without it too. */
  hasBar?: boolean;
  onChange: (text: string) => void;
}) {
  const host = useRef<HTMLDivElement>(null);
  const editor = useRef<EditorView>(null);
  const [format, setFormat] = useState<Format | null>(null);
  const latest = useRef({ text, onChange });
  latest.current = { text, onChange };

  useEffect(() => {
    if (!host.current) return;
    const view = new EditorView({
      parent: host.current,
      doc: latest.current.text,
      extensions: [
        extensionsOf(label, placeholder),
        EditorView.updateListener.of((update) => {
          const { docChanged, state, transactions } = update;
          if (hasBar && (docChanged || update.selectionSet))
            setFormat((was) => {
              const now = formatOf(state);
              return JSON.stringify(was) === JSON.stringify(now) ? was : now;
            });
          if (
            docChanged &&
            !transactions.some((tr) => tr.annotation(isIncoming))
          )
            latest.current.onChange(state.doc.toString());
        }),
      ],
    });
    editor.current = view;
    if (hasBar) setFormat(formatOf(view.state));
    return () => {
      editor.current = null;
      view.destroy();
    };
  }, [label, placeholder, hasBar]);

  useEffect(() => {
    const view = editor.current;
    if (!view) return;
    const was = view.state.doc.toString();
    const now = text.replace(/\r\n?/g, "\n");
    if (was === now) return;
    // Only what differs, so the caret stays at its words.
    const shorter = Math.min(was.length, now.length);
    let start = 0;
    while (start < shorter && was[start] === now[start]) start++;
    let end = 0;
    while (
      end < shorter - start &&
      was[was.length - 1 - end] === now[now.length - 1 - end]
    )
      end++;
    view.dispatch({
      changes: {
        from: start,
        to: was.length - end,
        insert: now.slice(start, now.length - end),
      },
      annotations: [isIncoming.of(true), Transaction.addToHistory.of(false)],
    });
  }, [text]);

  const field = (
    // biome-ignore lint/a11y/useKeyWithClickEvents: the field inside has the keyboard; this is the empty paper under it
    <div
      ref={host}
      className={cx(s.body, className)}
      onClick={(event) => {
        const view = editor.current;
        if (event.target !== event.currentTarget || !view) return;
        view.dispatch({ selection: { anchor: view.state.doc.length } });
        view.focus();
      }}
    />
  );
  if (!hasBar) return field;
  return (
    <div className={s.withBar}>
      {field}
      {/* After the text, so Tab goes from the title straight into it; drawn above. */}
      {format ? <FormatBar format={format} editor={editor} /> : null}
    </div>
  );
}
