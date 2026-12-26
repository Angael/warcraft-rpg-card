/**
 * Why: `/wiki/<kind>` as a finder (list + detail) for kinds with lots of loosely related entries (abilities,
 * talents, creatures, items, races…), on the shared `Finder` shell: search with ↑/↓ virtual focus over a list with a
 * fixed per-kind order (groups › sub-groups › items, kindFinders.ts); no filter/sort controls: search narrows it,
 * and also matches group headers and row meta ("wojownik", "krąg iii"). Groups stay while searching, best hit first.
 * Desktop keeps the selected entry open beside the list as the full entry (EntryPane): the main way to read these
 * kinds there, entry pages redirect here. ↑/↓, clicks and Enter only select (no navigation): the row highlight is
 * instant, the pane renders deferred (held keys skip the entries in between), `?id=` follows once the keys rest.
 * Kinds with pictures can switch between picture cards and rows (ListViewSwitch), remembered per kind.
 * Phones open the entry page (tap or Enter). Query and selection live in the URL so Back and shared links keep them.
 * Use in: WikiKindPage, for kinds listed in KIND_FINDERS (mount with `key={kind}`).
 * Keep out: per-kind order and grouping definitions (kindFinders.ts), entry rendering (components/Entry).
 */
import { useDocumentTitle } from "@/lib/useDocumentTitle";
import { useMediaQuery } from "@/lib/useMediaQuery";
import { EmptyState, Finder, type FinderGroup, FinderRow } from "@/ui";
import type { EntryKind } from "@wrpg/handbook";
import {
  startTransition,
  useDeferredValue,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  useTransition,
} from "react";
import {
  Link,
  Navigate,
  useLocation,
  useNavigate,
  useSearchParams,
} from "react-router";
import { EntryLink, EntryThumb } from "../components/Entry";
import { Highlighted } from "../components/Highlighted";
import { KindIcon, kindGroup } from "../components/KindMarker";
import { ListViewSwitch } from "../components/ListViewSwitch";
import { entryThumbSrc } from "../lib/alchemyImages";
import { entryTitle, firstImage, schoolEmblem } from "../lib/handbook";
import { KIND_LABELS, entryHref } from "../lib/kinds";
import {
  LIST_VIEWS,
  type ListView,
  readListView,
  saveListView,
} from "../lib/listViewPreference";
import { recordRecentEntry } from "../lib/recentEntries";
import { buildSearchDocs, normalize, search } from "../lib/search";
import type { WikiIndex } from "../lib/wikiIndex";
import type { WikiSummary } from "../lib/wikiSummary";
import { EntryPane } from "./WikiEntryPage";
import { Crumbs } from "./WikiShared";
import {
  FINDER_MIN_WIDTH,
  type FinderLevelDef,
  type KindFinderConfig,
  byName,
  finderHref,
} from "./kindFinders";
import s from "./wikiFinder.module.css";

/** An entry counts as "visited" (recents) once it stays selected this long, so ↑/↓ doesn't flood the list. */
const RECENT_AFTER_MS = 1200;
/** The URL follows the selection once ↑/↓ rests this long: held keys don't churn the router/history. */
const URL_AFTER_MS = 250;

const ROW_VARIANTS = {
  gallery: "card",
  tiles: "tile",
  media: "media",
  list: "row",
} as const satisfies Record<ListView, string>;
const ICON_SIZES: Record<ListView, number> = {
  gallery: 36,
  tiles: 28,
  media: 20,
  list: 16,
};

const entryKey = (e: WikiSummary) => e.id;

export function WikiFinderPage({
  kind,
  hb,
  config,
}: {
  kind: EntryKind;
  hb: WikiIndex;
  config: KindFinderConfig;
}) {
  const [params, setParams] = useSearchParams();
  const navigate = useNavigate();
  const { hash } = useLocation();
  const wide = useMediaQuery(FINDER_MIN_WIDTH);
  const q = params.get("q") ?? "";
  const searchQ = q.trim();
  const [pending, startQueryTransition] = useTransition();
  const urlId = params.get("id") ?? "";

  // Selection runs ahead of the URL: the list highlight is urgent, the pane follows deferred (held ↑/↓ skip the
  // panes in between) and the URL catches up when the keys rest. An `?id=` arriving from outside (Back, a link)
  // is adopted; our own late writes are not, so they never pull the selection back.
  const [pickedId, setPickedId] = useState(urlId);
  const [seenUrlId, setSeenUrlId] = useState(urlId);
  const sentId = useRef(urlId);
  if (urlId !== seenUrlId) {
    setSeenUrlId(urlId);
    if (urlId !== sentId.current) {
      sentId.current = urlId;
      setPickedId(urlId);
    }
  }
  const urlTimer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(urlTimer.current), []);

  const setParam = (
    patch: Record<string, string | undefined>,
    start: (fn: () => void) => void = startQueryTransition,
  ) =>
    start(() =>
      setParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          for (const [k, v] of Object.entries(patch)) {
            if (v) next.set(k, v);
            else next.delete(k);
          }
          return next;
        },
        { replace: true, preventScrollReset: true },
      ),
    );

  const all = useMemo(() => hb.byKind.get(kind) ?? [], [hb, kind]);
  const searching = Boolean(searchQ);
  // Search also sees each entry's group headers and meta line, standing in for filters ("kapłan", "krąg ii").
  const docs = useMemo(
    () =>
      (searching ? buildSearchDocs(all, undefined, hb.searchText) : []).map(
        (d) => {
          const context = [
            ...config.levels.map(
              (l) => l.headOf(l.keyOf(d.entry, hb), hb).title,
            ),
            config.meta(d.entry, hb),
          ].join(" ");
          return { ...d, text: `${d.text} ${normalize(context)}` };
        },
      ),
    [all, hb, config, searching],
  );

  const bookIndex = useMemo(() => new Map(all.map((e, i) => [e.id, i])), [all]);
  const visible = useMemo(() => {
    if (searchQ)
      return search(docs, searchQ, { limit: all.length }).map((h) => h.entry);
    const sortItems = config.sortItems ?? byName;
    return [...all].sort((x, y) => sortItems(x, y, hb));
  }, [all, docs, searchQ, config, hb]);

  const groups = useMemo<FinderGroup<WikiSummary>[]>(() => {
    const [outer, inner] = config.levels;
    if (!outer) return [{ key: "all", items: visible }];
    const head = (level: FinderLevelDef, key: string, items: WikiSummary[]) => {
      const h = level.headOf(key, hb);
      const linkId = h.linkId ?? level.linkOfItems?.(items);
      return {
        title: linkId ? (
          <EntryLink id={linkId} className={s.groupLink}>
            {h.title}
          </EntryLink>
        ) : (
          h.title
        ),
        leading: h.emblem ? (
          <img
            src={h.emblem.src}
            width={h.emblem.width}
            height={h.emblem.height}
            alt=""
            decoding="async"
          />
        ) : undefined,
        note: h.note,
        aside: items.length,
      };
    };
    const out: FinderGroup<WikiSummary>[] = [];
    for (const [key, items] of bucket(
      visible,
      outer,
      hb,
      searchQ ? undefined : bookIndex,
    )) {
      if (!inner) {
        out.push({ key: `g:${key}`, items, ...head(outer, key, items) });
        continue;
      }
      out.push({ key: `g:${key}`, items: [], ...head(outer, key, items) });
      for (const [sub, subItems] of bucket(
        items,
        inner,
        hb,
        searchQ ? undefined : bookIndex,
      ))
        out.push({
          key: `g:${key}:${sub}`,
          level: 2,
          items: subItems,
          ...head(inner, sub, subItems),
        });
    }
    return out;
  }, [visible, config, hb, searchQ, bookIndex]);

  const pickRaw = pickedId ? hb.byId.get(pickedId) : undefined;
  const picked = pickRaw?.kind === kind ? pickRaw : undefined;
  const selected =
    picked ?? (wide ? groups.find((g) => g.items.length)?.items[0] : undefined);
  // Defer the whole pane so the previous article stays mounted until its replacement is ready.
  // Keep the anchor with its entry when following a link to a specific path level.
  const id = wide ? selected?.id : undefined;
  const pane = useMemo(
    () =>
      id ? (
        <EntryPane
          key={id}
          id={id}
          anchor={hash ? decodeURIComponent(hash.slice(1)) : ""}
        />
      ) : null,
    [id, hash],
  );
  const detail = useDeferredValue(pane);
  const label = KIND_LABELS[kind];
  const views = config.views ?? LIST_VIEWS;
  const [view, setView] = useState<ListView>(
    () => (config.view && readListView(kind, views)) ?? config.view ?? "list",
  );
  const changeView = (next: ListView) => {
    setView(next);
    saveListView(kind, next);
  };
  useDocumentTitle(wide && picked ? picked.name : label);

  const select = (e: WikiSummary) => {
    setPickedId(e.id);
    window.clearTimeout(urlTimer.current);
    urlTimer.current = window.setTimeout(() => {
      sentId.current = e.id;
      // Its own (unwatched) transition: the list must not dim as "pending" for a selection.
      setParam({ id: e.id }, startTransition);
    }, URL_AFTER_MS);
  };

  // URL navigation (including Quick Find) bypasses the finder's keyboard scrolling.
  const pageRef = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (!wide || !urlId || pickedId !== urlId) return;
    const list =
      pageRef.current?.querySelector<HTMLElement>('[role="listbox"]');
    const row = list?.querySelector<HTMLElement>('[aria-current="page"]');
    if (!list || !row) return;
    const bounds = list.getBoundingClientRect();
    const item = row.getBoundingClientRect();
    if (item.top < bounds.top || item.bottom > bounds.bottom) {
      list.scrollTop +=
        item.top - bounds.top - (list.clientHeight - item.height) / 2;
    }
  }, [wide, urlId, pickedId]);

  useEffect(() => {
    if (!picked || !wide) return;
    const t = window.setTimeout(
      () =>
        recordRecentEntry({
          id: picked.id,
          name: picked.name,
          kind: picked.kind,
        }),
      RECENT_AFTER_MS,
    );
    return () => window.clearTimeout(t);
  }, [picked, wide]);

  // A desktop link (`?id=`) opened on a phone: show the entry page.
  if (!wide && picked) return <Navigate replace to={entryHref(picked.id)} />;

  // Desktop rows are links only for Ctrl/middle-click (new tab); a plain click selects in place.
  const rowHref = (e: WikiSummary) =>
    wide ? finderHref(kind, e.id) : entryHref(e.id);

  return (
    <div ref={pageRef} className={s.page} data-kind-group={kindGroup(kind)}>
      <Crumbs showMarkdown={!id} items={[<span key="k">{label}</span>]} />
      <Finder
        key={kind}
        title={label}
        icon={<KindIcon kind={kind} size={20} />}
        count={
          visible.length === all.length
            ? `${all.length}`
            : `${visible.length} z ${all.length}`
        }
        query={q}
        onQueryChange={(value) => {
          window.clearTimeout(urlTimer.current);
          sentId.current = "";
          setPickedId("");
          setParam({ q: value, id: undefined });
        }}
        pending={pending}
        searchLabel={`Szukaj: ${label.toLocaleLowerCase("pl")}`}
        placeholder={config.placeholder}
        filters={
          config.view ? (
            <ListViewSwitch value={view} views={views} onChange={changeView} />
          ) : undefined
        }
        groups={groups}
        getKey={entryKey}
        selectedKey={wide ? selected?.id : undefined}
        onActiveChange={wide ? select : undefined}
        selectInPlace={wide}
        onActivate={(e) => navigate(entryHref(e.id))}
        empty={<EmptyState size="sm">Brak wpisów.</EmptyState>}
        revealKey={view}
        layout={view === "gallery" || view === "tiles" ? view : "list"}
        renderItem={(e, option) => (
          <FinderRow
            {...option}
            component={Link}
            to={rowHref(e)}
            variant={ROW_VARIANTS[view]}
            aria-current={wide && selected?.id === e.id ? "page" : undefined}
            leading={rowPicture(e, hb, view)}
            title={<Highlighted text={entryTitle(hb, e)} query={searchQ} />}
            meta={config.meta(e, hb)}
          />
        )}
        detail={
          wide
            ? (detail ?? <EmptyState>Wybierz wpis z listy.</EmptyState>)
            : undefined
        }
      />
    </div>
  );
}

/**
 * A row's picture for the kind's view: the small thumb in lists, the bare picture (sized by the Finder) in media
 * rows and cards, the kind icon standing in where an entry has none (so media rows and cards stay aligned).
 */
function rowPicture(e: WikiSummary, hb: WikiIndex, view: ListView) {
  const src = entryThumbSrc(e) ?? crestSrc(e, hb, view);
  if (view === "list")
    return src ? <EntryThumb entry={e} size={22} /> : undefined;
  if (!src) return <KindIcon kind={e.kind} size={ICON_SIZES[view]} />;
  const art = firstImage(e);
  return (
    <img
      src={src}
      alt=""
      loading="eager"
      decoding="async"
      width={art?.src === src ? art.width : undefined}
      height={art?.src === src ? art.height : undefined}
    />
  );
}

/** Class schools have no picture of their own: their class's crest (compact rows leave it to the group head). */
const crestSrc = (e: WikiSummary, hb: WikiIndex, view: ListView) =>
  view === "list" ? undefined : schoolEmblem(hb, e)?.image.src;

/**
 * Split `items` by a level's key, keeping item order. With a query (`bookIndex` unset) groups keep first-appearance
 * order, so the group holding the best hit comes first; without one they follow the level's `sort`, ties and
 * the default falling back to book order (the group's earliest entry in the handbook).
 */
function bucket(
  items: WikiSummary[],
  level: FinderLevelDef,
  hb: WikiIndex,
  bookIndex: Map<string, number> | undefined,
): [string, WikiSummary[]][] {
  const map = new Map<string, WikiSummary[]>();
  for (const e of items) {
    const k = level.keyOf(e, hb);
    const list = map.get(k);
    if (list) list.push(e);
    else map.set(k, [e]);
  }
  const out = [...map];
  if (!bookIndex) return out;
  const first = new Map(
    out.map(([k, list]) => [
      k,
      Math.min(...list.map((e) => bookIndex.get(e.id) ?? 0)),
    ]),
  );
  return out.sort(
    ([a], [b]) =>
      (level.sort?.(a, b, hb) ?? 0) || first.get(a)! - first.get(b)!,
  );
}
