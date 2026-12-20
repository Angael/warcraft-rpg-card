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
 * Layouts: `list` (default) stacks rows; `gallery` lays each group's items out as a grid of picture cards
 * (`FinderRow variant="card"`) for kinds whose art is the point (races, classes, creatures). In a gallery ↑/↓ move
 * to the card visually above/below and ←/→ step through cards once the caret sits at that end of the search text.
 * `tiles`: the same grid with small cards that only show the name (`FinderRow variant="tile"`).
 * `fill`: for a container of fixed height (a dialog): the Finder takes all of it, and the list and the detail scroll
 * on their own instead of sticking to the page.
 * Use in: list/finder pages and dialogs. Rows are `FinderRow` (render it as a router Link via `component`).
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
  useLayoutEffect,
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
  /** Small emblem before the title (an image or icon), fitted to the one-line header height. */
  leading?: ReactNode;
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
  /** Page heading; leave out where the container has one (a dialog). */
  title?: ReactNode;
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
  /** Control at the right of the search box (a fixed-width Select for the main scope). */
  searchAside?: ReactNode;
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
  /** `gallery`: each group's items form a grid of picture cards (`variant="card"`); `tiles`: small ones (`"tile"`). */
  layout?: "list" | "gallery" | "tiles";
  /** Changes when the rows change size (a view switch): scrolls the list back to the selected item. */
  revealKey?: string;
  /** Fill a fixed-height container instead of the page. */
  fill?: boolean;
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
  searchAside,
  filters,
  groups,
  getKey,
  renderItem,
  selectedKey,
  onActivate,
  onActiveChange,
  selectInPlace,
  layout = "list",
  revealKey,
  fill,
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

  // A linked entry deep in the list, or a view switch: show the selected item in a list that scrolls on its own.
  const listRef = useRef<HTMLDivElement>(null);
  // biome-ignore lint/correctness/useExhaustiveDependencies: runs when the rows are complete or change size, not on every selection
  useLayoutEffect(() => {
    const el = listRef.current;
    const item = el?.querySelector('[role="option"][data-selected]');
    if (!full || !el || !item || el.scrollHeight <= el.clientHeight) return;
    const box = el.getBoundingClientRect();
    const r = item.getBoundingClientRect();
    if (r.top < box.top + 60 || r.bottom > box.bottom)
      el.scrollTop += r.top - box.top - (box.height - r.height) / 2;
  }, [full, revealKey]);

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
  const gallery = layout !== "list";
  /** Gallery ↑/↓: the card in the nearest row above/below, closest horizontally to the active one. */
  const verticalNeighbour = (dir: 1 | -1): number | undefined => {
    const from = document.getElementById(optionId(activeIndex));
    if (!from) return undefined;
    const r = from.getBoundingClientRect();
    const mid = r.left + r.width / 2;
    let best: { i: number; dy: number; dx: number } | undefined;
    for (let i = 0; i < flat.length; i++) {
      const b = document.getElementById(optionId(i))?.getBoundingClientRect();
      if (!b) continue;
      const dy = dir > 0 ? b.top - r.bottom : r.top - b.bottom;
      if (dy < -1) continue;
      const dx = Math.abs(b.left + b.width / 2 - mid);
      if (!best || dy < best.dy - 1 || (dy <= best.dy + 1 && dx < best.dx))
        best = { i, dy, dx };
    }
    return best?.i;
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
    const input = e.currentTarget;
    const caretAt = (pos: number) =>
      input.selectionStart === pos && input.selectionEnd === pos;
    if (
      gallery &&
      activeIndex >= 0 &&
      (e.key === "ArrowDown" || e.key === "ArrowUp")
    ) {
      e.preventDefault();
      const to = verticalNeighbour(e.key === "ArrowDown" ? 1 : -1);
      if (to !== undefined) move(to);
    } else if (
      gallery &&
      activeIndex >= 0 &&
      ((e.key === "ArrowRight" && caretAt(input.value.length)) ||
        (e.key === "ArrowLeft" && caretAt(0)))
    ) {
      e.preventDefault();
      move(activeIndex + (e.key === "ArrowRight" ? 1 : -1));
    } else if (e.key in step) {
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
  const wrapItems = (rows: ReactNode[]) =>
    gallery && rows.length ? (
      <div
        role="presentation"
        className={cx(s.grid, layout === "tiles" && s.tiles)}
      >
        {rows}
      </div>
    ) : (
      rows
    );
  const list =
    flat.length === 0 ? (
      (empty ?? <EmptyState size="sm">Brak wyników.</EmptyState>)
    ) : (
      <div
        ref={listRef}
        id={listId}
        // biome-ignore lint/a11y/useSemanticElements: ARIA listbox driven by the combobox input (aria-activedescendant)
        role="listbox"
        tabIndex={-1}
        aria-label={searchLabel}
        className={s.list}
        data-layout={layout}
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
                    {g.leading ? (
                      <span className={s.groupLeading} aria-hidden>
                        {g.leading}
                      </span>
                    ) : null}
                    <span id={headId} className={s.groupTitle}>
                      {g.title}
                    </span>
                    {g.aside ? (
                      <span className={s.groupAside}>{g.aside}</span>
                    ) : null}
                  </div>
                ) : null}
                {g.note ? <p className={s.groupNote}>{g.note}</p> : null}
                {wrapItems(
                  g.items.map((item) => {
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
                  }),
                )}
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
      className={cx(
        s.root,
        detail !== undefined && s.split,
        fill && s.fill,
        className,
      )}
      style={style}
    >
      <div className={s.finder}>
        {title !== undefined ? (
          <header className={s.head}>
            {icon ? <span className={s.icon}>{icon}</span> : null}
            <Title order={1} className={s.title}>
              {title}
            </Title>
            {count !== undefined ? (
              <span className={s.count}>{count}</span>
            ) : null}
          </header>
        ) : null}
        <div className={s.searchRow}>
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
          {searchAside ? (
            <div className={s.searchAside}>{searchAside}</div>
          ) : null}
        </div>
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
  /**
   * `row` (default): one compact line pair with a small icon. `media`: a taller row with a 44px picture
   * (pass the bare <img> or an icon as `leading`) and a two-line meta. `card`: a picture card for
   * `layout="gallery"`; `leading` (an <img>) fills it, title and meta sit on a scrim at the bottom, an icon
   * `leading` is centred as a placeholder. `tile`: a small card for `layout="tiles"`, without the meta.
   */
  variant?: "row" | "media" | "card" | "tile";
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
  variant = "row",
  title,
  meta,
  leading,
  trailing,
  className,
  ...props
}: FinderRowProps<C>) {
  const C: ElementType = component ?? "div";
  const tile = variant === "tile";
  if (variant === "card" || tile)
    return (
      <C {...props} className={cx(s.card, tile && s.tile, className)}>
        <span className={s.cardArt} aria-hidden>
          {leading}
        </span>
        <span className={s.cardText}>
          <span className={s.cardTitle}>{title}</span>
          {meta && !tile ? <span className={s.cardMeta}>{meta}</span> : null}
        </span>
        {trailing ? <span className={s.cardTrailing}>{trailing}</span> : null}
      </C>
    );
  return (
    <C
      {...props}
      className={cx(s.row, variant === "media" && s.media, className)}
    >
      {leading ? <span className={s.rowLeading}>{leading}</span> : null}
      <span className={s.rowText}>
        <span className={s.rowTitle}>{title}</span>
        {meta ? <span className={s.rowMeta}>{meta}</span> : null}
      </span>
      {trailing ? <span className={s.rowTrailing}>{trailing}</span> : null}
    </C>
  );
}
