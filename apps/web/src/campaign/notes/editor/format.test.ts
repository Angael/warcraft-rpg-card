// @vitest-environment happy-dom
import { history } from "@codemirror/commands";
import { markdown, markdownLanguage } from "@codemirror/lang-markdown";
import { EditorState } from "@codemirror/state";
import { type Command, EditorView } from "@codemirror/view";
import { describe, expect, it } from "vitest";
import { ACTIONS, formatKeys, keyLabel } from "./actions";
import { formatOf, leaveLink, toggleBox } from "./format";
import { leaveBlock, moveItems } from "./lists";
import {
  addColumn,
  addRow,
  alignColumn,
  insertTable,
  moveCell,
  nextRow,
  removeColumn,
  removeRow,
} from "./table";

/** "|" is the caret, "‹…›" the selection; tables use "¦" for it. */
const open = (marked: string, caret = "|") => {
  const start = Math.max(0, marked.search(caret === "|" ? /[|‹]/ : /[¦‹]/));
  const end = marked.indexOf("›");
  const doc = marked.replace(caret === "|" ? /[|‹›]/g : /[¦‹›]/g, "");
  return new EditorView({
    state: EditorState.create({
      doc,
      selection: { anchor: start, head: end < 0 ? start : end - 1 },
      extensions: [markdown({ base: markdownLanguage }), history()],
    }),
  });
};
const read = (view: EditorView, caret = "|") => {
  const { doc, selection } = view.state;
  const { from, to, empty } = selection.main;
  const text = doc.toString();
  return empty
    ? text.slice(0, from) + caret + text.slice(from)
    : `${text.slice(0, from)}‹${text.slice(from, to)}›${text.slice(to)}`;
};
const edited = (marked: string, ...commands: Command[]) => {
  const view = open(marked);
  for (const command of commands) command(view);
  return read(view);
};
const {
  bold,
  italic,
  strike,
  code,
  bullet,
  ordered,
  task,
  h2,
  plain,
  quote,
  rule,
  link,
  codeBlock,
} = ACTIONS;

describe("marks inside a line", () => {
  it.each([
    ["zły p|ies", "zły **p|ies**"],
    ["‹zły› pies", "**‹zły›** pies"],
    // Marks beside a space would not work.
    ["‹zły ›pies", "**‹zły** ›pies"],
    ["a | b", "a **|** b"],
    ["a **|** b", "a | b"],
    ["**zły p|ies**", "zły p|ies"],
    ["**zły ‹pies›**", "zły ‹pies›"],
    ["‹**zły pies**›", "‹zły pies›"],
    // The end of the bold words, with or without a space: on to plain text.
    ["**pies|**", "**pies**|"],
    ["**pies |**", "**pies** |"],
    // Part of it is already bold.
    ["‹zły **pies** śpi›", "**‹zły pies śpi›**"],
    // Line by line, past the bullets.
    ["‹- raz\n- dwa›", "‹- **raz**\n- **dwa›**"],
    ["‹- **raz**\n- **dwa**›", "‹- raz\n- dwa›"],
  ])("bold: %j to %j", (from, to) => {
    expect(edited(from, bold.run)).toBe(to);
  });

  it("the same button twice changes nothing", () => {
    for (const { run } of [bold, italic, strike, code])
      for (const text of ["zły pies|", "zły p|ies", "zły ‹pies›", "a |"])
        expect(edited(text, run, run)).toBe(text);
  });

  it("bold and italic go together and apart", () => {
    expect(edited("zły ‹pies›", bold.run, italic.run)).toBe("zły ***‹pies›***");
    expect(edited("zły ***‹pies›***", bold.run)).toBe("zły *‹pies›*");
    expect(edited("zły ***‹pies›***", italic.run)).toBe("zły **‹pies›**");
  });
});

describe("whole lines", () => {
  it.each<[string, Command, string]>([
    ["ra|z", bullet.run, "- ra|z"],
    ["- ra|z", bullet.run, "ra|z"],
    ["|", task.run, "- [ ] |"],
    ["‹raz\n\ndwa›", ordered.run, "1. ‹raz\n\n2. dwa›"],
    ["‹raz\n›dwa", bullet.run, "- ‹raz\n›dwa"],
    ["- a\n- b|", ordered.run, "- a\n1. b|"],
    ["- [x] a|", bullet.run, "- a|"],
    ["- a\n  - b|", task.run, "- a\n  - [ ] b|"],
    ["# a|", h2.run, "## a|"],
    ["## a|", h2.run, "a|"],
    ["- a|", h2.run, "## a|"],
    ["## a|", bullet.run, "- a|"],
    ["> a|", bullet.run, "> - a|"],
    // Otherwise the line would still be in the list, and "-" would make a heading of the line above.
    ["- a\n- b|", plain.run, "- a\n\nb|"],
    ["- a|\n- b", bullet.run, "a|\n\n- b"],
    ["tekst\n|", bullet.run, "tekst\n\n- |"],
  ])("%j", (from, run, to) => {
    expect(edited(from, run)).toBe(to);
  });
});

describe("boxes", () => {
  const warning = toggleBox("warning");
  it.each<[string, Command, string]>([
    ["|", warning, "> [!warning]\n> |"],
    ["a\nb|\nc", warning, "a\n\n> [!warning]\n> b|\n\nc"],
    ["‹a\n\nb›", warning, "> [!warning]\n> ‹a\n> \n> b›"],
    ["> [!warning]\n> a|", warning, "a|"],
    ["> [!warning] Mój\n> a|", warning, "Mój\na|"],
    ["> [!warning]\n> a|", toggleBox("info"), "> [!info]\n> a|"],
    ["> [!warning] Mój\n> a|", toggleBox("info"), "> [!info] Mój\n> a|"],
    ["> [!warning]\n> a|", quote.run, "> a|"],
    ["> a|", warning, "> [!warning]\n> a|"],
    ["a|", quote.run, "> a|"],
    ["> a|", quote.run, "a|"],
  ])("%j", (from, run, to) => {
    expect(edited(from, run)).toBe(to);
  });
});

it.each([
  ["- a\n- |", "- a\n\n|"],
  ["> a\n> |", "> a\n\n|"],
  ["> - a\n> - |", "> - a\n>\n> |"],
  ["- [ ] a\n\n- [ ] |", "- [ ] a\n\n|"],
  ["1. a\n   1. b\n   2. |", "1. a\n   1. b\n2. |"],
])("Enter leaves an empty item or quoted line: %j", (from, to) => {
  expect(edited(from, leaveBlock)).toBe(to);
});

it.each<[string, Command, string]>([
  ["1. a\n2. b|", moveItems(1), "1. a\n   1. b|"],
  ["1. a\n2. b|\n3. c", moveItems(1), "1. a\n   1. b|\n2. c"],
  [
    "1. a\n   1. b\n   2. c|\n2. d",
    moveItems(-1),
    "1. a\n   1. b\n2. c|\n3. d",
  ],
  ["- a\n- ‹b\n- c›", moveItems(1), "- a\n  - ‹b\n  - c›"],
  ["- a\n- b|\n  - c\n- d", moveItems(1), "- a\n  - b|\n    - c\n- d"],
  ["- a|", moveItems(1), "- a|"],
  ["3. a\n4. b|", moveItems(-1), "3. a\n4. b|"],
  ["> 1. a\n> 2. b|", moveItems(1), "> 1. a\n>    1. b|"],
])("Tab and Shift+Tab move items: %j", (from, run, to) => {
  expect(edited(from, run)).toBe(to);
});

it("leaves a link with Tab and Enter", () => {
  const link = "[a|](https://)";
  expect(edited(link, leaveLink("Tab"))).toBe("[a](‹https://›)");
  expect(edited(link, leaveLink("Enter"))).toBe("[a](‹https://›)");
  expect(edited("[a](https://b.pl|)", leaveLink("Tab"))).toBe(
    "[a](https://b.pl)|",
  );
  expect(leaveLink("Enter")(open("[a](https://b.pl|)"))).toBe(false);
  expect(leaveLink("Tab")(open("a|"))).toBe(false);
});

it.each<[string, Command, string, string]>([
  ["***pies|***", italic.run, "***pies*| tu**", "bold"],
  ["***pies|***", bold.run, "***pies**| tu*", "italic"],
  ["**~~pies|~~**", bold.run, "~~**pies**| tu~~", "strike"],
])(
  "turning one mark off at the end keeps the other: %j",
  (from, run, to, kept) => {
    const view = open(from);
    run(view);
    const on = formatOf(view.state);
    expect(["bold", "italic", "strike"].filter((k) => on[k as "bold"])).toEqual(
      [kept],
    );
    const { head } = view.state.selection.main;
    view.dispatch({ changes: { from: head, insert: " tu" } });
    expect(read(view)).toBe(to);
  },
);

describe("blocks and links", () => {
  it.each<[string, Command, string]>([
    ["a|\nb", rule.run, "a\n\n---\n|\nb"],
    ["- a|\n- b", rule.run, "- a\n- b\n\n---\n|"],
    ["|", codeBlock.run, "```\n|\n```\n"],
    ["```\na|\n```", codeBlock.run, "a|"],
    ["‹Port›", link.run, "[Port](‹https://›)"],
    ["|", link.run, "[‹tekst›](https://)"],
    ["‹https://a.pl›", link.run, "[‹tekst›](https://a.pl)"],
    ["[Po|rt](https://a.pl)", link.run, "[Port](‹https://a.pl›)"],
  ])("%j", (from, run, to) => {
    expect(edited(from, run)).toBe(to);
  });
});

describe("tables", () => {
  const TABLE = "| a   | b   |\n| --- | --- |\n| 1   | 2¦  |";
  const table = (...commands: Command[]) => {
    const view = open(TABLE, "¦");
    for (const command of commands) command(view);
    return read(view, "¦");
  };

  it("makes one under the line, with the first cell picked", () => {
    expect(edited("x|", insertTable(2, 1))).toBe(
      "x\n\n| ‹Kolumna 1› | Kolumna 2 |\n| --------- | --------- |\n|           |           |\n\n",
    );
  });

  it("takes the chosen lines in", () => {
    expect(edited("‹- Kto; Cena\n- Jan; 5›", insertTable(1, 1))).toBe(
      "| ‹Kto› | Cena |\n| --- | ---- |\n| Jan | 5    |\n\n",
    );
  });

  it("changes rows, columns and alignment", () => {
    expect(table(addRow(1))).toBe(
      "| a   | b   |\n| --- | --- |\n| 1   | 2   |\n|     | ¦    |",
    );
    expect(table(addColumn(0))).toBe(
      "| a   |     | b   |\n| --- | --- | --- |\n| 1   | ¦    | 2   |",
    );
    expect(table(alignColumn("right"))).toBe(
      "| a   | b   |\n| --- | --: |\n| 1   | ‹2›   |",
    );
    expect(table(removeColumn)).toBe("| a   |\n| --- |\n| ‹1›   |");
    expect(table(removeRow)).toBe("| a   | ‹b›   |\n| --- | --- |");
  });

  it("Tab goes on and adds a row, Enter goes down and out", () => {
    expect(table(moveCell(-1))).toContain("| ‹1›   | 2   |");
    expect(table(moveCell(1))).toMatch(/\| ¦ {4}\| {5}\|$/);
    expect(table(nextRow)).toMatch(/\| {5}\| ¦ {4}\|$/);
    expect(table(nextRow, nextRow)).toBe(
      "| a   | b   |\n| --- | --- |\n| 1   | 2   |\n\n¦",
    );
    expect(moveCell(1)(open("zwykły| tekst"))).toBe(false);
  });
});

it("tells what is on at the caret", () => {
  const at = (marked: string) => formatOf(open(marked).state);
  expect(at("> [!tip]\n> - [ ] **pi|es**")).toMatchObject({
    bold: true,
    italic: false,
    list: "task",
    box: "tip",
  });
  expect(at("## Po|rt")).toMatchObject({ level: 2, list: null, box: null });
  expect(at("‹raz **dwa**›")).toMatchObject({ bold: false });
});

it.each([
  "",
  "|",
  "> ",
  "- ",
  "- [ ]",
  "***",
  "> - [ ] a\n> | a |\n> |---|",
  "| a |\n|---|",
  "```",
  "[](",
  "1. > # a",
])("no button breaks on half-written text: %j", (doc) => {
  const all = [
    ...Object.values(ACTIONS).map(({ run }) => run),
    toggleBox("info"),
    insertTable(2, 2),
    addRow(0),
    addColumn(1),
    removeRow,
    removeColumn,
    nextRow,
    moveCell(1),
  ];
  for (const run of all)
    for (const selection of [
      { anchor: 0 },
      { anchor: doc.length },
      { anchor: 0, head: doc.length },
    ]) {
      const view = open("");
      view.dispatch({ changes: { from: 0, insert: doc }, selection });
      expect(() => {
        run(view);
        formatOf(view.state);
      }).not.toThrow();
    }
});

it("names the keys it binds", () => {
  expect(keyLabel("Mod-Shift-x")).toBe("Ctrl+Shift+X");
  expect(new Set(formatKeys.map(({ key }) => key)).size).toBe(
    formatKeys.length,
  );
});
