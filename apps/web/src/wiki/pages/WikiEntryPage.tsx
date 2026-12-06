/**
 * Why: single handbook entry page. Layout: a centered container with a header (breadcrumb, kind icon, title,
 * context) over a main column (text card, structured children, refs, prev/next) and an adjacent right column
 * (infobox: facts, requirements, stat list, meta; then "Powiązane", "W tej sekcji", "Wspomniane w"). Table
 * entries put the table full-width under the header. Below ~1100px the infobox moves above the text.
 * Children render per kind with their own design: origins (with bonus fields and nested abilities) before
 * race abilities, class paths / ability schools / talent tiers as identity rows, ability cards elsewhere.
 * Entries without text but with `refs` (table-of-contents rules) show the refs as kind-marked cards.
 * pathLevel ids render as their path page anchored at the level.
 * On desktop, kinds with a finder (KIND_FINDERS) redirect to it: the list stays beside the entry, which renders
 * there as `EntryPane` (same pieces, one column, no siblings / prev-next since the list already shows them).
 * Use in: WikiRoutes (`/wiki/wpis/:entryId`); EntryPane in WikiFinderPage.
 * Keep out: generic entry renderers (components/Entry) and data loading.
 */
import { useDocumentTitle } from "@/lib/useDocumentTitle";
import { useMediaQuery } from "@/lib/useMediaQuery";
import { ActionCard, Badge, Card, Chip, ChipGroup, Title } from "@/ui";
import type { HandbookEntry } from "@wrpg/handbook";
import type { WikiSummary } from "@wrpg/handbook/wikiManifest";
import { ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react";
import { type ReactNode, useEffect, useMemo } from "react";
import { Link, Navigate, useLocation, useParams } from "react-router";
import { AREA_SHAPE_IDS, AreaShapeViz } from "../components/AreaShapeViz";
import {
  ChildTables,
  CreatureBlock,
  EntryBody,
  EntryFacts,
  EntryLink,
  EntryThumb,
  InlineText,
  ItemStats,
  PageRef,
  QuestCard,
  RecipeIngredients,
  Requirements,
  RichText,
  StatList,
  TableNotes,
  TableView,
  fieldsOf,
  hasOwnContent,
  recipeIngredientsTitle,
} from "../components/Entry";
import {
  EntryIllustrations,
  EntryPortrait,
  portraitImage,
} from "../components/EntryIllustrations";
import { EntryPending, LoadedEntries } from "../components/EntryLoading";
import { KindIcon, kindGroup } from "../components/KindMarker";
import { alchemyKey, entryImage, parseIngredient } from "../lib/alchemyImages";
import { useEntry } from "../lib/contentFiles";
import { entryMetaLine, snippet } from "../lib/entryMeta";
import {
  abilityMeta,
  activationOf,
  questOf,
  recipeIngredientLists,
  tableNotes,
} from "../lib/entryText";
import {
  childCounts,
  crumbTrail,
  entryContext,
  entryTitle,
  groupLabel,
  groupOf,
  roman,
  schoolEmblem,
} from "../lib/handbook";
import {
  KIND_LABELS,
  KIND_SINGULAR,
  countLabel,
  entryHref,
  kindHref,
  plural,
} from "../lib/kinds";
import { type ManifestIndex, useManifest } from "../lib/manifest";
import { recordRecentEntry } from "../lib/recentEntries";
import { Crumbs } from "./WikiShared";
import { FINDER_MIN_WIDTH, KIND_FINDERS, finderHref } from "./kindFinders";
import s from "./wiki.module.css";

/** Card for an ability / talent / path option / recipe / ingredient inside a parent page. */
function EntryCard({
  entry,
  full,
  maxChars = 420,
}: {
  entry: HandbookEntry;
  full?: boolean;
  maxChars?: number;
}) {
  const hb = useManifest();
  const fields = entry.kind === "item" ? undefined : fieldsOf(entry);
  const quest = questOf(entry);
  const refs = (entry.refs ?? []).filter((r) => hb.byId.has(r));
  return (
    <div
      className={s.childCard}
      id={entry.id}
      data-kind-group={kindGroup(entry.kind)}
    >
      <div className={s.cardHead}>
        <EntryThumb entry={entry} size={30} />
        <EntryLink id={entry.id} className={s.childName} noPreview />
        <span className={s.grow} />
        <EntryFacts entry={entry} hideCircle />
      </div>
      <Requirements entry={entry} compact />
      {fields ? <StatList fields={fields} inline /> : null}
      {entry.kind === "item" ? <ItemStats entry={entry} compact /> : null}
      {quest ? <QuestCard quest={quest} entry={entry} compact /> : null}
      <EntryBody
        entry={entry}
        maxChars={full ? undefined : maxChars}
        className={s.childText}
      />
      {entry.kind === "recipe" ? (
        <RecipeIngredients recipe={entry} compact />
      ) : null}
      {refs.length ? (
        <div className={s.cardRefs}>
          <span className={s.cardRefsLabel}>Powiązane</span>
          {refs.slice(0, 6).map((r) => (
            <Chip key={r} component={EntryLink} id={r} size="sm" />
          ))}
          {refs.length > 6 ? (
            <Chip component={EntryLink} id={entry.id} size="sm" noPreview>
              +{refs.length - 6}
            </Chip>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

/** Race origin: identity card with bonus fields as chips, a teaser, and its own abilities as bonuses. */
function OriginCard({
  hb,
  origin,
}: { hb: ManifestIndex; origin: HandbookEntry }) {
  const fields = fieldsOf(origin);
  const abilities = (hb.children.get(origin.id) ?? []).filter(
    (c) => c.kind !== "table",
  );
  return (
    <article
      className={s.originCard}
      id={origin.id}
      data-kind-group={kindGroup(origin.kind)}
    >
      <header className={s.originHead}>
        <KindIcon kind={origin.kind} />
        <EntryLink id={origin.id} className={s.originName} />
        <span className={s.grow} />
        <PageRef entry={origin} />
      </header>
      {fields ? <StatList fields={fields} inline /> : null}
      <EntryBody entry={origin} maxChars={260} className={s.originText} />
      {abilities.length ? (
        <div className={s.bonus}>
          <div className={s.sectionLabel}>Bonusy dodatkowe</div>
          <ul className={s.bonusList}>
            {abilities.map((a) => {
              const text = snippet(a, 150);
              return (
                <li key={a.id}>
                  <div className={s.bonusHead}>
                    <EntryLink id={a.id} className={s.bonusName} />
                    <EntryFacts entry={a} />
                  </div>
                  {text ? <div className={s.bonusText}>{text}</div> : null}
                </li>
              );
            })}
          </ul>
        </div>
      ) : null}
    </article>
  );
}

/** A clickable identity row (class path, ability school, talent tier): icon, name, meta, teaser. */
function IdentityRow({
  entry,
  title,
  meta,
  teaser,
  extra,
}: {
  entry: WikiSummary;
  title: string;
  meta: ReactNode[];
  teaser?: string;
  extra?: ReactNode;
}) {
  return (
    <div
      className={s.identityRow}
      id={entry.id}
      data-kind-group={kindGroup(entry.kind)}
    >
      <KindIcon kind={entry.kind} size={17} className={s.identityIcon} />
      <div className={s.identityMain}>
        <div className={s.identityTop}>
          <Link to={entryHref(entry.id)} className={s.identityName}>
            {title}
          </Link>
          <span className={s.identityMeta}>
            {meta.filter(Boolean).map((m, i) => (
              <span key={i}>{m}</span>
            ))}
          </span>
        </div>
        {teaser ? <div className={s.identityTeaser}>{teaser}</div> : null}
        {extra}
      </div>
      <Link
        to={entryHref(entry.id)}
        className={s.identityGo}
        aria-label={`Otwórz: ${title}`}
        tabIndex={-1}
      >
        <ChevronRight size={18} />
      </Link>
    </div>
  );
}

const levelsOf = (hb: ManifestIndex, id: string) =>
  (hb.children.get(id) ?? [])
    .filter((c) => c.kind === "pathLevel")
    .sort((a, b) => (a.level ?? 0) - (b.level ?? 0));

function PathRow({ hb, path }: { hb: ManifestIndex; path: WikiSummary }) {
  const levels = levelsOf(hb, path.id);
  const options = levels.flatMap((l) => hb.children.get(l.id) ?? []);
  const tiers = (hb.children.get(path.id) ?? []).filter(
    (c) => c.kind === "talentTier",
  );
  const first = levels[0]
    ? (hb.children.get(levels[0].id) ?? []).map((o) => o.name)
    : [];
  const teaser =
    snippet(path, 160) ||
    (first.length ? `Na start: ${first.slice(0, 4).join(", ")}` : undefined);
  return (
    <IdentityRow
      entry={path}
      title={path.name}
      meta={[
        levels.length ? countLabel("pathLevel", levels.length) : null,
        options.length ? countLabel("pathOption", options.length) : null,
        tiers.length ? "własne talenty" : null,
        <PageRef key="p" entry={path} />,
      ]}
      teaser={teaser}
      extra={
        levels.length ? (
          <div className={s.levelDots} aria-label="Poziomy ścieżki">
            {levels.map((l) => (
              <Link
                key={l.id}
                to={entryHref(l.id)}
                className={s.levelDot}
                title={`Poziom ${l.level}`}
              >
                {l.level}
              </Link>
            ))}
          </div>
        ) : null
      }
    />
  );
}

function SchoolRow({ hb, school }: { hb: ManifestIndex; school: WikiSummary }) {
  const kids = hb.children.get(school.id) ?? [];
  const abilities = kids.filter((c) => c.kind === "ability");
  const circles = [
    ...new Set(
      abilities.flatMap((a) =>
        a.kind === "ability" && a.circle ? [a.circle] : [],
      ),
    ),
  ].sort();
  const others = childCounts(hb, school.id).filter(([k]) => k !== "ability");
  const teaser =
    snippet(school, 160) ||
    abilities
      .slice(0, 5)
      .map((a) => a.name)
      .join(", ") + (abilities.length > 5 ? "…" : "");
  return (
    <IdentityRow
      entry={school}
      title={school.name}
      meta={[
        abilities.length ? countLabel("ability", abilities.length) : null,
        circles.length ? `Krąg ${circles.map(roman).join(", ")}` : null,
        ...others.map(([k, n]) => countLabel(k, n)),
        <PageRef key="p" entry={school} />,
      ]}
      teaser={teaser || undefined}
    />
  );
}

/**
 * The class's schools as one strip under a class school's title: the handbook prints them as one chapter under
 * the class crest, so every school shows its siblings (current one filled) next to that crest.
 */
function SchoolSiblings({
  hb,
  entry,
}: { hb: ManifestIndex; entry: HandbookEntry }) {
  if (entry.kind !== "abilitySchool" || !entry.classId) return null;
  const schools = (hb.byKind.get("abilitySchool") ?? []).filter(
    (c) => c.kind === "abilitySchool" && c.classId === entry.classId,
  );
  if (schools.length < 2) return null;
  return (
    <nav className={s.schoolSiblings} aria-label="Szkoły tej klasy">
      <ChipGroup>
        {schools.map((c) =>
          c.id === entry.id ? (
            <Chip key={c.id} size="sm" active aria-current="page">
              {c.name}
            </Chip>
          ) : (
            <Chip key={c.id} component={EntryLink} id={c.id} size="sm" />
          ),
        )}
      </ChipGroup>
    </nav>
  );
}

/** The header portrait: the entry's lone illustration, else (class schools) its class crest. */
function headPortrait(hb: ManifestIndex, entry: HandbookEntry) {
  const own = portraitImage(entry.images);
  if (own) return { image: own, name: entryTitle(hb, entry) };
  const emblem = schoolEmblem(hb, entry);
  return emblem
    ? { image: emblem.image, name: `Herb klasy: ${emblem.cls.name}` }
    : undefined;
}

function TierRow({ hb, tier }: { hb: ManifestIndex; tier: WikiSummary }) {
  const talents = hb.children.get(tier.id) ?? [];
  const level = tier.kind === "talentTier" ? tier.level : 0;
  return (
    <div className={s.tierRow} id={tier.id} data-kind-group="power">
      <Link to={entryHref(tier.id)} className={s.tierLevel}>
        <span>Poziom</span>
        <strong>{level}</strong>
      </Link>
      <ChipGroup>
        {talents.map((t) => (
          <Chip key={t.id} component={EntryLink} id={t.id} size="sm" />
        ))}
      </ChipGroup>
    </div>
  );
}

function PathLevels({ hb, path }: { hb: ManifestIndex; path: HandbookEntry }) {
  const levels = levelsOf(hb, path.id);
  const ids = levels.flatMap((level) => [
    level.id,
    ...(hb.children.get(level.id) ?? []).map((option) => option.id),
  ]);
  return (
    <section className={s.children}>
      <h2>Poziomy ścieżki</h2>
      <LoadedEntries ids={ids}>
        {(entries) => {
          const byId = new Map(entries.map((entry) => [entry.id, entry]));
          return levels.map((level) => {
            const lvl = byId.get(level.id);
            if (lvl?.kind !== "pathLevel") return null;
            return (
              <section
                key={lvl.id}
                className={s.level}
                id={`poziom-${lvl.level}`}
              >
                <header className={s.levelHead}>
                  <span className={s.levelNum}>{lvl.level}</span>
                  <h3>{lvl.name}</h3>
                  {lvl.choose ? (
                    <Badge
                      uppercase={false}
                      size="sm"
                      tone="accent"
                      variant="filled"
                    >
                      Wybierz {lvl.choose}
                    </Badge>
                  ) : (
                    <Badge
                      uppercase={false}
                      size="sm"
                      variant="light"
                      tone="success"
                    >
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
                  {(hb.children.get(lvl.id) ?? []).flatMap((option) => {
                    const entry = byId.get(option.id);
                    return entry ? (
                      <EntryCard key={entry.id} entry={entry} full />
                    ) : (
                      []
                    );
                  })}
                </div>
              </section>
            );
          });
        }}
      </LoadedEntries>
    </section>
  );
}

/** Display order of child kinds (origins before race abilities, paths before schools…). */
const CHILD_ORDER: HandbookEntry["kind"][] = [
  "origin",
  "classPath",
  "abilitySchool",
  "talentTier",
  "ability",
  "talent",
  "pathOption",
];
const childRank = (k: HandbookEntry["kind"]) => {
  const i = CHILD_ORDER.indexOf(k);
  return i < 0 ? CHILD_ORDER.length : i;
};

function sectionTitle(parent: HandbookEntry, kind: HandbookEntry["kind"]) {
  if (kind === "ability" && parent.kind === "race") return "Zdolności rasowe";
  if (kind === "ability" && parent.kind === "origin") return "Bonusy dodatkowe";
  if (kind === "talentTier")
    return parent.kind === "classPath" ? "Talenty ścieżki" : "Talenty";
  return KIND_LABELS[kind];
}

/** Children grouped by kind with a per-kind design; abilities additionally by Krąg. */
function ChildSections({
  hb,
  entry,
}: {
  hb: ManifestIndex;
  entry: HandbookEntry;
}) {
  const sections = useMemo(() => {
    const out: Array<{
      key: string;
      kind: HandbookEntry["kind"];
      title: string;
      note?: string;
      list: WikiSummary[];
    }> = [];
    const byKind = new Map<HandbookEntry["kind"], WikiSummary[]>();
    // Class schools point at their class by `classId`, not `parentId`: list them as children here.
    const schools =
      entry.kind === "class"
        ? (hb.byKind.get("abilitySchool") ?? []).filter(
            (x) =>
              x.kind === "abilitySchool" &&
              x.classId === entry.id &&
              x.parentId !== entry.id,
          )
        : [];
    for (const c of [...(hb.children.get(entry.id) ?? []), ...schools]) {
      if (c.kind === "table" || c.kind === "pathLevel") continue;
      // A table's items are already linked from its rows.
      if (entry.kind === "table" && c.kind === "item") continue;
      byKind.set(c.kind, [...(byKind.get(c.kind) ?? []), c]);
    }
    const kinds = [...byKind.keys()].sort(
      (a, b) => childRank(a) - childRank(b),
    );
    for (const kind of kinds) {
      const list = byKind.get(kind) ?? [];
      const circles = new Map<number, WikiSummary[]>();
      for (const a of list) {
        const c = a.kind === "ability" ? (a.circle ?? 0) : 0;
        circles.set(c, [...(circles.get(c) ?? []), a]);
      }
      if (kind !== "ability") {
        // Sub-headings (`group`, e.g. keyword categories) become their own sections, in reading order.
        const groups = new Map<string, WikiSummary[]>();
        for (const c of list) {
          const g = groupOf(c) ?? "";
          groups.set(g, [...(groups.get(g) ?? []), c]);
        }
        for (const [group, items] of groups) {
          const label = group ? groupLabel(group) : undefined;
          out.push({
            key: `${kind}-${group}`,
            kind,
            title: label?.title ?? sectionTitle(entry, kind),
            note: label?.note,
            list: items,
          });
        }
        continue;
      }
      for (const [circle, items] of [...circles].sort((a, b) => a[0] - b[0]))
        out.push({
          key: `ability-${circle}`,
          kind,
          title: circle ? `Krąg ${roman(circle)}` : sectionTitle(entry, kind),
          note:
            entry.kind === "abilitySchool" && circle
              ? entry.circleNotes?.[String(circle) as "1" | "2" | "3"]
              : undefined,
          list: items,
        });
    }
    return out;
  }, [hb, entry]);

  return (
    <>
      {sections.map(({ key, kind, title, note, list }) => (
        <section
          key={key}
          className={s.children}
          data-kind-group={kindGroup(kind)}
        >
          <h2 className={s.sectionTitle}>
            {kind === "abilitySchool" &&
            entry.kind === "class" &&
            entry.emblem ? (
              // The crest that opens this class's school chapter in the handbook.
              <img
                className={s.sectionEmblem}
                src={entry.emblem.src}
                width={entry.emblem.width}
                height={entry.emblem.height}
                alt=""
                decoding="async"
              />
            ) : (
              <KindIcon kind={kind} size={14} className={s.sectionIcon} />
            )}
            {title} <span className={s.aside}>{list.length}</span>
          </h2>
          {note ? <p className={s.sectionNote}>{note}</p> : null}
          {kind === "origin" ? (
            <LoadedEntries ids={list.map((c) => c.id)}>
              {(origins) => (
                <div className={s.originGrid}>
                  {origins.map((origin) => (
                    <OriginCard key={origin.id} hb={hb} origin={origin} />
                  ))}
                </div>
              )}
            </LoadedEntries>
          ) : kind === "classPath" ? (
            <div className={s.rowList}>
              {list.map((c) => (
                <PathRow key={c.id} hb={hb} path={c} />
              ))}
            </div>
          ) : kind === "abilitySchool" ? (
            <div className={s.rowList}>
              {list.map((c) => (
                <SchoolRow key={c.id} hb={hb} school={c} />
              ))}
            </div>
          ) : kind === "talentTier" ? (
            <div className={s.rowList}>
              {list.map((c) => (
                <TierRow key={c.id} hb={hb} tier={c} />
              ))}
            </div>
          ) : (
            <LoadedEntries ids={list.map((c) => c.id)}>
              {(children) => (
                <div className={s.childGrid}>
                  {children.map((c) => (
                    <EntryCard
                      key={c.id}
                      entry={c}
                      maxChars={
                        entry.kind === "race" || entry.kind === "origin"
                          ? 700
                          : 420
                      }
                    />
                  ))}
                </div>
              )}
            </LoadedEntries>
          )}
        </section>
      ))}
    </>
  );
}

/** Recipes that list this ingredient. */
function UsedInRecipes({
  hb,
  entry,
}: { hb: ManifestIndex; entry: HandbookEntry }) {
  const ids = (hb.byKind.get("recipe") ?? []).map((recipe) => recipe.id);
  return (
    <LoadedEntries ids={ids}>
      {(recipes) => (
        <RecipeBacklinks ingredient={entry.name} entries={recipes} />
      )}
    </LoadedEntries>
  );
}

function RecipeBacklinks({
  ingredient,
  entries,
}: { ingredient: string; entries: HandbookEntry[] }) {
  const key = alchemyKey(ingredient);
  const recipes = entries.filter(
    (r) =>
      r.kind === "recipe" &&
      recipeIngredientLists(r).some((list) =>
        list.some((i) => alchemyKey(parseIngredient(i).name) === key),
      ),
  );
  if (!recipes.length) return null;
  return (
    <section className={s.children}>
      <h2>
        Używany w <span className={s.aside}>· {recipes.length}</span>
      </h2>
      <div className={s.linkGrid}>
        {recipes.map((r) => (
          <ActionCard
            key={r.id}
            component={EntryLink}
            id={r.id}
            size="sm"
            leading={<EntryThumb entry={r} size={26} />}
            title={r.name}
          />
        ))}
      </div>
    </section>
  );
}

/** Right-column facts: image, chips, requirements, stat list, item stats, meta. */
function Infobox({
  hb,
  entry,
  inPane,
}: {
  hb: ManifestIndex;
  entry: HandbookEntry;
  /** The pane header already links the parent. */
  inPane?: boolean;
}) {
  const fields =
    entry.kind === "creature" || entry.kind === "item"
      ? undefined
      : fieldsOf(entry);
  const parent =
    entry.parentId && !inPane ? hb.byId.get(entry.parentId) : undefined;
  const image = inPane ? undefined : entryImage(entry);
  const category =
    entry.kind === "recipe" || entry.kind === "item"
      ? entry.category
      : undefined;
  const hasFacts =
    Boolean(activationOf(entry)) ||
    (entry.kind === "ability" && entry.circle) ||
    abilityMeta(entry).puCost !== undefined;
  const counts = childCounts(hb, entry.id).filter(([k]) => k !== "pathLevel");
  const levels = entry.kind === "classPath" ? levelsOf(hb, entry.id) : [];
  return (
    <Card padding="md" className={s.infobox}>
      {image ? (
        <div className={s.infoImage}>
          <EntryThumb entry={entry} size={72} />
        </div>
      ) : null}
      {hasFacts || category || entry.kind === "skill" ? (
        <div className={s.infoChips}>
          <EntryFacts entry={entry} />
          {category ? (
            <Badge uppercase={false} size="sm" variant="light" tone="magic">
              {category}
            </Badge>
          ) : null}
          {entry.kind === "skill"
            ? entry.characteristics.map((c) => (
                <Badge
                  uppercase={false}
                  key={c}
                  size="sm"
                  variant="outline"
                  tone="neutral"
                >
                  {c}
                </Badge>
              ))
            : null}
        </div>
      ) : null}
      <Requirements entry={entry} />
      {fields ? <StatList fields={fields} /> : null}
      {entry.kind === "item" ? <ItemStats entry={entry} /> : null}
      <dl className={s.infoMeta}>
        {parent ? (
          <>
            <dt>Należy do</dt>
            <dd>
              <EntryLink id={parent.id}>{entryTitle(hb, parent)}</EntryLink>
            </dd>
          </>
        ) : null}
        {levels.length ? (
          <>
            <dt>Poziomy</dt>
            <dd>{levels.map((l) => l.level).join(" · ")}</dd>
          </>
        ) : null}
        {counts.length ? (
          <>
            <dt>Zawiera</dt>
            <dd>{counts.map(([k, n]) => countLabel(k, n)).join(", ")}</dd>
          </>
        ) : null}
        {entry.kind === "table" && entry.rows.length ? (
          <>
            <dt>Wiersze</dt>
            <dd>{entry.rows.length}</dd>
          </>
        ) : null}
        {inPane ? null : (
          <>
            <dt>Źródło</dt>
            <dd>
              <PageRef entry={entry} />
            </dd>
          </>
        )}
      </dl>
      {entry.tags?.length ? (
        <div className={s.chips}>
          {entry.tags.map((t) => (
            <Badge
              uppercase={false}
              key={t}
              size="xs"
              variant="light"
              tone="neutral"
            >
              #{t}
            </Badge>
          ))}
        </div>
      ) : null}
    </Card>
  );
}

/** Siblings shown before / after the current entry until "Pokaż wszystkie". */
const REF_SIDE_LIMIT = 8;

/**
 * Refs as kind-marked cards in the main column: table-of-contents entries (no text of their own, only refs)
 * and long ref lists (e.g. an ability unlocking a recipe table).
 */
function RefGrid({ hb, entry }: { hb: ManifestIndex; entry: HandbookEntry }) {
  const refs = (entry.refs ?? []).flatMap((r) => hb.byId.get(r) ?? []);
  const toc = !hasOwnContent(entry);
  if (!refs.length || (!toc && refs.length <= REF_SIDE_LIMIT)) return null;
  return (
    <section className={s.children}>
      <h2 className={s.sectionTitle}>
        {toc ? "Spis" : "Powiązane"}{" "}
        <span className={s.aside}>{refs.length}</span>
      </h2>
      <div className={s.refGrid}>
        {refs.map((e) => {
          const meta = entryMetaLine(e, hb) ?? entryContext(hb, e);
          return (
            <ActionCard
              key={e.id}
              component={EntryLink}
              id={e.id}
              leading={
                entryImage(e) ? (
                  <EntryThumb entry={e} size={30} />
                ) : (
                  <KindIcon kind={e.kind} size={15} />
                )
              }
              title={entryTitle(hb, e)}
              description={meta}
            />
          );
        })}
      </div>
    </section>
  );
}

/** "Powiązane" refs, "W tej sekcji" siblings and "Wspomniane w" back-references. */
function SideLinks({
  hb,
  entry,
  withSiblings = true,
}: {
  hb: ManifestIndex;
  entry: HandbookEntry;
  withSiblings?: boolean;
}) {
  const allRefs = (entry.refs ?? []).filter((r) => hb.byId.has(r));
  // Long ref lists and table-of-contents entries render as a grid in the main column (RefGrid) instead.
  const refs =
    allRefs.length > REF_SIDE_LIMIT || !hasOwnContent(entry) ? [] : allRefs;
  // Same-kind neighbours: children of the parent, or top-level entries of this kind.
  const siblings = (
    entry.parentId
      ? (hb.children.get(entry.parentId) ?? [])
      : (hb.byKind.get(entry.kind) ?? []).filter((x) => !x.parentId)
  ).filter((x) => x.kind === entry.kind && groupOf(x) === groupOf(entry));
  const shownSiblings = !withSiblings || siblings.length <= 1 ? [] : siblings;
  const linkedHere = (hb.backrefs.get(entry.id) ?? []).slice(0, 60);
  if (!refs.length && !shownSiblings.length && !linkedHere.length) return null;
  return (
    <div className={s.sideLinks}>
      {refs.length ? (
        <Card padding="md">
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
        </Card>
      ) : null}
      {shownSiblings.length ? (
        <Card padding="md">
          <h3 className={s.asideTitle}>
            W tej sekcji <span className={s.aside}>{siblings.length}</span>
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
        </Card>
      ) : null}
      {linkedHere.length ? (
        <Card padding="md">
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
        </Card>
      ) : null}
    </div>
  );
}

export function WikiEntryPage() {
  const { entryId = "" } = useParams();
  const location = useLocation();
  const hb = useManifest();
  const wide = useMediaQuery(FINDER_MIN_WIDTH);
  const requested = hb.byId.get(entryId);
  /** pathLevel → its path page (anchored at the level). */
  const summary =
    requested?.kind === "pathLevel" && requested.classPathId
      ? (hb.byId.get(requested.classPathId) ?? requested)
      : requested;
  const anchor =
    requested?.kind === "pathLevel"
      ? `poziom-${requested.level}`
      : location.hash
        ? decodeURIComponent(location.hash.slice(1))
        : "";
  const toFinder = wide && summary && KIND_FINDERS[summary.kind];
  useDocumentTitle(summary?.name ?? "Podręcznik", !toFinder);

  if (toFinder)
    return (
      <Navigate replace to={finderHref(summary.kind, summary.id, anchor)} />
    );

  return (
    <StandaloneEntry id={summary?.id ?? entryId} anchor={anchor} hb={hb} />
  );
}

function StandaloneEntry({
  id,
  anchor,
  hb,
}: { id: string; anchor: string; hb: ManifestIndex }) {
  const result = useEntry(id);
  const entry = result.status === "ready" ? result.entry : undefined;

  useEffect(() => {
    if (!entry) return;
    recordRecentEntry({ id: entry.id, name: entry.name, kind: entry.kind });
    const frame = requestAnimationFrame(() => scrollToEntry(anchor));
    return () => cancelAnimationFrame(frame);
  }, [entry, anchor]);

  if (result.status !== "ready")
    return <EntryPending id={id} result={result} />;

  return <EntryArticle hb={hb} entry={result.entry} />;
}

function scrollToEntry(anchor: string, inPane = false) {
  const el = anchor ? document.getElementById(anchor) : null;
  if (el) {
    el.scrollIntoView({ block: "start" });
    el.classList.add(s.flash);
    window.setTimeout(() => el.classList.remove(s.flash), 1600);
  } else if (inPane ? window.scrollY > 0 : !anchor) {
    window.scrollTo({ top: 0 });
  }
}

function EntryArticle({
  hb,
  entry,
}: { hb: ManifestIndex; entry: HandbookEntry }) {
  const list = entry.parentId
    ? (hb.children.get(entry.parentId) ?? [])
    : (hb.byKind.get(entry.kind) ?? []);
  const i = list.findIndex((x) => x.id === entry.id);
  const siblings = { prev: list[i - 1], next: list[i + 1] };
  const crumbs = crumbTrail(hb, entry, KIND_LABELS[entry.kind]);
  // Eyebrow repeats nothing the breadcrumb already says.
  const context = entryContext(
    hb,
    entry,
    crumbs.ancestors.map((c) => entryTitle(hb, c)),
  );
  const quest = questOf(entry);
  // Tables keep their art in the side column.
  const portrait = entry.kind === "table" ? undefined : headPortrait(hb, entry);
  const itemTable =
    entry.kind === "item" && entry.parentId
      ? hb.byId.get(entry.parentId)
      : undefined;

  return (
    <article
      className={s.entryPage}
      data-kind={entry.kind}
      data-kind-group={kindGroup(entry.kind)}
    >
      <header className={s.entryHead}>
        <Crumbs
          items={[
            crumbs.showKind ? (
              <Link key="kind" to={kindHref(entry.kind)}>
                {KIND_LABELS[entry.kind]}
              </Link>
            ) : null,
            ...crumbs.ancestors.map((c) => (
              <EntryLink key={c.id} id={c.id}>
                {entryTitle(hb, c)}
              </EntryLink>
            )),
          ]}
        />
        <div className={s.titleRow}>
          {portrait ? (
            <EntryPortrait
              key={entry.id}
              image={portrait.image}
              name={portrait.name}
            />
          ) : entryImage(entry) ? (
            <EntryThumb entry={entry} size={48} className={s.titleThumb} />
          ) : (
            <KindIcon kind={entry.kind} size={22} className={s.titleIcon} />
          )}
          <div className={s.grow}>
            <div className={s.titleKind}>
              {KIND_SINGULAR[entry.kind]}
              {entry.kind === "item" && entry.category ? (
                <>
                  {" · "}
                  <Link
                    className={s.itemCategory}
                    to={`${kindHref("item")}?q=${encodeURIComponent(entry.category)}`}
                  >
                    {entry.category}
                  </Link>
                </>
              ) : context ? (
                <span className={s.titleContext}> · {context}</span>
              ) : null}
            </div>
            <Title order={1} className={s.entryTitle}>
              {entryTitle(hb, entry)}
            </Title>
            <SchoolSiblings hb={hb} entry={entry} />
            {itemTable ? (
              <EntryLink id={itemTable.id} className={s.itemTable}>
                <ArrowLeft size={12} aria-hidden /> {entryTitle(hb, itemTable)}
              </EntryLink>
            ) : null}
            {entry.kind === "table" ? (
              <div className={s.headMeta}>
                <PageRef entry={entry} />
                {entry.rows.length ? (
                  <span>
                    {plural(entry.rows.length, [
                      "wiersz",
                      "wiersze",
                      "wierszy",
                    ])}
                  </span>
                ) : null}
              </div>
            ) : null}
          </div>
        </div>
        {entry.kind !== "table" && entry.images?.length && !portrait ? (
          <EntryIllustrations
            images={entry.images}
            name={entryTitle(hb, entry)}
            className={s.headArt}
          />
        ) : null}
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
        ) : null}
        <ChildSections hb={hb} entry={entry} />
        <RefGrid hb={hb} entry={entry} />
        {entry.kind === "ingredient" ? (
          <UsedInRecipes hb={hb} entry={entry} />
        ) : null}

        {siblings.prev || siblings.next ? (
          <nav className={s.prevNext} aria-label="Sąsiednie wpisy">
            {siblings.prev ? (
              <Link to={entryHref(siblings.prev.id)} className={s.prevLink}>
                <span className={s.prevNextLabel}>
                  <ChevronLeft size={14} /> Poprzedni
                </span>
                <span className={s.prevNextName}>
                  {entryTitle(hb, siblings.prev)}
                </span>
              </Link>
            ) : (
              <span />
            )}
            {siblings.next ? (
              <Link to={entryHref(siblings.next.id)} className={s.nextLink}>
                <span className={s.prevNextLabel}>
                  Następny <ChevronRight size={14} />
                </span>
                <span className={s.prevNextName}>
                  {entryTitle(hb, siblings.next)}
                </span>
              </Link>
            ) : null}
          </nav>
        ) : null}
      </div>

      <aside className={s.entrySide}>
        {entry.kind === "table" && entry.images?.length ? (
          <EntryIllustrations
            images={entry.images}
            name={entryTitle(hb, entry)}
            placement="aside"
          />
        ) : null}
        <SideLinks hb={hb} entry={entry} />
      </aside>
    </article>
  );
}

/**
 * The entry as the detail pane of a kind finder: header, facts, text, children and refs in one column.
 * No "W tej sekcji" or prev/next: the finder list beside it already is that.
 */
export function EntryPane({ id, anchor }: { id: string; anchor: string }) {
  const hb = useManifest();
  const result = useEntry(id);
  const entry = result.status === "ready" ? result.entry : undefined;
  useEffect(() => {
    if (!entry) return;
    const frame = requestAnimationFrame(() => scrollToEntry(anchor, true));
    return () => cancelAnimationFrame(frame);
  }, [entry, anchor]);
  if (result.status !== "ready")
    return <EntryPending id={id} result={result} />;
  return <EntryPaneArticle hb={hb} entry={result.entry} />;
}

function EntryPaneArticle({
  hb,
  entry,
}: {
  hb: ManifestIndex;
  entry: HandbookEntry;
}) {
  const parent = entry.parentId ? hb.byId.get(entry.parentId) : undefined;
  const context = entryContext(
    hb,
    entry,
    parent ? [entryTitle(hb, parent)] : [],
  );
  const portrait = headPortrait(hb, entry);
  return (
    <article
      className={s.pane}
      data-kind={entry.kind}
      data-kind-group={kindGroup(entry.kind)}
    >
      <header className={s.paneHead}>
        <div className={s.titleRow}>
          {portrait ? (
            <EntryPortrait
              key={entry.id}
              image={portrait.image}
              name={portrait.name}
            />
          ) : entryImage(entry) ? (
            <EntryThumb entry={entry} size={48} className={s.titleThumb} />
          ) : (
            <KindIcon kind={entry.kind} size={22} className={s.titleIcon} />
          )}
          <div className={s.grow}>
            <div className={s.titleKind}>
              {KIND_SINGULAR[entry.kind]}
              {context ? (
                <span className={s.titleContext}> · {context}</span>
              ) : null}
            </div>
            <Title order={2} className={s.entryTitle}>
              {entryTitle(hb, entry)}
            </Title>
            {parent ? (
              <EntryLink id={parent.id} className={s.paneParent}>
                {entryTitle(hb, parent)}
              </EntryLink>
            ) : null}
            <SchoolSiblings hb={hb} entry={entry} />
          </div>
          <span className={s.paneRef}>
            <PageRef entry={entry} />
          </span>
        </div>
      </header>
      {entry.images?.length && !portrait ? (
        <EntryIllustrations
          key={entry.id}
          images={entry.images}
          name={entryTitle(hb, entry)}
          placement="pane"
        />
      ) : null}
      {entry.kind === "table" ? (
        // Like the entry page: the table itself instead of an infobox (its row count is in the finder row).
        entry.rows.length ? (
          <TableView
            columns={entry.columns}
            rows={entry.rows}
            tableId={entry.id}
          />
        ) : null
      ) : (
        <Infobox hb={hb} entry={entry} inPane />
      )}
      <EntryMainCard entry={entry} quest={questOf(entry)} />
      {entry.kind === "classPath" ? <PathLevels hb={hb} path={entry} /> : null}
      <ChildSections hb={hb} entry={entry} />
      <RefGrid hb={hb} entry={entry} />
      {entry.kind === "ingredient" ? (
        <UsedInRecipes hb={hb} entry={entry} />
      ) : null}
      <SideLinks hb={hb} entry={entry} withSiblings={false} />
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
  const hb = useManifest();
  const hasChildTables = (hb.children.get(entry.id) ?? []).some(
    (c) => c.kind === "table",
  );
  const body =
    entry.kind === "table" ? (
      <TableNotes entry={entry} />
    ) : (
      <EntryBody entry={entry} className={s.entryText} />
    );
  const hasIngredients =
    entry.kind === "recipe" && recipeIngredientLists(entry).length > 0;
  const hasContent =
    quest ||
    hasIngredients ||
    entry.kind === "creature" ||
    (entry.kind === "skill" && entry.ranks?.length) ||
    hasChildTables ||
    Boolean(AREA_SHAPE_IDS[entry.id]) ||
    (entry.kind === "table"
      ? Boolean(tableNotes(entry))
      : Boolean(entry.text?.trim()));
  if (!hasContent) return null;
  return (
    <Card padding="lg" className={s.entryCard}>
      {quest ? <QuestCard quest={quest} entry={entry} /> : null}
      {entry.kind === "creature" ? <CreatureBlock entry={entry} /> : null}
      {body}
      {entry.kind === "recipe" && hasIngredients ? (
        <div className={s.block}>
          <h3 className={s.blockTitle}>{recipeIngredientsTitle(entry)}</h3>
          <RecipeIngredients recipe={entry} />
        </div>
      ) : null}
      {AREA_SHAPE_IDS[entry.id] ? (
        <AreaShapeViz key={entry.id} entryId={entry.id} />
      ) : null}
      {entry.kind === "skill" && entry.ranks?.length ? (
        <div className={s.block}>
          <h3 className={s.blockTitle}>Rangi</h3>
          {entry.ranks.map((r) => (
            <div key={r.rank} className={s.rank}>
              <Badge
                uppercase={false}
                size="sm"
                tone="warning"
                variant="light"
                className={s.rankBadge}
              >
                {r.rank}
              </Badge>
              <div className={s.rankText}>
                {r.text.split(/;\s+/).map((part, i) => (
                  <div key={i}>
                    <InlineText text={part} selfId={entry.id} />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : null}
      <ChildTables entry={entry} />
    </Card>
  );
}
