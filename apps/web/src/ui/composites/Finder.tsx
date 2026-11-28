/**
 * Why: one shell for "big list of loosely related things" pages (items, races, creatures, abilities, schools,
 * paths…): a title with a count, a search box, filter controls, a grouped result list and, on wide screens, a
 * detail pane beside it. The search box is an ARIA combobox: ↑/↓ (PageUp/PageDown jump) move a virtual focus
 * through the options (aria-activedescendant, real focus stays in the input), Enter activates, Esc clears.
 * Grouping, filtering and searching stay with the caller; the Finder only renders what it is given. A level-1 group
 * with no items of its own is a heading for the level-2 groups after it (shown only while one of them has items).
 * Master-detail pages pass `selectInPlace`: ↑/↓, Enter and a plain click only select (→ `onActiveChange`, no
 * navigation, focus stays in the search box); Ctrl/middle-click still follow the row's link (new tab).
 * Long lists render their first rows at once and the rest in a transition right after mount, so opening a page
 * with ~1000 rows never blocks the click (remount with a `key` to restart that per list).
 * Typing stays fluid: the input keeps its own draft (urgent) and hands it to `onQueryChange` in a transition, so
 * a caller that stores the query in the URL (router updates are transitions) never drops fast keystrokes; the
 * list dims while a newer query/filter is still rendering (`pending`).
 * Use in: list/finder pages. Rows are `FinderRow` (render it as a router Link via `component`).
 * Keep out: data, search ranking, routing, media queries (pass `detail` only when the screen is wide).
 */
import { Search, X } from "lucide-react";
import {
  type CSSProperties,
  type ElementType,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
  startTransition,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  useTransition,
} from "react";
import {
  IconButton,
  type PolymorphicProps,
  TextInput,
  Title,
  cx,
} from "../primitives";
import { EmptyState } from "./EmptyState";
import s from "./Finder.module.css";

export type FinderGroup<T> = {
  key: string;
  /** Header text; groups without a title render their items with no header. */
  title?: ReactNode;
  /** Right side of the header (count, link to a table…). */
  aside?: ReactNode;
  /** Small line under the header. */
  note?: ReactNode;
  /** 2 = sub-heading inside the previous level-1 group. */
  level?: 1 | 2;
  items: T[];
};

/** Props the Finder hands to each row: spread them onto a FinderRow (or any element). */
export type FinderOptionProps = {
  id: string;
  role: "option";
  "aria-selected": boolean;
  "data-active"?: true;
  "data-selected"?: true;
  onPointerMove: () => void;
  onMouseDown?: (e: MouseEvent) => void;
  onClick?: (e: MouseEvent) => void;
};

export type FinderProps<T> = {
  title: ReactNode;
  /** Shown beside the title, e.g. "12 z 129". */
  count?: ReactNode;
  /** Leading icon of the title. */
  icon?: ReactNode;
  /** Committed query (e.g. from the URL); the input shows its own draft ahead of it while typing. */
  query: string;
  /** Called in a transition with every edit of the search box. */
  onQueryChange: (query: string) => void;
  /** The caller is rendering a newer result (e.g. a filter change in its own transition): dims the list. */
  pending?: boolean;
  searchLabel: string;
  placeholder?: string;
  /** Filter controls under the search box (Selects, toggles). */
  filters?: ReactNode;
  groups: FinderGroup<T>[];
  getKey: (item: T) => string;
  renderItem: (item: T, option: FinderOptionProps) => ReactNode;
  /** The item shown as current (detail pane, URL). Gets the "selected" look and is where the focus starts. */
  selectedKey?: string;
  /** Enter on the active option (not called with `selectInPlace`). */
  onActivate?: (item: T) => void;
  /** The virtual focus moved (keyboard, or a click/Enter with `selectInPlace`); master-detail pages select here. */
  onActiveChange?: (item: T) => void;
  /** Master-detail: plain clicks and Enter select the option (→ `onActiveChange`) instead of opening it. */
  selectInPlace?: boolean;
  /** Wide-screen detail pane; the list becomes a sticky sidebar beside it. */
  detail?: ReactNode;
  /** Replaces the default "Brak wyników." block. */
  empty?: ReactNode;
  className?: string;
  style?: CSSProperties;
};

const PAGE = 10;
/** Rows rendered in the first pass; the rest follow in a transition. */
const FIRST_ROWS = 150;

export function Finder<T>({
  title,
  count,
  icon,
  query,
  onQueryChange,
  pending,
  searchLabel,
  placeholder,
  filters,
  groups,
  getKey,
  renderItem,
  selectedKey,
  onActivate,
  onActiveChange,
  selectInPlace,
  detail,
  empty,
  className,
  style,
}: FinderProps<T>) {
  const baseId = useId();
  const listId = `${baseId}-list`;
  const inputRef = useRef<HTMLInputElement>(null);
  const [focused, setFocused] = useState(false);
  const [activeKey, setActiveKey] = useState<string | undefined>(selectedKey);

  // The input's own value: updated urgently on every keystroke, pushed to the caller in a transition.
  const [draft, setDraft] = useState(query);
  const [sent, setSent] = useState(query);
  const [seenQuery, setSeenQuery] = useState(query);
  const [queryPending, startQueryTransition] = useTransition();
  // The committed query changed from outside (Back, a link): adopt it. Our own edits arriving late are ignored,
  // so a slow commit never overwrites what was typed after it.
  if (query !== seenQuery) {
    setSeenQuery(query);
    if (query !== sent) {
      setSent(query);
      setDraft(query);
    }
  }
  const changeQuery = (value: string) => {
    setDraft(value);
    setSent(value);
    startQueryTransition(() => onQueryChange(value));
  };

  const [full, setFull] = useState(false);
  useEffect(() => {
    const t = window.setTimeout(() => startTransition(() => setFull(true)), 0);
    return () => window.clearTimeout(t);
  }, []);

  const flat = useMemo(() => groups.flatMap((g) => g.items), [groups]);
  const indexByKey = useMemo(
    () => new Map(flat.map((item, i) => [getKey(item), i])),
    [flat, getKey],
  );

  // A new query starts the focus at the best hit.
  // biome-ignore lint/correctness/useExhaustiveDependencies: reset only when the query changes
  useEffect(() => setActiveKey(undefined), [query]);

  const activeIndex =
    (activeKey !== undefined ? indexByKey.get(activeKey) : undefined) ??
    (selectedKey !== undefined ? indexByKey.get(selectedKey) : undefined) ??
    (flat.length ? 0 : -1);
  const optionId = (i: number) => `${baseId}-o${i}`;

  const move = (to: number) => {
    if (!flat.length) return;
    const i = Math.max(0, Math.min(flat.length - 1, to));
    const item = flat[i]!;
    setActiveKey(getKey(item));
    document.getElementById(optionId(i))?.scrollIntoView({ block: "nearest" });
    onActiveChange?.(item);
  };
  const plainClick = (e: MouseEvent) =>
    e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey;

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    const step: Record<string, number> = {
      ArrowDown: 1,
      ArrowUp: -1,
      PageDown: PAGE,
      PageUp: -PAGE,
    };
    if (e.key in step) {
      e.preventDefault();
      move(activeIndex < 0 ? 0 : activeIndex + step[e.key]!);
    } else if (e.key === "Enter" && activeIndex >= 0) {
      e.preventDefault();
      if (selectInPlace) move(activeIndex);
      else onActivate?.(flat[activeIndex]!);
    } else if (e.key === "Escape" && draft) {
      e.preventDefault();
      changeQuery("");
    }
  };

  let index = 0;
  const list =
    flat.length === 0 ? (
      (empty ?? <EmptyState size="sm">Brak wyników.</EmptyState>)
    ) : (
      <div
        id={listId}
        // biome-ignore lint/a11y/useSemanticElements: ARIA listbox driven by the combobox input (aria-activedescendant)
        role="listbox"
        tabIndex={-1}
        aria-label={searchLabel}
        className={s.list}
        data-focused={focused || undefined}
        data-pending={pending || queryPending || undefined}
      >
        {sections(groups).map(({ group: g, subs }) => {
          const renderGroup = (
            g: FinderGroup<T>,
            children?: ReactNode,
          ): ReactNode => {
            if (!full && index >= FIRST_ROWS) return null;
            const headId = `${baseId}-g-${g.key}`;
            return (
              <div
                key={g.key}
                // biome-ignore lint/a11y/useSemanticElements: option group inside a listbox
                role="group"
                aria-labelledby={g.title ? headId : undefined}
                className={cx(s.group, g.level === 2 && s.sub)}
              >
                {g.title ? (
                  <div className={s.groupHead} role="presentation">
                    <span id={headId} className={s.groupTitle}>
                      {g.title}
                    </span>
                    {g.aside ? (
                      <span className={s.groupAside}>{g.aside}</span>
                    ) : null}
                  </div>
                ) : null}
                {g.note ? <p className={s.groupNote}>{g.note}</p> : null}
                {g.items.map((item) => {
                  const i = index++;
                  const key = getKey(item);
                  const active = i === activeIndex;
                  return (
                    <div key={key} role="presentation" className={s.slot}>
                      {renderItem(item, {
                        id: optionId(i),
                        role: "option",
                        "aria-selected": active,
                        "data-active": active || undefined,
                        "data-selected": key === selectedKey || undefined,
                        onPointerMove: () => {
                          if (i !== activeIndex) setActiveKey(key);
                        },
                        ...(selectInPlace && {
                          // Keep focus (and the search box's ↑/↓) where it is; no navigation, no remount.
                          onMouseDown: (e: MouseEvent) => {
                            if (plainClick(e)) e.preventDefault();
                          },
                          onClick: (e: MouseEvent) => {
                            if (!plainClick(e)) return;
                            e.preventDefault();
                            move(i);
                          },
                        }),
                      })}
                    </div>
                  );
                })}
                {children}
              </div>
            );
          };
          // Level-2 groups render inside their level-1 group, so its sticky head stays above theirs.
          return renderGroup(
            g,
            subs.length ? subs.map((sub) => renderGroup(sub)) : undefined,
          );
        })}
      </div>
    );

  return (
    <div
      className={cx(s.root, detail !== undefined && s.split, className)}
      style={style}
    >
      <div className={s.finder}>
        <header className={s.head}>
          {icon ? <span className={s.icon}>{icon}</span> : null}
          <Title order={1} className={s.title}>
            {title}
          </Title>
          {count !== undefined ? (
            <span className={s.count}>{count}</span>
          ) : null}
        </header>
        <TextInput
          ref={inputRef}
          className={s.search}
          type="search"
          role="combobox"
          aria-label={searchLabel}
          aria-controls={listId}
          aria-expanded={flat.length > 0}
          aria-autocomplete="list"
          aria-activedescendant={
            focused && activeIndex >= 0 ? optionId(activeIndex) : undefined
          }
          autoComplete="off"
          spellCheck={false}
          placeholder={placeholder}
          leftSection={<Search size={16} />}
          rightSection={
            draft ? (
              <IconButton
                size="sm"
                variant="subtle"
                tone="neutral"
                tooltip="Wyczyść"
                onClick={() => {
                  changeQuery("");
                  inputRef.current?.focus();
                }}
              >
                <X size={14} />
              </IconButton>
            ) : undefined
          }
          value={draft}
          onChange={(e) => changeQuery(e.currentTarget.value)}
          onKeyDown={onKeyDown}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
        />
        {filters ? <div className={s.filters}>{filters}</div> : null}
        {list}
      </div>
      {detail !== undefined ? <div className={s.detail}>{detail}</div> : null}
    </div>
  );
}

/** Level-1 groups with the non-empty level-2 groups after them; empty groups (and empty headings) dropped. */
function sections<T>(
  groups: FinderGroup<T>[],
): { group: FinderGroup<T>; subs: FinderGroup<T>[] }[] {
  const out: { group: FinderGroup<T>; subs: FinderGroup<T>[] }[] = [];
  let parent: { group: FinderGroup<T>; subs: FinderGroup<T>[] } | undefined;
  for (const g of groups) {
    if (g.level === 2 && parent) {
      if (g.items.length) parent.subs.push(g);
      continue;
    }
    parent = { group: g, subs: [] };
    out.push(parent);
  }
  return out.filter((x) => x.group.items.length || x.subs.length);
}

/* ---------- FinderRow ---------- */

type FinderRowOwnProps = {
  /** Main line (name). */
  title: ReactNode;
  /** Muted second line (facts, category). */
  meta?: ReactNode;
  /** Icon/thumbnail before the text. */
  leading?: ReactNode;
  /** Right side (page ref, badge). */
  trailing?: ReactNode;
  className?: string;
  style?: CSSProperties;
};

export type FinderRowProps<C extends ElementType = "div"> = PolymorphicProps<
  C,
  FinderRowOwnProps
>;

/** One option row. Spread the Finder's option props onto it; pass `component={Link}` + `to` for real links. */
export function FinderRow<C extends ElementType = "div">({
  component,
  title,
  meta,
  leading,
  trailing,
  className,
  ...props
}: FinderRowProps<C>) {
  const C: ElementType = component ?? "div";
  return (
    <C {...props} className={cx(s.row, className)}>
      {leading ? <span className={s.rowLeading}>{leading}</span> : null}
      <span className={s.rowText}>
        <span className={s.rowTitle}>{title}</span>
        {meta ? <span className={s.rowMeta}>{meta}</span> : null}
      </span>
      {trailing ? <span className={s.rowTrailing}>{trailing}</span> : null}
    </C>
  );
}
