/**
 * Why: `/wiki/<kind>` as a finder (list + detail) for kinds with lots of loosely related entries (abilities,
 * talents, creatures, items, races…), on the shared `Finder` shell: search with ↑/↓ virtual focus, per-kind select
 * filters and group-by (kindFinders.ts), grouped results that keep their groups while searching (best hit first).
 * Desktop keeps the selected entry open beside the list (`?id=`, follows ↑/↓) as the full entry (EntryPane):
 * this is the main way to read these kinds there, entry pages redirect here. Phones open the entry page.
 * Search, filters and grouping live in the URL so Back and shared links keep them. Every URL update runs in a
 * transition (the Finder does it for the query), so typing, ↑/↓ and filter changes never wait on the re-render.
 * Use in: WikiKindPage, for kinds listed in KIND_FINDERS (mount with `key={kind}`).
 * Keep out: per-kind filter/grouping definitions (kindFinders.ts), entry rendering (components/Entry).
 */
import { useDocumentTitle } from "@/lib/useDocumentTitle";
import { useMediaQuery } from "@/lib/useMediaQuery";
import {
  EmptyState,
  Finder,
  type FinderGroup,
  FinderRow,
  Select,
  type SelectOption,
} from "@/ui";
import type { EntryKind, HandbookEntry } from "@wrpg/handbook";
import { ListTree } from "lucide-react";
import { useEffect, useMemo, useTransition } from "react";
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
import { entryImage } from "../lib/alchemyImages";
import { type HandbookIndex, entryTitle } from "../lib/handbook";
import { KIND_LABELS, entryHref } from "../lib/kinds";
import { recordRecentEntry } from "../lib/recentEntries";
import { buildSearchDocs, search } from "../lib/search";
import { EntryPane } from "./WikiEntryPage";
import { Crumbs } from "./WikiShared";
import {
  FINDER_MIN_WIDTH,
  type FinderGroupingDef,
  type KindFinderConfig,
  NO_GROUPING,
} from "./kindFinders";
import w from "./wiki.module.css";
import s from "./wikiFinder.module.css";

/** An entry counts as "visited" (recents) once it stays selected this long, so ↑/↓ doesn't flood the list. */
const RECENT_AFTER_MS = 1200;

const entryKey = (e: HandbookEntry) => e.id;

export function WikiFinderPage({
  kind,
  hb,
  config,
}: {
  kind: EntryKind;
  hb: HandbookIndex;
  config: KindFinderConfig;
}) {
  const [params, setParams] = useSearchParams();
  const navigate = useNavigate();
  const { hash } = useLocation();
  const wide = useMediaQuery(FINDER_MIN_WIDTH);
  const q = params.get("q") ?? "";
  const searchQ = q.trim();
  const [pending, startTransition] = useTransition();
  const selectedId = params.get("id") ?? "";

  const groupingOptions = useMemo(
    () =>
      config.groupings.length
        ? [
            ...config.groupings.map((g) => ({
              value: g.value,
              label: g.label,
            })),
            { value: NO_GROUPING, label: "Bez grupowania" },
          ]
        : [],
    [config],
  );
  const rawGrouping = params.get("grupuj");
  const groupingValue =
    groupingOptions.find((g) => g.value === rawGrouping)?.value ??
    groupingOptions[0]?.value ??
    NO_GROUPING;
  const grouping: FinderGroupingDef | undefined = config.groupings.find(
    (g) => g.value === groupingValue,
  );

  const setParam = (patch: Record<string, string | undefined>) =>
    startTransition(() =>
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
  const docs = useMemo(() => buildSearchDocs(all, hb.aliases), [all, hb]);

  // Values per entry for each filter, computed once per kind.
  const filterValues = useMemo(
    () =>
      config.filters.map(
        (f) => new Map(all.map((e) => [e.id, f.valuesOf(e, hb)])),
      ),
    [all, config, hb],
  );
  const filterOptions = useMemo<SelectOption[][]>(
    () =>
      config.filters.map((f, i) => {
        const counts = new Map<string, number>();
        for (const vs of filterValues[i]!.values())
          for (const v of vs) counts.set(v, (counts.get(v) ?? 0) + 1);
        const values = [...counts.keys()];
        if (f.sort) values.sort((a, b) => f.sort!(a, b, hb));
        return [
          { value: "", label: "Wszystkie" },
          ...values.map((v) => ({
            value: v || "-",
            label: f.labelOf ? f.labelOf(v, hb) : v,
            count: counts.get(v),
          })),
        ];
      }),
    [config, filterValues, hb],
  );
  // "-" stands for the empty value in the URL (e.g. "Bez kręgu").
  const active = config.filters.map((f) => {
    const raw = params.get(f.param) ?? "";
    return raw === "-" ? { set: true, value: "" } : { set: !!raw, value: raw };
  });
  const activeKey = active.map((a) => `${a.set}:${a.value}`).join("|");

  // biome-ignore lint/correctness/useExhaustiveDependencies: `active` is captured through activeKey
  const visible = useMemo(() => {
    const base = searchQ
      ? search(docs, searchQ, { limit: all.length }).map((h) => h.entry)
      : all;
    return base.filter((e) =>
      active.every(
        (a, i) => !a.set || filterValues[i]!.get(e.id)?.includes(a.value),
      ),
    );
  }, [all, docs, searchQ, activeKey, filterValues]);

  // Map insertion order = first appearance, so with a query the group holding the best hit comes first.
  const groups = useMemo<FinderGroup<HandbookEntry>[]>(() => {
    if (!grouping) return [{ key: "all", items: visible }];
    const map = new Map<string, HandbookEntry[]>();
    for (const e of visible) {
      const k = grouping.keyOf(e, hb);
      const list = map.get(k);
      if (list) list.push(e);
      else map.set(k, [e]);
    }
    const keys = [...map.keys()];
    if (grouping.sort && !searchQ)
      keys.sort((a, b) => grouping.sort!(a, b, hb));
    return keys.map((key) => {
      const items = map.get(key)!;
      const head = grouping.headOf(key, hb);
      const linkId = head.linkId ?? grouping.linkOfItems?.(items);
      return {
        key: `g:${key}`,
        title: linkId ? (
          <EntryLink id={linkId} className={s.groupLink}>
            {head.title}
          </EntryLink>
        ) : (
          head.title
        ),
        note: head.note,
        aside: items.length,
        items,
      };
    });
  }, [visible, grouping, hb, searchQ]);

  const fromUrlRaw = selectedId ? hb.byId.get(selectedId) : undefined;
  const fromUrl = fromUrlRaw?.kind === kind ? fromUrlRaw : undefined;
  const selected = fromUrl ?? (wide ? groups[0]?.items[0] : undefined);
  const label = KIND_LABELS[kind];
  useDocumentTitle(wide && fromUrl ? fromUrl.name : label);

  // New entry in the pane: back to its top (or to the #anchor, e.g. a path level), and count it as visited.
  const anchor = hash ? decodeURIComponent(hash.slice(1)) : "";
  const shownId = wide ? selected?.id : undefined;
  useEffect(() => {
    if (!shownId) return;
    const frame = requestAnimationFrame(() => {
      const el = anchor ? document.getElementById(anchor) : null;
      if (!el) {
        if (window.scrollY > 0) window.scrollTo({ top: 0 });
        return;
      }
      el.scrollIntoView({ block: "start" });
      el.classList.add(w.flash);
      window.setTimeout(() => el.classList.remove(w.flash), 1600);
    });
    return () => cancelAnimationFrame(frame);
  }, [shownId, anchor]);
  useEffect(() => {
    if (!fromUrl || !wide) return;
    const t = window.setTimeout(
      () =>
        recordRecentEntry({
          id: fromUrl.id,
          name: fromUrl.name,
          kind: fromUrl.kind,
        }),
      RECENT_AFTER_MS,
    );
    return () => window.clearTimeout(t);
  }, [fromUrl, wide]);

  // A desktop link (`?id=`) opened on a phone: show the entry page.
  if (!wide && fromUrl) return <Navigate replace to={entryHref(fromUrl.id)} />;

  const rowHref = (e: HandbookEntry) => {
    if (!wide) return entryHref(e.id);
    const next = new URLSearchParams(params);
    next.set("id", e.id);
    return `?${next.toString()}`;
  };

  return (
    <div className={s.page} data-kind-group={kindGroup(kind)}>
      <Crumbs items={[<span key="k">{label}</span>]} />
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
        onQueryChange={(value) => setParam({ q: value, id: undefined })}
        pending={pending}
        searchLabel={`Szukaj: ${label.toLocaleLowerCase("pl")}`}
        placeholder={config.placeholder}
        filters={
          config.filters.length || groupingOptions.length ? (
            <>
              {config.filters.map((f, i) => (
                <Select
                  key={f.param}
                  aria-label={f.label}
                  leftSection={`${f.label}:`}
                  size="sm"
                  options={filterOptions[i]!}
                  value={params.get(f.param) ?? ""}
                  active={active[i]!.set}
                  onChange={(v) => setParam({ [f.param]: v, id: undefined })}
                />
              ))}
              {groupingOptions.length ? (
                <Select
                  aria-label="Grupuj"
                  leftSection={<ListTree size={14} />}
                  size="sm"
                  options={groupingOptions}
                  value={groupingValue}
                  onChange={(v) =>
                    setParam({
                      grupuj: v === groupingOptions[0]!.value ? undefined : v,
                    })
                  }
                />
              ) : null}
            </>
          ) : undefined
        }
        groups={groups}
        getKey={entryKey}
        selectedKey={wide ? selected?.id : undefined}
        onActiveChange={(e) => {
          if (wide) setParam({ id: e.id });
        }}
        onActivate={(e) => navigate(entryHref(e.id))}
        empty={<EmptyState size="sm">Brak wpisów.</EmptyState>}
        renderItem={(e, option) => (
          <FinderRow
            {...option}
            component={Link}
            to={rowHref(e)}
            replace={wide}
            preventScrollReset
            aria-current={wide && selected?.id === e.id ? "page" : undefined}
            leading={
              entryImage(e) ? <EntryThumb entry={e} size={22} /> : undefined
            }
            title={<Highlighted text={entryTitle(hb, e)} query={searchQ} />}
            meta={config.meta(e, hb, grouping?.value ?? "")}
          />
        )}
        detail={
          wide ? (
            selected ? (
              <EntryPane key={selected.id} entry={selected} hb={hb} />
            ) : (
              <EmptyState>Wybierz wpis z listy.</EmptyState>
            )
          ) : undefined
        }
      />
    </div>
  );
}
