/**
 * Why: browse one entry kind (e.g. /wiki/zdolnosci), grouped by parent (school, class, race…) and, inside it,
 * by the entries' `group` sub-heading (keyword categories, creature sections), with an
 * in-page filter using the same ranking as quick find and a meta line per row (alchemy rows get their icon).
 * Every kind on the wiki home (all of BROWSE_KINDS) is a list + detail finder instead (WikiFinderPage, configured
 * in kindFinders.ts); this plain list only serves the helper kinds reachable by URL alone (path levels, path
 * options, talent tiers), whose entries mostly open inside their path or class anyway.
 * Use in: WikiRoutes (`/wiki/:kindSlug`).
 */
import { useDocumentTitle } from "@/lib/useDocumentTitle";
import { EmptyState, TextInput, Title } from "@/ui";
import type { WikiSummary } from "@wrpg/handbook/wikiManifest";
import { Search } from "lucide-react";
import {
  Fragment,
  startTransition,
  useDeferredValue,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useParams } from "react-router";
import {
  EntryFacts,
  EntryLink,
  EntryThumb,
  PageRef,
} from "../components/Entry";
import { WikiLoading, WikiNotFound } from "../components/EntryLoading";
import { KindIcon, kindGroup } from "../components/KindMarker";
import { entryMetaLine } from "../lib/entryMeta";
import { entryTitle, groupLabel, groupOf } from "../lib/handbook";
import { useKindSearch } from "../lib/kindSearch";
import { KIND_LABELS, kindFromSlug } from "../lib/kinds";
import { type ManifestIndex, useManifest } from "../lib/manifest";
import { buildSearchDocs, search } from "../lib/search";
import { WikiFinderPage } from "./WikiFinderPage";
import { Crumbs } from "./WikiShared";
import { KIND_FINDERS } from "./kindFinders";
import s from "./wiki.module.css";

/** Groups rendered in the first pass; the rest follow in a transition. */
const FIRST_GROUPS = 12;

interface Subgroup {
  key: string;
  title?: string;
  note?: string;
  items: WikiSummary[];
}

interface Group {
  key: string;
  parent?: WikiSummary;
  /** Heading for parentless groups (from `group`, or "Inne"). */
  title?: string;
  note?: string;
  subgroups: Subgroup[];
  count: number;
}

/** Parent → `group` sub-heading → entries, all in reading order. */
function groupEntries(hb: ManifestIndex, entries: WikiSummary[]): Group[] {
  const map = new Map<string, Group>();
  for (const e of entries) {
    const group = groupOf(e);
    const key = e.parentId ? `p:${e.parentId}` : group ? `g:${group}` : "";
    let g = map.get(key);
    if (!g) {
      const label = !e.parentId && group ? groupLabel(group) : undefined;
      g = {
        key,
        parent: e.parentId ? hb.byId.get(e.parentId) : undefined,
        title: label?.title,
        note: label?.note,
        subgroups: [],
        count: 0,
      };
      map.set(key, g);
    }
    const subKey = e.parentId ? (group ?? "") : "";
    let sub = g.subgroups.find((x) => x.key === subKey);
    if (!sub) {
      sub = { key: subKey, ...(subKey ? groupLabel(subKey) : {}), items: [] };
      g.subgroups.push(sub);
    }
    sub.items.push(e);
    g.count++;
  }
  const groups = [...map.values()];
  const loose = groups.find((g) => !g.parent && !g.title);
  if (loose && groups.length > 1) loose.title = "Inne";
  return groups;
}

export function WikiKindPage() {
  const { kindSlug } = useParams();
  const kind = kindFromSlug(kindSlug);
  const hb = useManifest();
  const [filter, setFilter] = useState("");
  const deferredFilter = useDeferredValue(filter.trim());
  // Finder kinds set their own title (the open entry).
  useDocumentTitle(
    kind ? KIND_LABELS[kind] : "Podręcznik",
    !(kind && KIND_FINDERS[kind]),
  );

  const finder = kind ? KIND_FINDERS[kind] : undefined;
  const shard = useKindSearch(finder ? undefined : kind, deferredFilter);
  const all = useMemo(
    () => (kind ? (hb.byKind.get(kind) ?? []) : []),
    [hb, kind],
  );
  const docs = useMemo(
    () => (shard.text ? buildSearchDocs(all, undefined, shard.text) : []),
    [all, shard.text],
  );
  const visible = useMemo(
    () =>
      deferredFilter && shard.text
        ? search(docs, deferredFilter, { limit: 400 }).map((h) => h.entry)
        : all,
    [all, docs, deferredFilter, shard.text],
  );
  const groups = useMemo<Group[]>(() => {
    if (deferredFilter)
      return [
        {
          key: "",
          subgroups: [{ key: "", items: visible }],
          count: visible.length,
        },
      ];
    return groupEntries(hb, visible);
  }, [hb, visible, deferredFilter]);

  const [allGroups, setAllGroups] = useState(false);
  // biome-ignore lint/correctness/useExhaustiveDependencies: restart progressive rendering per kind
  useEffect(() => {
    setAllGroups(false);
    const t = window.setTimeout(
      () => startTransition(() => setAllGroups(true)),
      0,
    );
    return () => window.clearTimeout(t);
  }, [kind]);
  const shownGroups = allGroups ? groups : groups.slice(0, FIRST_GROUPS);

  if (!kind) return <WikiNotFound what={kindSlug ?? ""} />;
  if (finder)
    return <WikiFinderPage key={kind} kind={kind} hb={hb} config={finder} />;

  const flat = groups.length === 1 && !groups[0]?.parent && !groups[0]?.title;
  return (
    <div className={s.page} data-kind-group={kindGroup(kind)}>
      <Crumbs items={[<span key="k">{KIND_LABELS[kind]}</span>]} />
      <header className={s.kindHeader}>
        <KindIcon kind={kind} size={20} className={s.kindHeaderIcon} />
        <Title order={1} className={s.kindTitle}>
          {KIND_LABELS[kind]}
        </Title>
        <span className={s.kindTotal}>
          {deferredFilter
            ? `${visible.length} z ${all.length}`
            : `${all.length} wpisów`}
        </span>
      </header>
      <div className={s.kindToolbar}>
        <TextInput
          className={s.kindFilter}
          type="search"
          placeholder={`Filtruj: ${KIND_LABELS[kind].toLocaleLowerCase("pl")}…`}
          aria-label="Filtruj wpisy"
          leftSection={<Search size={16} />}
          value={filter}
          onChange={(e) => setFilter(e.currentTarget.value)}
        />
      </div>
      {shard.pending || shard.retry ? (
        <WikiLoading retry={shard.retry} />
      ) : visible.length === 0 ? (
        <EmptyState>Brak wpisów.</EmptyState>
      ) : (
        <div className={s.groups} data-flat={flat || undefined}>
          {shownGroups.map((g, gi) => (
            <section key={g.key || `g${gi}`} className={s.group}>
              {g.parent || g.title ? (
                <h2 className={s.groupTitle}>
                  {g.parent ? (
                    <EntryLink id={g.parent.id}>
                      {entryTitle(hb, g.parent)}
                    </EntryLink>
                  ) : (
                    g.title
                  )}
                  <span className={s.groupCount}>{g.count}</span>
                </h2>
              ) : null}
              {g.note ? <p className={s.groupNote}>{g.note}</p> : null}
              {g.subgroups.map((sub) => (
                <Fragment key={sub.key}>
                  {sub.title ? (
                    <h3 className={s.subgroupTitle}>
                      {sub.title}
                      {sub.note ? (
                        <span className={s.subgroupNote}>{sub.note}</span>
                      ) : null}
                    </h3>
                  ) : null}
                  <ul className={s.entryList}>
                    {sub.items.map((e) => {
                      const meta = entryMetaLine(e, hb);
                      return (
                        <li key={e.id} className={s.entryRow}>
                          <div className={s.entryRowMain}>
                            <EntryThumb entry={e} size={22} />
                            <EntryLink id={e.id}>{entryTitle(hb, e)}</EntryLink>
                            <span className={s.listFacts}>
                              <EntryFacts entry={e} />
                              <PageRef entry={e} />
                            </span>
                          </div>
                          {meta ? (
                            <div className={s.entryRowMeta}>{meta}</div>
                          ) : null}
                        </li>
                      );
                    })}
                  </ul>
                </Fragment>
              ))}
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
