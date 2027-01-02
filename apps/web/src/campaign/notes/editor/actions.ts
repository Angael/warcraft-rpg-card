/**
 * Why: one list of what the format bar can do, with the name, the shortcut and the Markdown it writes, so a button's hint and
 * its key never say different things. Use in: FormatBar (buttons, menus) and NoteBody (keys). Keep out: how it is done (format).
 */
import { redo, undo } from "@codemirror/commands";
import type { Command, KeyBinding } from "@codemirror/view";
import {
  insertLink,
  insertRule,
  setLines,
  toggleBox,
  toggleCodeBlock,
  toggleInline,
} from "./format";

export type Action = {
  label: string;
  /** In CodeMirror's spelling; `Mod` is Ctrl, on a Mac ⌘. */
  key?: string;
  /** What it looks like written by hand. */
  markdown?: string;
  run: Command;
};

export const ACTIONS = {
  plain: { label: "Zwykły tekst", key: "Mod-Alt-0", run: setLines(0) },
  h1: {
    label: "Nagłówek 1",
    key: "Mod-Alt-1",
    markdown: "# tekst",
    run: setLines(1),
  },
  h2: {
    label: "Nagłówek 2",
    key: "Mod-Alt-2",
    markdown: "## tekst",
    run: setLines(2),
  },
  h3: {
    label: "Nagłówek 3",
    key: "Mod-Alt-3",
    markdown: "### tekst",
    run: setLines(3),
  },
  bold: {
    label: "Pogrubienie",
    key: "Mod-b",
    markdown: "**tekst**",
    run: toggleInline("bold"),
  },
  italic: {
    label: "Kursywa",
    key: "Mod-i",
    markdown: "*tekst*",
    run: toggleInline("italic"),
  },
  strike: {
    label: "Przekreślenie",
    key: "Mod-Shift-x",
    markdown: "~~tekst~~",
    run: toggleInline("strike"),
  },
  code: {
    label: "Kod",
    key: "Mod-e",
    markdown: "`tekst`",
    run: toggleInline("code"),
  },
  link: {
    label: "Link",
    key: "Mod-k",
    markdown: "[tekst](adres)",
    run: insertLink,
  },
  bullet: {
    label: "Lista",
    key: "Mod-Shift-8",
    markdown: "- tekst",
    run: setLines("bullet"),
  },
  ordered: {
    label: "Lista numerowana",
    key: "Mod-Shift-7",
    markdown: "1. tekst",
    run: setLines("ordered"),
  },
  task: {
    label: "Lista do odhaczania",
    key: "Mod-Shift-9",
    markdown: "- [ ] tekst",
    run: setLines("task"),
  },
  quote: {
    label: "Cytat",
    key: "Mod-Shift-.",
    markdown: "> tekst",
    run: toggleBox("quote"),
  },
  codeBlock: { label: "Blok kodu", markdown: "```", run: toggleCodeBlock },
  rule: { label: "Linia oddzielająca", markdown: "---", run: insertRule },
  undo: { label: "Cofnij", key: "Mod-z", run: undo },
  redo: { label: "Ponów", key: "Mod-y", run: redo },
} satisfies Record<string, Action>;

/** Undo and redo have their keys from the editor's history. */
const { undo: _undo, redo: _redo, ...OWN } = ACTIONS;
export const formatKeys: KeyBinding[] = Object.values<Action>(OWN).flatMap(
  ({ key, run }) => (key ? [{ key, run, preventDefault: true }] : []),
);

const isMac = /Mac|iP(hone|ad)/.test(navigator.platform);

/** "Mod-Shift-x" as people know it: "Ctrl+Shift+X", on a Mac "Cmd+Shift+X". */
export const keyLabel = (key: string) =>
  key
    .split("-")
    .map((part) =>
      part === "Mod"
        ? isMac
          ? "Cmd"
          : "Ctrl"
        : part === "Alt" && isMac
          ? "Option"
          : part.length === 1
            ? part.toUpperCase()
            : part,
    )
    .join("+");
