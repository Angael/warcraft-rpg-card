/**
 * Why: `/wiki/przedmioty` as a finder (list + detail): search box, category filter chips and a list grouped by
 * category with a price · weight · damage meta line, so a player finds a sword and its price in seconds.
 * Desktop keeps the selected item open beside the list (`?id=`); phones open the entry page.
 * Filters live in the URL (`?q=`, `?kat=`) so Back and shared links keep them.
 * Use in: WikiKindPage for kind "item".
 * Keep out: generic kind browsing (WikiKindPage) and entry rendering (components/Entry).
 */
import { PanelCard } from "@/components/ui/PanelCard";
import { Title } from "@/components/ui/primitives";
import { TextInput } from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import type { HandbookEntry } from "@wrpg/handbook";
import { ArrowRight, Search } from "lucide-react";
import { useDeferredValue, useMemo } from "react";
import { Link, useSearchParams } from "react-router";
import {
  EntryContent,
  EntryLink,
  PageRef,
  itemMetaLine,
} from "../components/Entry";
import type { HandbookIndex } from "../lib/handbook";
import { KIND_LABELS, entryHref } from "../lib/kinds";
import { buildSearchDocs, search } from "../lib/search";
import { Crumbs } from "./WikiShared";
import s from "./wikiItems.module.css";

type ItemEntry = Extract<HandbookEntry, { kind: "item" }>;

const OTHER = "inne";
const categoryOf = (e: ItemEntry) => e.category?.trim() || OTHER;

export function WikiItemsPage({ hb }: { hb: HandbookIndex }) {
  const [params, setParams] = useSearchParams();
  const q = params.get("q") ?? "";
  const cat = params.get("kat") ?? "";
  const selectedId = params.get("id") ?? "";
  const wide = useMediaQuery("(min-width: 1024px)") ?? false;
  const deferredQ = useDeferredValue(q.trim());

  const setParam = (patch: Record<string, string | undefined>) =>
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
    );

  const all = useMemo(
    () =>
      (hb.byKind.get("item") ?? []).filter(
        (e): e is ItemEntry => e.kind === "item",
      ),
    [hb],
  );
  const docs = useMemo(() => buildSearchDocs(all, hb.aliases), [all, hb]);
  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    for (const e of all)
      counts.set(categoryOf(e), (counts.get(categoryOf(e)) ?? 0) + 1);
    return [...counts.entries()];
  }, [all]);

  const visible = useMemo(() => {
    const base = deferredQ
      ? search(docs, deferredQ, { limit: 500 }).map((h) => h.entry as ItemEntry)
      : all;
    return cat ? base.filter((e) => categoryOf(e) === cat) : base;
  }, [all, docs, deferredQ, cat]);

  const groups = useMemo(() => {
    if (deferredQ) return [{ category: "", items: visible }];
    const map = new Map<string, ItemEntry[]>();
    for (const e of visible) {
      const k = categoryOf(e);
      map.set(k, [...(map.get(k) ?? []), e]);
    }
    return [...map.entries()].map(([category, items]) => ({ category, items }));
  }, [visible, deferredQ]);

  const selected =
    (selectedId && hb.byId.get(selectedId)?.kind === "item"
      ? (hb.byId.get(selectedId) as ItemEntry)
      : undefined) ?? (wide ? visible[0] : undefined);

  const rowHref = (e: ItemEntry) => {
    if (!wide) return entryHref(e.id);
    const next = new URLSearchParams(params);
    next.set("id", e.id);
    return `?${next.toString()}`;
  };

  return (
    <div className={s.page}>
      <Crumbs items={[<span key="k">{KIND_LABELS.item}</span>]} />
      <div className={s.layout}>
        <div className={s.finder}>
          <header className={s.head}>
            <Title order={1} className={s.title}>
              {KIND_LABELS.item}
            </Title>
            <span className={s.total}>
              {visible.length} z {all.length}
            </span>
          </header>
          <TextInput
            type="search"
            size="md"
            placeholder="Szukaj: miecz, pancerz, racje…"
            aria-label="Szukaj przedmiotów"
            leftSection={<Search size={16} />}
            value={q}
            onChange={(e) =>
              setParam({ q: e.currentTarget.value, id: undefined })
            }
          />
          <div className={s.chips}>
            <button
              type="button"
              className={s.chip}
              aria-pressed={!cat}
              onClick={() => setParam({ kat: undefined, id: undefined })}
            >
              Wszystkie
            </button>
            {categories.map(([c, n]) => (
              <button
                key={c}
                type="button"
                className={s.chip}
                aria-pressed={cat === c}
                onClick={() =>
                  setParam({ kat: cat === c ? undefined : c, id: undefined })
                }
              >
                {c} <span className={s.chipCount}>{n}</span>
              </button>
            ))}
          </div>
          <div className={s.list}>
            {visible.length === 0 ? (
              <div className={s.empty}>Brak przedmiotów.</div>
            ) : (
              groups.map((g) => {
                const tables = [
                  ...new Set(g.items.map((e) => e.parentId).filter(Boolean)),
                ] as string[];
                return (
                  <section key={g.category || "wyniki"} className={s.group}>
                    {g.category ? (
                      <h2 className={s.groupTitle}>
                        <span>{g.category}</span>
                        {tables.length === 1 ? (
                          <EntryLink id={tables[0]!} className={s.groupTable}>
                            tabela
                          </EntryLink>
                        ) : null}
                      </h2>
                    ) : null}
                    <ul className={s.rows}>
                      {g.items.map((e) => {
                        const meta = itemMetaLine(e);
                        return (
                          <li key={e.id}>
                            <Link
                              to={rowHref(e)}
                              replace={wide}
                              preventScrollReset
                              className={s.row}
                              aria-current={
                                wide && selected?.id === e.id
                                  ? "page"
                                  : undefined
                              }
                            >
                              <span className={s.rowName}>{e.name}</span>
                              {meta ? (
                                <span className={s.rowMeta}>{meta}</span>
                              ) : deferredQ ? (
                                <span className={s.rowMeta}>
                                  {categoryOf(e)}
                                </span>
                              ) : null}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </section>
                );
              })
            )}
          </div>
        </div>
        {wide ? (
          <div className={s.detail}>
            {selected ? (
              <PanelCard padding="lg">
                <div className={s.detailHead}>
                  <span className={s.detailCat}>{categoryOf(selected)}</span>
                  <span className={s.grow} />
                  <PageRef entry={selected} />
                </div>
                <Title order={2} className={s.detailTitle}>
                  {selected.name}
                </Title>
                {selected.parentId && hb.byId.get(selected.parentId) ? (
                  <EntryLink id={selected.parentId} className={s.detailTable}>
                    z tabeli: {hb.byId.get(selected.parentId)!.name}
                  </EntryLink>
                ) : null}
                <div className={s.detailBody}>
                  <EntryContent entry={selected} />
                </div>
                <Link to={entryHref(selected.id)} className={s.open}>
                  Otwórz stronę przedmiotu <ArrowRight size={14} />
                </Link>
              </PanelCard>
            ) : (
              <div className={s.empty}>Wybierz przedmiot z listy.</div>
            )}
          </div>
        ) : null}
      </div>
    </div>
  );
}
