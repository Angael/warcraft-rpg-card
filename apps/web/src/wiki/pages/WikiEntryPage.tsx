/**
 * Why: single handbook entry page. Layout: header (breadcrumb, badges, title) over a main column (quest card,
 * ingredients, text, creature block, child tables, structured children: path → levels, school → ability
 * cards by Krąg + recipes/ingredients, tier → talents) and a right column (infobox with chips, requirements,
 * stats, meta; then "Powiązane", "W tej sekcji" and "Wspomniane w" links). Table entries put the table
 * full-width under the header. Below ~1200px the infobox moves above the text and the link lists below it.
 * pathLevel ids render as their path page anchored at the level.
 * Use in: WikiRoutes (`/wiki/wpis/:entryId`).
 * Keep out: generic entry renderers (components/Entry) and data loading.
 */
import { PanelCard } from "@/components/ui/PanelCard";
import { Badge, Title } from "@mantine/core";
import type { HandbookEntry } from "@wrpg/handbook";
import { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useParams } from "react-router";
import {
  ChildTables,
  CreatureBlock,
  EntryBody,
  EntryFacts,
  EntryLink,
  EntryThumb,
  IngredientList,
  InlineText,
  ItemStats,
  KindBadge,
  PageRef,
  QuestCard,
  Requirements,
  RichText,
  StatCard,
  TableNotes,
  TableView,
  fieldsOf,
} from "../components/Entry";
import { alchemyKey, entryImage, parseIngredient } from "../lib/alchemyImages";
import { questOf, tableNotes } from "../lib/entryText";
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

/** Card for an ability / talent / path option / recipe / ingredient inside a parent page. */
function EntryCard({ entry, full }: { entry: HandbookEntry; full?: boolean }) {
  const hb = useHandbook();
  const fields = entry.kind === "item" ? undefined : fieldsOf(entry);
  const quest = questOf(entry);
  const refs = (entry.refs ?? []).filter((r) => hb?.byId.has(r));
  return (
    <div className={s.childCard} id={entry.id}>
      <div className={s.cardHead}>
        <EntryThumb entry={entry} size={30} />
        <EntryLink id={entry.id} className={s.childName} />
        <span className={s.grow} />
        <EntryFacts entry={entry} />
      </div>
      <Requirements entry={entry} compact />
      {fields ? <StatCard fields={fields} compact /> : null}
      {entry.kind === "item" ? <ItemStats entry={entry} compact /> : null}
      {entry.kind === "recipe" && entry.ingredients?.length ? (
        <IngredientList ingredients={entry.ingredients} compact />
      ) : null}
      {quest ? <QuestCard quest={quest} entry={entry} compact /> : null}
      <EntryBody
        entry={entry}
        maxChars={full ? undefined : 420}
        className={s.childText}
      />
      {refs.length ? (
        <div className={s.cardRefs}>
          <span className={s.cardRefsLabel}>Powiązane</span>
          {refs.slice(0, 6).map((r) => (
            <EntryLink key={r} id={r} className={s.chip} />
          ))}
          {refs.length > 6 ? (
            <EntryLink id={entry.id} className={s.chip}>
              +{refs.length - 6}
            </EntryLink>
          ) : null}
        </div>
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
            <RichText
              text={lvl.text}
              refs={lvl.refs}
              selfId={lvl.id}
              className={s.levelText}
            />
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

/** Children grouped by kind; abilities additionally by Krąg. Tables render inline (ChildTables). */
function ChildSections({
  hb,
  entry,
}: {
  hb: HandbookIndex;
  entry: HandbookEntry;
}) {
  const sections = useMemo(() => {
    const out: Array<{ key: string; title: string; list: HandbookEntry[] }> =
      [];
    const byKind = new Map<HandbookEntry["kind"], HandbookEntry[]>();
    for (const c of hb.children.get(entry.id) ?? []) {
      if (c.kind === "table" || c.kind === "pathLevel") continue;
      // A table's items are already linked from its rows.
      if (entry.kind === "table" && c.kind === "item") continue;
      byKind.set(c.kind, [...(byKind.get(c.kind) ?? []), c]);
    }
    // Abilities (by Krąg) first, then the rest in source order (recipes, ingredients…).
    const kinds = [...byKind.keys()].sort(
      (a, b) => Number(b === "ability") - Number(a === "ability"),
    );
    for (const kind of kinds) {
      const list = byKind.get(kind) ?? [];
      if (kind !== "ability") {
        out.push({ key: kind, title: KIND_LABELS[kind], list });
        continue;
      }
      const circles = new Map<number, HandbookEntry[]>();
      for (const a of list) {
        const c = a.kind === "ability" ? (a.circle ?? 0) : 0;
        circles.set(c, [...(circles.get(c) ?? []), a]);
      }
      for (const [circle, items] of [...circles].sort((a, b) => a[0] - b[0]))
        out.push({
          key: `ability-${circle}`,
          title: circle ? `Krąg ${roman(circle)}` : "Zdolności",
          list: items,
        });
    }
    return out;
  }, [hb, entry]);

  return (
    <>
      {sections.map(({ key, title, list }) => (
        <section key={key} className={s.children}>
          <h2>
            {title} <span className={s.aside}>· {list.length}</span>
          </h2>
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

/** Recipes that list this ingredient. */
function UsedInRecipes({
  hb,
  entry,
}: { hb: HandbookIndex; entry: HandbookEntry }) {
  const recipes = useMemo(() => {
    const key = alchemyKey(entry.name);
    return (hb.byKind.get("recipe") ?? []).filter(
      (r) =>
        r.kind === "recipe" &&
        r.ingredients?.some((i) => alchemyKey(parseIngredient(i).name) === key),
    );
  }, [hb, entry]);
  if (!recipes.length) return null;
  return (
    <section className={s.children}>
      <h2>
        Używany w <span className={s.aside}>· {recipes.length}</span>
      </h2>
      <div className={s.linkGrid}>
        {recipes.map((r) => (
          <EntryLink key={r.id} id={r.id} className={s.linkTile}>
            <EntryThumb entry={r} size={26} />
            <span>{r.name}</span>
          </EntryLink>
        ))}
      </div>
    </section>
  );
}

/** Right-column facts: image, chips, requirements, stats, item stats, skill info, source. */
function Infobox({ hb, entry }: { hb: HandbookIndex; entry: HandbookEntry }) {
  const fields =
    entry.kind === "creature" || entry.kind === "item"
      ? undefined
      : fieldsOf(entry);
  const parent = entry.parentId ? hb.byId.get(entry.parentId) : undefined;
  const image = entryImage(entry);
  const category =
    entry.kind === "recipe" || entry.kind === "item"
      ? entry.category
      : undefined;
  return (
    <PanelCard padding="md" className={s.infobox}>
      {image ? (
        <div className={s.infoImage}>
          <EntryThumb entry={entry} size={72} />
        </div>
      ) : null}
      <div className={s.infoChips}>
        <KindBadge entry={entry} />
        <EntryFacts entry={entry} />
        {category ? (
          <Badge size="sm" radius="sm" variant="light" color="grape">
            {category}
          </Badge>
        ) : null}
        {entry.kind === "skill" ? (
          <>
            {entry.characteristics.map((c) => (
              <Badge
                key={c}
                size="sm"
                radius="sm"
                variant="outline"
                color="dark"
              >
                {c}
              </Badge>
            ))}
          </>
        ) : null}
      </div>
      <Requirements entry={entry} />
      {fields ? <StatCard fields={fields} compact /> : null}
      {entry.kind === "item" ? <ItemStats entry={entry} compact /> : null}
      <dl className={s.infoMeta}>
        {parent ? (
          <>
            <dt>Należy do</dt>
            <dd>
              <EntryLink id={parent.id}>{entryTitle(hb, parent)}</EntryLink>
            </dd>
          </>
        ) : null}
        <dt>Źródło</dt>
        <dd>
          <PageRef entry={entry} />
        </dd>
        {entry.kind === "table" && entry.rows.length ? (
          <>
            <dt>Wiersze</dt>
            <dd>{entry.rows.length}</dd>
          </>
        ) : null}
      </dl>
      {entry.tags?.length ? (
        <div className={s.chips}>
          {entry.tags.map((t) => (
            <Badge key={t} size="xs" variant="light" color="gray">
              #{t}
            </Badge>
          ))}
        </div>
      ) : null}
    </PanelCard>
  );
}

/** Siblings shown before / after the current entry until "Pokaż wszystkie". */
const SIBLING_WINDOW = 6;
const REF_SIDE_LIMIT = 8;

/** Many "Powiązane" refs (e.g. an ability unlocking a recipe table): tiles in the main column. */
function RefGrid({ hb, entry }: { hb: HandbookIndex; entry: HandbookEntry }) {
  const refs = (entry.refs ?? []).filter((r) => hb.byId.has(r));
  if (refs.length <= REF_SIDE_LIMIT) return null;
  return (
    <section className={s.children}>
      <h2>
        Powiązane <span className={s.aside}>· {refs.length}</span>
      </h2>
      <div className={s.linkGrid}>
        {refs.map((r) => {
          const e = hb.byId.get(r)!;
          return (
            <EntryLink key={r} id={r} className={s.linkTile}>
              <EntryThumb entry={e} size={26} />
              <span>{entryTitle(hb, e)}</span>
            </EntryLink>
          );
        })}
      </div>
    </section>
  );
}

/** "Powiązane" refs, "W tej sekcji" siblings and "Wspomniane w" back-references. */
function SideLinks({ hb, entry }: { hb: HandbookIndex; entry: HandbookEntry }) {
  const allRefs = (entry.refs ?? []).filter((r) => hb.byId.has(r));
  // Long ref lists render as a grid in the main column (RefGrid) instead.
  const refs = allRefs.length > REF_SIDE_LIMIT ? [] : allRefs;
  // Same-kind neighbours: children of the parent, or top-level entries of this kind.
  const siblings = (
    entry.parentId
      ? (hb.children.get(entry.parentId) ?? [])
      : (hb.byKind.get(entry.kind) ?? []).filter((x) => !x.parentId)
  ).filter((x) => x.kind === entry.kind);
  const at = siblings.findIndex((x) => x.id === entry.id);
  const [allSiblings, setAllSiblings] = useState(false);
  const windowed = siblings.length > SIBLING_WINDOW * 2 + 1 && !allSiblings;
  // Window of siblings around the current entry.
  const from = Math.max(
    0,
    Math.min(at - SIBLING_WINDOW, siblings.length - (SIBLING_WINDOW * 2 + 1)),
  );
  const shownSiblings =
    siblings.length <= 1
      ? []
      : windowed
        ? siblings.slice(from, from + SIBLING_WINDOW * 2 + 1)
        : siblings;
  const linkedHere = backrefs(hb, entry.id).slice(0, 60);
  const parent = entry.parentId ? hb.byId.get(entry.parentId) : undefined;
  if (!refs.length && !shownSiblings.length && !linkedHere.length) return null;
  return (
    <div className={s.sideLinks}>
      {refs.length ? (
        <PanelCard padding="md">
          <h3 className={s.asideTitle}>Powiązane</h3>
          <ul className={s.asideList}>
            {refs.map((r) => {
              const e = hb.byId.get(r)!;
              return (
                <li key={r}>
                  <EntryLink id={r} className={s.asideLink}>
                    <EntryThumb entry={e} size={20} />
                    <span>{entryTitle(hb, e)}</span>
                  </EntryLink>
                </li>
              );
            })}
          </ul>
        </PanelCard>
      ) : null}
      {shownSiblings.length ? (
        <PanelCard padding="md">
          <h3 className={s.asideTitle}>
            W tej sekcji{" "}
            <span className={s.aside}>
              {siblings.length > SIBLING_WINDOW * 2 + 1 ? siblings.length : ""}
            </span>
          </h3>
          <ul className={`${s.asideList} ${s.asideSiblings}`}>
            {shownSiblings.map((x) => (
              <li key={x.id} data-current={x.id === entry.id || undefined}>
                {x.id === entry.id ? (
                  <span>{entryTitle(hb, x)}</span>
                ) : (
                  <EntryLink id={x.id} className={s.asideLink}>
                    <EntryThumb entry={x} size={18} />
                    <span>{entryTitle(hb, x)}</span>
                  </EntryLink>
                )}
              </li>
            ))}
          </ul>
          {windowed ? (
            <button
              type="button"
              className={s.asideMore}
              onClick={() => setAllSiblings(true)}
            >
              Pokaż wszystkie ({siblings.length})
            </button>
          ) : null}
          {siblings.length <= SIBLING_WINDOW * 2 + 1 ? null : parent ? (
            <EntryLink id={parent.id} className={s.asideMore}>
              Wszystkie w „{entryTitle(hb, parent)}” →
            </EntryLink>
          ) : (
            <Link to={kindHref(entry.kind)} className={s.asideMore}>
              Wszystkie: {KIND_LABELS[entry.kind]} →
            </Link>
          )}
        </PanelCard>
      ) : null}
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
    </div>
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

  const context = entryContext(hb, entry);
  const quest = questOf(entry);
  const itemTable =
    entry.kind === "item" && entry.parentId
      ? hb.byId.get(entry.parentId)
      : undefined;

  return (
    <article className={s.entryPage} data-kind={entry.kind}>
      <header className={s.entryHead}>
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
        <div className={s.titleRow}>
          <EntryThumb entry={entry} size={44} className={s.titleThumb} />
          <div className={s.grow}>
            <Title order={1} className={s.entryTitle}>
              {entryTitle(hb, entry)}
            </Title>
            {entry.kind === "item" && (entry.category || itemTable) ? (
              <div className={s.itemHead}>
                {entry.category ? (
                  <Link
                    className={s.itemCategory}
                    to={`${kindHref("item")}?kat=${encodeURIComponent(entry.category)}`}
                  >
                    {entry.category}
                  </Link>
                ) : null}
                {itemTable ? (
                  <EntryLink id={itemTable.id} className={s.itemTable}>
                    ← {entryTitle(hb, itemTable)}
                  </EntryLink>
                ) : null}
              </div>
            ) : context ? (
              <div className={s.context}>{context}</div>
            ) : null}
            {entry.kind === "table" ? (
              <div className={s.headMeta}>
                <KindBadge entry={entry} />
                <PageRef entry={entry} />
                {entry.rows.length ? (
                  <span>
                    {entry.rows.length}{" "}
                    {entry.rows.length === 1 ? "wiersz" : "wierszy"}
                  </span>
                ) : null}
              </div>
            ) : null}
          </div>
        </div>
      </header>

      {entry.kind === "table" && entry.rows.length ? (
        <div className={s.entryWide}>
          <TableView
            columns={entry.columns}
            rows={entry.rows}
            tableId={entry.id}
          />
        </div>
      ) : null}

      {entry.kind === "table" ? null : (
        <div className={s.entryInfo}>
          <Infobox hb={hb} entry={entry} />
        </div>
      )}

      <div className={s.entryMain}>
        <EntryMainCard entry={entry} quest={quest} />

        {entry.kind === "classPath" ? (
          <PathLevels hb={hb} path={entry} />
        ) : (
          <ChildSections hb={hb} entry={entry} />
        )}
        <RefGrid hb={hb} entry={entry} />
        {entry.kind === "ingredient" ? (
          <UsedInRecipes hb={hb} entry={entry} />
        ) : null}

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

      <aside className={s.entrySide}>
        <SideLinks hb={hb} entry={entry} />
      </aside>
    </article>
  );
}

/** Main text card: quest, recipe ingredients, body (or table notes), creature block, skill ranks, child tables. */
function EntryMainCard({
  entry,
  quest,
}: {
  entry: HandbookEntry;
  quest: ReturnType<typeof questOf>;
}) {
  const hb = useHandbook();
  const hasChildTables = (hb?.children.get(entry.id) ?? []).some(
    (c) => c.kind === "table",
  );
  const body =
    entry.kind === "table" ? (
      <TableNotes entry={entry} />
    ) : (
      <EntryBody entry={entry} className={s.entryText} />
    );
  const hasContent =
    quest ||
    (entry.kind === "recipe" && entry.ingredients?.length) ||
    entry.kind === "creature" ||
    (entry.kind === "skill" && entry.ranks?.length) ||
    hasChildTables ||
    (entry.kind === "table"
      ? Boolean(tableNotes(entry))
      : Boolean(entry.text?.trim()));
  if (!hasContent) return null;
  return (
    <PanelCard padding="lg" className={s.entryCard}>
      {quest ? <QuestCard quest={quest} entry={entry} /> : null}
      {entry.kind === "recipe" && entry.ingredients?.length ? (
        <div className={s.block}>
          <h3 className={s.blockTitle}>Składniki</h3>
          <IngredientList ingredients={entry.ingredients} />
        </div>
      ) : null}
      {entry.kind === "creature" ? <CreatureBlock entry={entry} /> : null}
      {body}
      {entry.kind === "skill" && entry.ranks?.length ? (
        <div className={s.block}>
          <h3 className={s.blockTitle}>Rangi</h3>
          {entry.ranks.map((r) => (
            <div key={r.rank} className={s.rank}>
              <Badge size="sm" radius="sm" color="yellow" variant="light">
                {r.rank}
              </Badge>
              <InlineText text={r.text} />
            </div>
          ))}
        </div>
      ) : null}
      <ChildTables entry={entry} />
    </PanelCard>
  );
}
