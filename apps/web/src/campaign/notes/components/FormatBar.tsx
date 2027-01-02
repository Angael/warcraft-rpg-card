/**
 * Why: Markdown without knowing Markdown: a bar over the note that shows what a note can hold, writes it, and teaches the
 * shortcut and the marks in each hint. What is on at the caret is pressed in. On a phone the rarer things are under "Więcej".
 * Use in: NoteBody. Keep out: what the buttons do (editor/actions, editor/table).
 */
import { useMediaQuery } from "@/lib/useMediaQuery";
import {
  IconButton,
  Kbd,
  Menu,
  MenuDivider,
  MenuItem,
  Popover,
  Text,
  cx,
} from "@/ui";
import type { Command, EditorView } from "@codemirror/view";
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  ArrowDownToLine,
  ArrowLeftToLine,
  ArrowRightToLine,
  ArrowUpToLine,
  Bold,
  ChevronDown,
  CircleAlert,
  CircleHelp,
  Code,
  Info,
  Italic,
  Lightbulb,
  Link as LinkIcon,
  List,
  ListChecks,
  ListOrdered,
  type LucideIcon,
  Minus,
  MoreHorizontal,
  Quote,
  Redo2,
  ScrollText,
  Skull,
  SquareCode,
  Strikethrough,
  Table as TableIcon,
  Trash2,
  TriangleAlert,
  Undo2,
  X,
} from "lucide-react";
import {
  type KeyboardEvent,
  type ReactElement,
  type ReactNode,
  type RefObject,
  useState,
} from "react";
import { ACTIONS, type Action, keyLabel } from "../editor/actions";
import { type Format, toggleBox } from "../editor/format";
import { setHeld } from "../editor/liveMarkdown";
import {
  type Align,
  addColumn,
  addRow,
  alignColumn,
  insertTable,
  removeColumn,
  removeRow,
  removeTable,
} from "../editor/table";
import { calloutOf } from "../markdown/callouts";
import s from "./FormatBar.module.css";

const ICONS: Record<keyof typeof ACTIONS, LucideIcon | null> = {
  plain: null,
  h1: null,
  h2: null,
  h3: null,
  bold: Bold,
  italic: Italic,
  strike: Strikethrough,
  code: Code,
  link: LinkIcon,
  bullet: List,
  ordered: ListOrdered,
  task: ListChecks,
  quote: Quote,
  codeBlock: SquareCode,
  rule: Minus,
  undo: Undo2,
  redo: Redo2,
};
type ActionId = keyof typeof ACTIONS;

const BOXES: [kind: string, icon: LucideIcon][] = [
  ["info", Info],
  ["tip", Lightbulb],
  ["warning", TriangleAlert],
  ["danger", Skull],
  ["important", CircleAlert],
  ["question", CircleHelp],
  ["example", ScrollText],
];

const LEVELS = ["plain", "h1", "h2", "h3"] as const;
const LISTS = ["bullet", "ordered", "task"] as const;
const ALIGNS: [align: Align, label: string, icon: LucideIcon][] = [
  ["left", "Do lewej", AlignLeft],
  ["center", "Do środka", AlignCenter],
  ["right", "Do prawej", AlignRight],
];

const isOn = (format: Format, id: ActionId) => {
  switch (id) {
    case "bold":
    case "italic":
    case "strike":
    case "code":
    case "link":
    case "codeBlock":
      return format[id];
    case "bullet":
    case "ordered":
    case "task":
      return format.list === id;
    case "quote":
      return format.box === "quote";
    default:
      return false;
  }
};

const hintOf = ({ label, key, markdown }: Action) => (
  <span className={s.hint}>
    <span>{label}</span>
    {key ? <Kbd>{keyLabel(key)}</Kbd> : null}
    {markdown ? <code>{markdown}</code> : null}
  </span>
);

const shortcut = ({ key }: Action) =>
  key ? <span className={s.key}>{keyLabel(key)}</span> : undefined;

/** Picks the size of a new table: point at it, or use the arrows. */
function SizeGrid({
  onPick,
}: { onPick: (columns: number, rows: number) => void }) {
  const [size, setSize] = useState({ col: 3, row: 2 });
  const COLUMNS = 6;
  const ROWS = 6;
  const move = (event: KeyboardEvent) => {
    const step = {
      ArrowLeft: [-1, 0],
      ArrowRight: [1, 0],
      ArrowUp: [0, -1],
      ArrowDown: [0, 1],
    }[event.key];
    if (!step) return;
    event.preventDefault();
    const col = Math.min(COLUMNS, Math.max(1, size.col + (step[0] ?? 0)));
    const row = Math.min(ROWS, Math.max(1, size.row + (step[1] ?? 0)));
    setSize({ col, row });
    event.currentTarget
      .querySelector<HTMLElement>(`[data-size="${col}x${row}"]`)
      ?.focus();
  };
  return (
    <div className={s.sizes}>
      {/* biome-ignore lint/a11y/useSemanticElements: a fieldset draws its own frame */}
      <div
        role="group"
        aria-label="Rozmiar tabeli"
        className={s.grid}
        onKeyDown={move}
      >
        {Array.from({ length: COLUMNS * ROWS }, (_, index) => {
          const col = (index % COLUMNS) + 1;
          const row = Math.floor(index / COLUMNS) + 1;
          const isCurrent = col === size.col && row === size.row;
          return (
            <button
              key={`${col}x${row}`}
              type="button"
              className={s.cell}
              data-size={`${col}x${row}`}
              data-picked={(col <= size.col && row <= size.row) || undefined}
              data-autofocus={isCurrent ? "" : undefined}
              tabIndex={isCurrent ? 0 : -1}
              aria-label={`Kolumny: ${col}, wiersze: ${row}`}
              onPointerEnter={() => setSize({ col, row })}
              onClick={() => onPick(col, row)}
            />
          );
        })}
      </div>
      <Text as="span" size="sm" weight="semibold">
        {size.col} × {size.row}
      </Text>
      <Text size="xs" color="muted">
        Kolumny × wiersze, nagłówek dojdzie sam. Zaznaczone linie trafią do
        tabeli; średnik dzieli je na kolumny.
      </Text>
    </div>
  );
}

export function FormatBar({
  format,
  editor,
}: {
  format: Format;
  editor: RefObject<EditorView | null>;
}) {
  const isNarrow = useMediaQuery("(max-width: 700px)");
  /** On a touch screen a hint would only cover what the tap has just done. */
  const isTouch = useMediaQuery("(hover: none)");
  const [opened, setOpened] = useState<string | null>(null);
  const tooltipProps = { disabled: isTouch || opened !== null };

  const run = (command: Command) => {
    const view = editor.current;
    if (!view) return;
    command(view);
    view.focus();
  };
  /** An open menu has the focus; the text keeps its look and its selection, and gets the focus back. */
  const open = (id: string) => (isOpen: boolean) => {
    const view = editor.current;
    setOpened(isOpen ? id : null);
    if (isOpen) {
      view?.dispatch({ effects: setHeld.of(true) });
      return;
    }
    // After the menu has given the focus to its button.
    setTimeout(() => {
      if (!view || editor.current !== view) return;
      const { activeElement } = document;
      if (
        !activeElement ||
        activeElement === document.body ||
        activeElement.closest("[data-format-bar]")
      )
        view.focus();
      view.dispatch({ effects: setHeld.of(false) });
    });
  };

  const button = (id: ActionId, disabled = false) => {
    const Icon = ICONS[id];
    return (
      <IconButton
        key={id}
        className={s.button}
        tooltipProps={tooltipProps}
        tooltip={hintOf(ACTIONS[id])}
        aria-label={ACTIONS[id].label}
        aria-pressed={
          id === "undo" || id === "redo" || id === "rule"
            ? undefined
            : isOn(format, id)
        }
        // Not `disabled`: the focus would fall out of the bar.
        aria-disabled={disabled || undefined}
        onClick={() => run(ACTIONS[id].run)}
      >
        {Icon ? <Icon size={17} /> : null}
      </IconButton>
    );
  };
  const item = (id: ActionId) => {
    const Icon = ICONS[id];
    return (
      <MenuItem
        key={id}
        leftSection={Icon ? <Icon size={16} /> : undefined}
        rightSection={shortcut(ACTIONS[id])}
        checked={isOn(format, id) || undefined}
        onSelect={() => run(ACTIONS[id].run)}
      >
        {ACTIONS[id].label}
      </MenuItem>
    );
  };
  const trigger = (
    label: string,
    hint: string,
    icon: ReactNode,
    isPressed: boolean,
    className?: string,
  ) => (
    <IconButton
      className={cx(s.button, s.drop, className)}
      aria-label={label}
      data-on={isPressed || undefined}
      tooltipProps={tooltipProps}
      tooltip={
        <span className={s.hint}>
          <span>{label}</span>
          <small>{hint}</small>
        </span>
      }
    >
      {icon}
      <ChevronDown size={13} className={s.chevron} aria-hidden />
    </IconButton>
  );
  const menu = (
    id: string,
    button: ReactElement,
    children: ReactNode,
    width = 250,
  ) => (
    <Menu
      opened={opened === id}
      onChange={open(id)}
      width={width}
      trigger={button}
    >
      {children}
    </Menu>
  );

  const level = LEVELS[format.level] ?? "plain";
  const boxIcon = BOXES.find(([kind]) => kind === format.box)?.[1];
  const BoxIcon = format.box === "quote" ? Quote : (boxIcon ?? TriangleAlert);
  const ListIcon = (format.list && ICONS[format.list]) || List;

  return (
    <div
      role="toolbar"
      aria-label="Formatowanie"
      data-format-bar=""
      className={s.bar}
      // The text keeps the focus and the selection.
      onMouseDown={(event) => {
        if (event.currentTarget.contains(event.target as Node))
          event.preventDefault();
      }}
      onKeyDown={(event) => {
        const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
        if (!step || !event.currentTarget.contains(event.target as Node))
          return;
        const all = [
          ...event.currentTarget.querySelectorAll<HTMLElement>("button"),
        ];
        const at = all.indexOf(event.target as HTMLElement);
        if (at < 0) return;
        event.preventDefault();
        all[(at + step + all.length) % all.length]?.focus();
      }}
    >
      <div className={s.group}>
        {menu(
          "level",
          trigger(
            "Styl linii",
            "Nagłówki i zwykły tekst",
            <span className={s.level}>
              {level === "plain" ? "Tekst" : ACTIONS[level].label}
            </span>,
            level !== "plain",
            s.style,
          ),
          LEVELS.map((id) => (
            <MenuItem
              key={id}
              checked={level === id}
              rightSection={shortcut(ACTIONS[id])}
              onSelect={() => {
                if (level !== id) run(ACTIONS[id].run);
              }}
            >
              <span className={s.sample} data-level={id}>
                {ACTIONS[id].label}
              </span>
            </MenuItem>
          )),
          270,
        )}
      </div>
      <div className={s.group}>
        {button("bold")}
        {button("italic")}
        {isNarrow ? null : button("strike")}
      </div>
      <div className={s.group}>
        {isNarrow
          ? menu(
              "list",
              trigger(
                "Listy",
                "Punkty, numery, do odhaczania",
                <ListIcon size={17} />,
                format.list !== null,
              ),
              LISTS.map(item),
            )
          : LISTS.map((id) => button(id))}
      </div>
      <div className={s.group}>
        {button("link")}
        {menu(
          "box",
          trigger(
            "Ramka",
            "Uwaga, info, wskazówka, cytat",
            <BoxIcon size={17} />,
            format.box !== null,
          ),
          <>
            {BOXES.map(([kind, Icon]) => (
              <MenuItem
                key={kind}
                checked={format.box === kind}
                leftSection={
                  <Icon
                    size={16}
                    className={s.tone}
                    data-tone={calloutOf(kind).tone}
                  />
                }
                onSelect={() => {
                  if (format.box !== kind) run(toggleBox(kind));
                }}
              >
                {calloutOf(kind).title}
              </MenuItem>
            ))}
            <MenuItem
              checked={format.box === "quote"}
              leftSection={<Quote size={16} />}
              rightSection={shortcut(ACTIONS.quote)}
              onSelect={() => {
                if (format.box !== "quote") run(ACTIONS.quote.run);
              }}
            >
              {ACTIONS.quote.label}
            </MenuItem>
            {format.box ? (
              <>
                <MenuDivider />
                <MenuItem
                  leftSection={<X size={16} />}
                  onSelect={() => run(toggleBox(format.box ?? "quote"))}
                >
                  Zdejmij ramkę
                </MenuItem>
              </>
            ) : null}
          </>,
        )}
        {format.table ? (
          menu(
            "table",
            trigger(
              "Tabela",
              "Wiersze, kolumny, wyrównanie",
              <TableIcon size={17} />,
              true,
            ),
            <>
              {(
                [
                  ["Wiersz powyżej", ArrowUpToLine, addRow(0)],
                  ["Wiersz poniżej", ArrowDownToLine, addRow(1)],
                  ["Kolumna po lewej", ArrowLeftToLine, addColumn(0)],
                  ["Kolumna po prawej", ArrowRightToLine, addColumn(1)],
                ] as const
              ).map(([label, Icon, command]) => (
                <MenuItem
                  key={label}
                  leftSection={<Icon size={16} />}
                  onSelect={() => run(command)}
                >
                  {label}
                </MenuItem>
              ))}
              <MenuDivider />
              {ALIGNS.map(([align, label, Icon]) => (
                <MenuItem
                  key={label}
                  checked={(format.table?.align ?? "left") === align}
                  leftSection={<Icon size={16} />}
                  onSelect={() => run(alignColumn(align))}
                >
                  Wyrównaj {label.toLowerCase()}
                </MenuItem>
              ))}
              <MenuDivider />
              {(
                [
                  ["Usuń wiersz", removeRow],
                  ["Usuń kolumnę", removeColumn],
                  ["Usuń tabelę", removeTable],
                ] as const
              ).map(([label, command]) => (
                <MenuItem
                  key={label}
                  tone="danger"
                  leftSection={<Trash2 size={16} />}
                  onSelect={() => run(command)}
                >
                  {label}
                </MenuItem>
              ))}
            </>,
          )
        ) : (
          <Popover
            title="Nowa tabela"
            width={250}
            placement="bottom-start"
            focusField
            open={opened === "size"}
            onOpenChange={open("size")}
            trigger={
              <IconButton
                className={cx(s.button, s.drop)}
                aria-label="Tabela"
                aria-haspopup="dialog"
                aria-expanded={opened === "size"}
                tooltipProps={tooltipProps}
                tooltip={
                  <span className={s.hint}>
                    <span>Tabela</span>
                    <small>W tabeli Tab przechodzi do następnej komórki</small>
                  </span>
                }
                onClick={() => open("size")(opened !== "size")}
              >
                <TableIcon size={17} />
                <ChevronDown size={13} className={s.chevron} aria-hidden />
              </IconButton>
            }
          >
            <SizeGrid
              onPick={(columns, rows) => {
                run(insertTable(columns, rows));
                open("size")(false);
              }}
            />
          </Popover>
        )}
        {menu(
          "more",
          <IconButton
            className={s.button}
            tooltipProps={tooltipProps}
            tooltip="Więcej formatowania"
            data-on={format.code || format.codeBlock || undefined}
          >
            <MoreHorizontal size={17} />
          </IconButton>,
          <>
            {isNarrow ? item("strike") : null}
            {item("rule")}
            {item("code")}
            {item("codeBlock")}
            {isNarrow ? (
              <>
                <MenuDivider />
                {item("undo")}
                {item("redo")}
              </>
            ) : null}
          </>,
        )}
      </div>
      {isNarrow ? null : (
        <div className={s.group}>
          {button("undo", !format.canUndo)}
          {button("redo", !format.canRedo)}
        </div>
      )}
    </div>
  );
}
