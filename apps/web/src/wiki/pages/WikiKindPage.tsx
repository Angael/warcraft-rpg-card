/**
 * Why: browse one entry kind (e.g. /wiki/zdolnosci), grouped by parent (school, class, race…), with an
 * in-page filter using the same ranking as quick find and a meta line per row (alchemy rows get their icon).
 * Big kinds (≈2000 abilities) render the first groups at once and the rest in a transition, so opening the
 * page never blocks the click. Items get their own finder (WikiItemsPage).
 * Use in: WikiRoutes (`/wiki/:kindSlug`).
 */
import { TextInput, Title } from "@mantine/core";
import type { HandbookEntry } from "@wrpg/handbook";
import { Search } from "lucide-react";
import {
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
import { KindIcon, kindGroup } from "../components/KindMarker";
import { entryMetaLine } from "../lib/entryMeta";
import { entryTitle } from "../lib/handbook";
import { KIND_LABELS, kindFromSlug } from "../lib/kinds";
import { useHandbook } from "../lib/loadHandbook";
import { buildSearchDocs, search } from "../lib/search";
import { WikiItemsPage } from "./WikiItemsPage";
import { Crumbs, WikiLoading, WikiNotFound } from "./WikiShared";
import s from "./wiki.module.css";

/** Groups rendered in the first pass; the rest follow in a transition. */
const FIRST_GROUPS = 12;

interface Group {
  parent?: HandbookEntry;
  items: HandbookEntry[];
}

export function WikiKindPage() {
  const { kindSlug } = useParams();
  const kind = kindFromSlug(kindSlug);
  const hb = useHandbook();
  const [filter, setFilter] = useState("");
  const deferredFilter = useDeferredValue(filter.trim());

  const all = useMemo(
    () => (hb && kind ? (hb.byKind.get(kind) ?? []) : []),
    [hb, kind],
  );
  const docs = useMemo(() => buildSearchDocs(all, hb?.aliases), [all, hb]);
  const visible = useMemo(
    () =>
      deferredFilter
        ? search(docs, deferredFilter, { limit: 400 }).map((h) => h.entry)
        : all,
    [all, docs, deferredFilter],
  );
  const groups = useMemo<Group[]>(() => {
    if (!hb) return [];
    if (deferredFilter) return [{ items: visible }];
    const map = new Map<string, Group>();
    for (const e of visible) {
      const key = e.parentId ?? "";
      let g = map.get(key);
      if (!g) {
        g = {
          parent: e.parentId ? hb.byId.get(e.parentId) : undefined,
          items: [],
        };
        map.set(key, g);
      }
      g.items.push(e);
    }
    return [...map.values()];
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
  if (!hb) return <WikiLoading />;
  if (kind === "item") return <WikiItemsPage hb={hb} />;

  const flat = groups.length === 1 && !groups[0]?.parent;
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
          size="md"
          radius="md"
          placeholder={`Filtruj: ${KIND_LABELS[kind].toLocaleLowerCase("pl")}…`}
          aria-label="Filtruj wpisy"
          leftSection={<Search size={16} />}
          value={filter}
          onChange={(e) => setFilter(e.currentTarget.value)}
        />
      </div>
      {visible.length === 0 ? (
        <div className={s.empty}>Brak wpisów.</div>
      ) : (
        <div className={s.groups} data-flat={flat || undefined}>
          {shownGroups.map((g, gi) => (
            <section key={g.parent?.id ?? `g${gi}`} className={s.group}>
              {g.parent ? (
                <h2 className={s.groupTitle}>
                  <EntryLink id={g.parent.id}>
                    {entryTitle(hb, g.parent)}
                  </EntryLink>
                  <span className={s.groupCount}>{g.items.length}</span>
                </h2>
              ) : null}
              <ul className={s.entryList}>
                {g.items.map((e) => {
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
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
