/**
 * Why: single handbook entry page: breadcrumb, badges, stat card, text without duplicated stats, tables,
 * creature stat block, structured children (path → levels with options inline, school → abilities by Krąg,
 * talent tier → talents), "Powiązane" chips, prev/next siblings and "Wspomniane w" back-references.
 * pathLevel ids render as their path page anchored at the level.
 * Use in: WikiRoutes (`/wiki/wpis/:entryId`).
 */
import { PanelCard } from "@/components/ui/PanelCard";
import { Badge, Title } from "@mantine/core";
import type { HandbookEntry } from "@wrpg/handbook";
import { useEffect, useMemo } from "react";
import { Link, useLocation, useParams } from "react-router";
import {
  EntryBody,
  EntryContent,
  EntryFacts,
  EntryLink,
  ItemStats,
  KindBadge,
  PageRef,
  RichText,
  StatCard,
  fieldsOf,
} from "../components/Entry";
import {
  type HandbookIndex,
  backrefs,
  breadcrumb,
  entryContext,
  entryTitle,
  roman,
} from "../lib/handbook";
import { KIND_LABELS, entryHref, kindHref } from "../lib/kinds";
import { useHandbook } from "../lib/loadHandbook";
import { recordRecentEntry } from "../lib/recentEntries";
import { Crumbs, WikiLoading, WikiNotFound } from "./WikiShared";
import s from "./wiki.module.css";

/** Compact card for an ability / talent / path option inside a parent page. */
function EntryCard({ entry, full }: { entry: HandbookEntry; full?: boolean }) {
  const fields = entry.kind === "item" ? undefined : fieldsOf(entry);
  return (
    <div className={s.childCard} id={entry.id}>
      <div className={s.cardHead}>
        <EntryLink id={entry.id} className={s.childName} />
        <span className={s.grow} />
        <EntryFacts entry={entry} />
      </div>
      {fields ? <StatCard fields={fields} compact /> : null}
      {entry.kind === "item" ? <ItemStats entry={entry} compact /> : null}
      <EntryBody
        entry={entry}
        maxChars={full ? undefined : 420}
        className={s.childText}
      />
    </div>
  );
}

/** Item category + a way back to the table it comes from. */
function ItemHeadLine({
  hb,
  entry,
}: {
  hb: HandbookIndex;
  entry: Extract<HandbookEntry, { kind: "item" }>;
}) {
  const table = entry.parentId ? hb.byId.get(entry.parentId) : undefined;
  if (!entry.category && !table) return null;
  return (
    <div className={s.itemHead}>
      {entry.category ? (
        <Link
          className={s.itemCategory}
          to={`${kindHref("item")}?kat=${encodeURIComponent(entry.category)}`}
        >
          {entry.category}
        </Link>
      ) : null}
      {table ? (
        <EntryLink id={table.id} className={s.itemTable}>
          ← {entryTitle(hb, table)}
        </EntryLink>
      ) : null}
    </div>
  );
}

function PathLevels({ hb, path }: { hb: HandbookIndex; path: HandbookEntry }) {
  const levels = (hb.children.get(path.id) ?? [])
    .filter(
      (c): c is Extract<HandbookEntry, { kind: "pathLevel" }> =>
        c.kind === "pathLevel",
    )
    .sort((a, b) => a.level - b.level);
  return (
    <section className={s.children}>
      <h2>Poziomy ścieżki</h2>
      {levels.map((lvl) => (
        <section key={lvl.id} className={s.level} id={`poziom-${lvl.level}`}>
          <header className={s.levelHead}>
            <span className={s.levelNum}>{lvl.level}</span>
            <h3>{lvl.name}</h3>
            {lvl.choose ? (
              <Badge size="sm" radius="sm" color="orange">
                Wybierz {lvl.choose}
              </Badge>
            ) : (
              <Badge size="sm" radius="sm" variant="light" color="teal">
                Otrzymujesz
              </Badge>
            )}
            <span className={s.grow} />
            <PageRef entry={lvl} />
          </header>
          {lvl.text ? (
            <RichText text={lvl.text} refs={lvl.refs} selfId={lvl.id} />
          ) : null}
          <div className={s.childGrid}>
            {(hb.children.get(lvl.id) ?? []).map((o) => (
              <EntryCard key={o.id} entry={o} full />
            ))}
          </div>
        </section>
      ))}
    </section>
  );
}

function SchoolAbilities({ list }: { list: HandbookEntry[] }) {
  const map = new Map<number, HandbookEntry[]>();
  for (const a of list) {
    const c = a.kind === "ability" ? (a.circle ?? 0) : 0;
    map.set(c, [...(map.get(c) ?? []), a]);
  }
  const groups = [...map.entries()].sort((a, b) => a[0] - b[0]);
  return (
    <>
      {groups.map(([circle, items]) => (
        <section key={circle} className={s.children}>
          <h2>
            {circle ? `Krąg ${roman(circle)}` : "Zdolności"}{" "}
            <span className={s.aside}>· {items.length}</span>
          </h2>
          <div className={s.childGrid}>
            {items.map((a) => (
              <EntryCard key={a.id} entry={a} />
            ))}
          </div>
        </section>
      ))}
    </>
  );
}

function GenericChildren({
  hb,
  entry,
}: {
  hb: HandbookIndex;
  entry: HandbookEntry;
}) {
  const map = new Map<HandbookEntry["kind"], HandbookEntry[]>();
  for (const c of hb.children.get(entry.id) ?? []) {
    // A table's items are already linked from its rows.
    if (entry.kind === "table" && c.kind === "item") continue;
    map.set(c.kind, [...(map.get(c.kind) ?? []), c]);
  }
  return (
    <>
      {[...map.entries()].map(([kind, list]) => (
        <section key={kind} className={s.children}>
          <h2>{KIND_LABELS[kind]}</h2>
          <div className={s.childGrid}>
            {list.map((c) =>
              c.kind === "talentTier" || c.kind === "classPath" ? (
                <div key={c.id} className={s.childCard}>
                  <div className={s.cardHead}>
                    <Link className={s.childName} to={entryHref(c.id)}>
                      {c.kind === "talentTier"
                        ? `Talenty, poziom ${c.level}`
                        : c.name}
                    </Link>
                    <span className={s.grow} />
                    <PageRef entry={c} />
                  </div>
                  <div className={s.chips}>
                    {(hb.children.get(c.id) ?? [])
                      .filter((x) => x.kind !== "pathLevel")
                      .map((g) => (
                        <EntryLink key={g.id} id={g.id} className={s.chip} />
                      ))}
                  </div>
                </div>
              ) : (
                <EntryCard key={c.id} entry={c} />
              ),
            )}
          </div>
        </section>
      ))}
    </>
  );
}

function Related({ hb, entry }: { hb: HandbookIndex; entry: HandbookEntry }) {
  const parent = entry.parentId ? hb.byId.get(entry.parentId) : undefined;
  const refs = (entry.refs ?? []).filter((r) => hb.byId.has(r));
  const siblings =
    entry.parentId && !["pathLevel", "pathOption", "rule"].includes(entry.kind)
      ? (hb.children.get(entry.parentId) ?? [])
          .filter((x) => x.id !== entry.id && x.kind === entry.kind)
          .slice(0, 16)
      : [];
  if (!parent && !refs.length && !siblings.length) return null;
  return (
    <section className={s.related}>
      <h2 className={s.relatedTitle}>Powiązane</h2>
      {parent ? (
        <div className={s.relRow}>
          <span className={s.relLabel}>Należy do</span>
          <EntryLink id={parent.id} className={`${s.chip} ${s.chipParent}`}>
            {entryTitle(hb, parent)}
          </EntryLink>
        </div>
      ) : null}
      {refs.length ? (
        <div className={s.relRow}>
          <span className={s.relLabel}>Odwołania</span>
          <div className={s.chips}>
            {refs.map((r) => (
              <EntryLink key={r} id={r} className={s.chip} />
            ))}
          </div>
        </div>
      ) : null}
      {siblings.length ? (
        <div className={s.relRow}>
          <span className={s.relLabel}>Obok</span>
          <div className={s.chips}>
            {siblings.map((x) => (
              <EntryLink key={x.id} id={x.id} className={s.chip} />
            ))}
          </div>
        </div>
      ) : null}
    </section>
  );
}

export function WikiEntryPage() {
  const { entryId = "" } = useParams();
  const location = useLocation();
  const hb = useHandbook();
  const requested = hb?.byId.get(entryId);
  /** pathLevel → its path page (anchored at the level). */
  const entry =
    requested?.kind === "pathLevel"
      ? (hb?.byId.get(requested.classPathId) ?? requested)
      : requested;
  const anchor =
    requested?.kind === "pathLevel"
      ? `poziom-${requested.level}`
      : location.hash
        ? decodeURIComponent(location.hash.slice(1))
        : "";

  useEffect(() => {
    if (!entry) return;
    recordRecentEntry({ id: entry.id, name: entry.name, kind: entry.kind });
    if (!anchor) {
      window.scrollTo({ top: 0 });
      return;
    }
    const frame = requestAnimationFrame(() => {
      const el = document.getElementById(anchor);
      if (!el) return;
      el.scrollIntoView({ block: "start" });
      el.classList.add(s.flash);
      window.setTimeout(() => el.classList.remove(s.flash), 1600);
    });
    return () => cancelAnimationFrame(frame);
  }, [entry, anchor]);

  const siblings = useMemo(() => {
    if (!hb || !entry) return {};
    const list = entry.parentId
      ? (hb.children.get(entry.parentId) ?? [])
      : (hb.byKind.get(entry.kind) ?? []);
    const i = list.findIndex((x) => x.id === entry.id);
    return { prev: list[i - 1], next: list[i + 1] };
  }, [hb, entry]);

  if (!hb) return <WikiLoading />;
  if (!entry) return <WikiNotFound what={entryId} />;

  const linkedHere = backrefs(hb, entry.id).slice(0, 60);
  const context = entryContext(hb, entry);

  return (
    <article
      className={s.entryPage}
      data-no-aside={!linkedHere.length && !entry.tags?.length}
    >
      <div className={s.entryMain}>
        <Crumbs
          items={[
            <Link key="kind" to={kindHref(entry.kind)}>
              {KIND_LABELS[entry.kind]}
            </Link>,
            ...breadcrumb(hb, entry).map((c) => (
              <EntryLink key={c.id} id={c.id}>
                {entryTitle(hb, c)}
              </EntryLink>
            )),
          ]}
        />
        <PanelCard padding="lg" className={s.entryCard}>
          <header className={s.entryHead}>
            <div className={s.headRow}>
              <KindBadge entry={entry} />
              <EntryFacts entry={entry} />
              <span className={s.grow} />
              <PageRef entry={entry} />
            </div>
            <Title order={1} className={s.entryTitle}>
              {entryTitle(hb, entry)}
            </Title>
            {entry.kind === "item" ? (
              <ItemHeadLine hb={hb} entry={entry} />
            ) : context ? (
              <div className={s.context}>{context}</div>
            ) : null}
          </header>

          <EntryContent entry={entry} bodyClassName={s.entryText} />

          {entry.kind === "skill" && entry.ranks?.length ? (
            <div className={s.block}>
              <h3>Rangi</h3>
              {entry.ranks.map((r) => (
                <div key={r.rank} className={s.rank}>
                  <Badge size="sm" radius="sm" color="yellow" variant="light">
                    {r.rank}
                  </Badge>
                  <RichText text={r.text} />
                </div>
              ))}
            </div>
          ) : null}
        </PanelCard>

        {entry.kind === "classPath" ? (
          <PathLevels hb={hb} path={entry} />
        ) : entry.kind === "abilitySchool" ? (
          <SchoolAbilities list={hb.children.get(entry.id) ?? []} />
        ) : (
          <GenericChildren hb={hb} entry={entry} />
        )}

        <Related hb={hb} entry={entry} />

        <nav className={s.prevNext}>
          {siblings.prev ? (
            <Link to={entryHref(siblings.prev.id)}>
              ← {entryTitle(hb, siblings.prev)}
            </Link>
          ) : null}
          <span className={s.grow} />
          {siblings.next ? (
            <Link to={entryHref(siblings.next.id)}>
              {entryTitle(hb, siblings.next)} →
            </Link>
          ) : null}
        </nav>
      </div>

      <aside className={s.entryAside}>
        {linkedHere.length ? (
          <PanelCard padding="md">
            <h3 className={s.asideTitle}>
              Wspomniane w <span className={s.aside}>{linkedHere.length}</span>
            </h3>
            <ul className={s.asideList}>
              {linkedHere.map((r) => (
                <li key={r.id}>
                  <EntryLink id={r.id}>{entryTitle(hb, r)}</EntryLink>
                </li>
              ))}
            </ul>
          </PanelCard>
        ) : null}
        {entry.tags?.length ? (
          <div className={s.chips}>
            {entry.tags.map((t) => (
              <Badge key={t} size="sm" variant="light" color="gray">
                #{t}
              </Badge>
            ))}
          </div>
        ) : null}
      </aside>
    </article>
  );
}
