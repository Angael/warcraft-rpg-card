/**
 * Why: handbook entry rendering shared by wiki pages and quick-find previews: EntryLink (router link that the
 * HoverPreviewLayer picks up), RichText (FORMAT.md markup: paragraphs, lists, sub-headings, **bold**, with
 * auto-linked names), StatList (calm label/value stat block), ItemStats (price/weight/damage rows), EntryFacts
 * (activation / Krąg / PU badges), Requirements, QuestCard, alchemy thumbnails and ingredient lists,
 * CreatureBlock, TableView (+ notes callout, child tables) and EntryPreview.
 * Use in: wiki pages, QuickFindDialog, HoverPreviewLayer.
 * Summary lookups supply links and metadata. Inline sections load only the full entries they render.
 */
import { FormulaText } from "@/components/shared/FormulaText";
import { getCatalogCreature } from "@/domain/companions/creatureCatalog";
import { Badge, Table, type Tone } from "@/ui";
import {
  type HandbookEntry,
  type LabeledFields,
  stripLinks,
} from "@wrpg/handbook";
import {
  Coins,
  Gift,
  ScrollText,
  Shield,
  Swords,
  TriangleAlert,
  Weight,
} from "lucide-react";
import { Fragment, type ReactNode, useMemo, useState } from "react";
import { Link, useLocation } from "react-router";
import {
  alchemyKey,
  entryImage,
  entryThumbSrc,
  imageForName,
  parseIngredient,
} from "../lib/alchemyImages";
import {
  type Quest,
  abilityMeta,
  activationOf,
  bodyText,
  columnKinds,
  creatureAction,
  creatureBody,
  creatureStats,
  normActivation,
  orderedFields,
  questOf,
  recipeIngredientLists,
  statFields,
  tableNotes,
} from "../lib/entryText";
import {
  KIND_SINGULAR,
  type WikiEntry,
  childCounts,
  entryContext,
  entryTitle,
  normalizeName,
  pageLabel,
  roman,
} from "../lib/handbook";
import {
  MOUNTS_HREF,
  countLabel,
  entryHref,
  isSamePageHref,
} from "../lib/kinds";
import { linkify, splitBold, stripMarkup, toBlocks } from "../lib/linkify";
import {
  type WikiIndex,
  getEntries,
  getEntry,
  wikiIndex,
} from "../lib/wikiIndex";
import type { WikiSummary } from "../lib/wikiSummary";
import s from "./Entry.module.css";
import { KindIcon, kindGroup } from "./KindMarker";

const cx = (...names: Array<string | false | undefined>) =>
  names.filter(Boolean).join(" ");

export function EntryLink({
  id,
  children,
  className,
  noPreview,
}: {
  id: string;
  children?: ReactNode;
  className?: string;
  noPreview?: boolean;
}) {
  const hb = wikiIndex;
  const { pathname } = useLocation();
  const href = entryHref(id);
  const label = children ?? hb.byId.get(id)?.name ?? id;
  // A link to the page already open is a no-op: render plain text, no link, no preview.
  if (isSamePageHref(href, pathname))
    return <span className={className}>{label}</span>;
  return (
    <Link
      className={cx(s.link, className)}
      to={href}
      data-entry-id={noPreview ? undefined : id}
    >
      {label}
    </Link>
  );
}

export function PageRef({
  entry,
}: {
  entry: Pick<HandbookEntry, "page" | "pageEnd">;
}) {
  return (
    <span className={s.page} title="Strona w podręczniku">
      {pageLabel(entry)}
    </span>
  );
}

/** `text.slice(0, max)`, backed off so it never ends inside `[[text|kind:id]]` link markup. */
function cutOutsideLink(text: string, max: number): string {
  const head = text.slice(0, max);
  const open = head.lastIndexOf("[[");
  return open > head.lastIndexOf("]]") ? head.slice(0, open) : head;
}

function Inline({
  text,
  refs,
  selfId,
  previews,
  links,
}: {
  text: string;
  refs?: string[];
  selfId?: string;
  previews: boolean;
  links: boolean;
}) {
  const hb = wikiIndex;
  const linked = (t: string) =>
    !links ? (
      <FormulaText text={stripLinks(t)} />
    ) : (
      linkify(hb, t, refs, selfId).map((seg, i) =>
        seg.id ? (
          <EntryLink key={i} id={seg.id} noPreview={!previews}>
            {seg.text}
          </EntryLink>
        ) : (
          <FormulaText key={i} text={seg.text} />
        ),
      )
    );
  return (
    <>
      {splitBold(text).map((run, i) =>
        run.bold ? (
          <strong key={i} className={s.term}>
            {linked(run.text)}
          </strong>
        ) : (
          <Fragment key={i}>{linked(run.text)}</Fragment>
        ),
      )}
    </>
  );
}

/** Inline text with **bold** and auto-links (for short strings: requirements, quest, cells). */
export function InlineText({
  text,
  refs,
  selfId,
  previews = true,
  links = true,
}: {
  text: string;
  refs?: string[];
  selfId?: string;
  previews?: boolean;
  links?: boolean;
}) {
  return (
    <Inline
      text={text}
      refs={refs}
      selfId={selfId}
      previews={previews}
      links={links}
    />
  );
}

export function RichText({
  text,
  refs,
  selfId,
  previews = true,
  links = true,
  maxChars,
  className,
}: {
  text: string;
  refs?: string[];
  selfId?: string;
  /** Hover previews on links (off inside previews to avoid chains). */
  previews?: boolean;
  /** Render cross-links at all (off in the quick-find preview). */
  links?: boolean;
  maxChars?: number;
  className?: string;
}) {
  const shown =
    maxChars && text.length > maxChars
      ? `${cutOutsideLink(text, maxChars).trimEnd()}…`
      : text;
  const inline = (t: string) => (
    <Inline
      text={t}
      refs={refs}
      selfId={selfId}
      previews={previews}
      links={links}
    />
  );
  return (
    <div className={cx(s.rich, className)}>
      {toBlocks(shown).map((b, i) =>
        b.type === "p" ? (
          <p key={i}>{inline(b.text)}</p>
        ) : b.type === "h" ? (
          <h3 key={i} className={s.subHeading}>
            {inline(b.text)}
          </h3>
        ) : b.type === "ol" ? (
          <ol key={i} start={b.start}>
            {b.items.map((item, j) => (
              <li key={j}>{inline(item)}</li>
            ))}
          </ol>
        ) : (
          <ul key={i}>
            {b.items.map((item, j) => (
              <li key={j}>{inline(item)}</li>
            ))}
          </ul>
        ),
      )}
    </div>
  );
}

/** Stat fields for ability-like kinds, creature stats otherwise. */
export function fieldsOf(e: HandbookEntry): LabeledFields | undefined {
  const f = statFields(e);
  if (f) return f;
  if (e.kind === "creature" && e.stats) return e.stats;
  return undefined;
}

const KIND_COLOR: Partial<Record<HandbookEntry["kind"], Tone>> = {
  ability: "info",
  talent: "info",
  pathOption: "info",
  keyword: "warning",
  rule: "warning",
  skill: "success",
  creature: "danger",
  recipe: "magic",
  ingredient: "magic",
  item: "info",
  race: "accent",
  origin: "accent",
  class: "accent",
  classPath: "accent",
  table: "neutral",
};

export function KindBadge({ entry }: { entry: HandbookEntry }) {
  return (
    <Badge
      size="sm"
      variant="light"
      tone={KIND_COLOR[entry.kind] ?? "neutral"}
      className={s.kindBadge}
    >
      {KIND_SINGULAR[entry.kind]}
    </Badge>
  );
}

const DICE = /\d+d\d+(?:\s*[+-]\s*\d+(?:\/\d+\s*[A-Z]{2,3})?)?/g;

/**
 * Value text with character formulas resolved and dice expressions emphasized. Manual links
 * ("[[osłona|keyword:oslona]]") become entry links, or their plain text when `links` is off.
 */
function StatValue({ text, links }: { text: string; links?: boolean }) {
  // Long values (table cells, crafting effects) may hold paragraphs and lists.
  if (text.includes("\n")) return <RichText text={text} links={!!links} />;
  if (!links || !text.includes("[["))
    return (
      <FormulaText text={stripLinks(text)} standalone renderText={diceText} />
    );
  return linkify(wikiIndex, text).map((seg, i) =>
    seg.id ? (
      <EntryLink key={i} id={seg.id}>
        {seg.text}
      </EntryLink>
    ) : (
      <FormulaText key={i} text={seg.text} renderText={diceText} />
    ),
  );
}

function diceText(text: string): ReactNode {
  const out: ReactNode[] = [];
  let pos = 0;
  for (const m of text.matchAll(DICE)) {
    if (m.index > pos) out.push(text.slice(pos, m.index));
    out.push(
      <span key={m.index} className={s.dice}>
        {m[0]}
      </span>,
    );
    pos = m.index + m[0].length;
  }
  if (pos < text.length) out.push(text.slice(pos));
  return <>{out}</>;
}

/** "aktywna" / "pasywna" / other activation marker as a small badge. */
export function ActivationBadge({ value }: { value: string }) {
  const active = value.startsWith("aktyw");
  return (
    <Badge
      size="sm"
      variant={active ? "filled" : "light"}
      tone={
        active ? "accent" : value.startsWith("pasyw") ? "success" : "neutral"
      }
    >
      {value}
    </Badge>
  );
}

/** Facts line for abilities/recipes/talents: activation, circle, PU cost. */
export function EntryFacts({
  entry,
  hideCircle,
}: {
  entry: WikiEntry;
  /** Set where the list is already grouped by Krąg. */
  hideCircle?: boolean;
}) {
  const act =
    "summary" in entry
      ? (normActivation(entry.activation) ?? entry.fallbackActivation)
      : activationOf(entry);
  const circle =
    entry.kind === "ability" && !hideCircle ? entry.circle : undefined;
  const pu =
    "summary" in entry
      ? (entry.puCost ?? entry.fallbackPuCost)
      : abilityMeta(entry).puCost;
  if (!act && !circle && pu === undefined) return null;
  return (
    <span className={s.facts}>
      {(act?.split("/") ?? []).map((a) => (
        <ActivationBadge key={a} value={a} />
      ))}
      {circle ? (
        <Badge size="sm" variant="outline" tone="neutral">
          Krąg {roman(circle)}
        </Badge>
      ) : null}
      {pu !== undefined ? (
        <Badge size="sm" variant="light" tone="warning">
          {puLabel(pu)}
        </Badge>
      ) : null}
    </span>
  );
}

export const puLabel = (pu: number) =>
  pu === 0 ? "Brak kosztu PU" : `${String(pu).replace(".", ",")} PU`;

/** Requirements / restrictions, auto-linked ("zdolność „Teleportacja”" → link). */
export function Requirements({
  entry,
  compact,
  links = true,
}: {
  entry: HandbookEntry;
  compact?: boolean;
  links?: boolean;
}) {
  const { requirements } = abilityMeta(entry);
  if (!requirements.length) return null;
  return (
    <div className={cx(s.req, compact && s.reqCompact)}>
      <span className={s.reqLabel}>
        <TriangleAlert size={13} aria-hidden="true" />
        Wymagania
      </span>
      <ul>
        {requirements.map((x, i) => (
          <li key={i}>
            <InlineText
              text={x}
              refs={entry.refs}
              selfId={entry.id}
              links={links}
              previews={!compact}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Quest ability: task (!) and reward (?) as one card. */
export function QuestCard({
  quest,
  entry,
  compact,
  links = true,
}: {
  quest: Quest;
  entry: HandbookEntry;
  compact?: boolean;
  links?: boolean;
}) {
  const part = (
    mark: string,
    label: string,
    icon: ReactNode,
    text: string,
    cls: string,
  ) => (
    <div className={cx(s.questPart, cls)}>
      <div className={s.questHead}>
        <span className={s.questMark} aria-hidden="true">
          {mark}
        </span>
        {icon}
        {label}
      </div>
      <RichText
        text={text}
        refs={entry.refs}
        selfId={entry.id}
        links={links}
        previews={!compact}
        className={s.questText}
      />
    </div>
  );
  return (
    <section
      className={cx(s.quest, compact && s.questCompact)}
      aria-label="Zadanie"
    >
      {part("!", "Zadanie", <ScrollText size={14} />, quest.task, s.questTask)}
      {part("?", "Nagroda", <Gift size={14} />, quest.reward, s.questReward)}
    </section>
  );
}

/** Small square icon for an ingredient / recipe; hides itself when the file is missing. */
export function AlchemyThumb({
  src,
  size = 32,
  className,
}: {
  src?: string;
  size?: number;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) return null;
  return (
    <img
      src={src}
      alt=""
      width={size}
      height={size}
      loading="eager"
      decoding="async"
      className={cx(s.thumb, className)}
      onError={() => setFailed(true)}
    />
  );
}

export function EntryThumb({
  entry,
  size,
  className,
}: {
  entry: WikiEntry;
  size?: number;
  className?: string;
}) {
  return (
    <AlchemyThumb
      src={entryThumbSrc(entry)}
      size={size}
      className={cx(!entryImage(entry) && s.portrait, className)}
    />
  );
}

/** Recipe ingredients: thumbnail, quantity and a link to the ingredient entry when it exists. */
function IngredientList({
  ingredients,
  compact,
}: {
  ingredients: string[];
  compact?: boolean;
}) {
  const hb = wikiIndex;
  const byKey = useMemo(() => {
    const map = new Map<string, string>();
    for (const e of hb.byKind.get("ingredient") ?? [])
      map.set(alchemyKey(e.name), e.id);
    return map;
  }, [hb]);
  return (
    <ul className={cx(s.ingList, compact && s.ingListCompact)}>
      {ingredients.map((raw, i) => {
        const { qty, name } = parseIngredient(raw);
        const id = byKey.get(alchemyKey(name));
        return (
          <li key={i}>
            <span className={s.ingIcon}>
              <AlchemyThumb src={imageForName(name)} size={compact ? 22 : 30} />
            </span>
            {qty !== undefined ? (
              <span className={s.ingQty}>
                {qty.includes("/") ? qty : `${qty}×`}
              </span>
            ) : null}
            {id ? (
              <EntryLink id={id} noPreview={compact}>
                {name}
              </EntryLink>
            ) : (
              <span>{name}</span>
            )}
          </li>
        );
      })}
    </ul>
  );
}

/** Section title for a recipe's ingredients: one list → "Składniki", alternative sets → "Receptury". */
export function recipeIngredientsTitle(
  recipe: Extract<HandbookEntry, { kind: "recipe" }>,
) {
  return recipeIngredientLists(recipe).length > 1 ? "Receptury" : "Składniki";
}

/**
 * Shared ingredient display for recipe pages, cards and previews. Alternative ingredient sets render
 * as plain rows; joined by a small "lub" (the full page titles them via `recipeIngredientsTitle`).
 */
export function RecipeIngredients({
  recipe,
  compact,
}: {
  recipe: Extract<HandbookEntry, { kind: "recipe" }>;
  compact?: boolean;
}) {
  const lists = recipeIngredientLists(recipe);
  if (lists.length <= 1) {
    return lists[0] ? (
      <IngredientList ingredients={lists[0]} compact={compact} />
    ) : null;
  }
  return (
    <div className={s.ingVariants}>
      {lists.map((ingredients, i) => (
        <Fragment key={i}>
          {i > 0 ? <div className={s.ingOr}>lub</div> : null}
          <IngredientList ingredients={ingredients} compact={compact} />
        </Fragment>
      ))}
    </div>
  );
}

const ACCENT_STATS = new Set(["Obrażenia", "Leczenie"]);

/**
 * Stat block for abilities, race/origin/class fields, creature stats and item fields: a borderless
 * two-column key/value table (no headers). Damage/healing rows get a subtle accent tint.
 * `inline` (cards, previews) uses tighter spacing; narrow containers stack label above value.
 */
export function StatList({
  fields,
  inline,
  links = !inline,
  className,
}: {
  fields: LabeledFields | Array<[string, string]>;
  inline?: boolean;
  /** Render manual links in values (off in cards and previews, which are links themselves). */
  links?: boolean;
  className?: string;
}) {
  const all = (Array.isArray(fields) ? fields : orderedFields(fields)).filter(
    ([, v]) => v?.trim(),
  );
  if (!all.length) return null;
  return (
    <div className={cx(s.statList, inline && s.statListInline, className)}>
      <dl className={s.statRows}>
        {all.map(([k, v]) => (
          <div
            key={k}
            className={s.statRow}
            data-tone={ACCENT_STATS.has(k) ? "accent" : undefined}
          >
            <dt>{k}</dt>
            <dd>
              <StatValue text={v} links={links} />
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/** Entry text without the facts already shown by StatList / CreatureBlock. */
export function EntryBody({
  entry,
  maxChars,
  previews,
  links,
  className,
}: {
  entry: HandbookEntry;
  maxChars?: number;
  previews?: boolean;
  links?: boolean;
  className?: string;
}) {
  const text =
    entry.kind === "creature" && entry.stats
      ? creatureBody(entry)
      : bodyText(entry);
  if (!text) return null;
  return (
    <RichText
      text={text}
      refs={entry.refs}
      selfId={entry.id}
      previews={previews}
      links={links}
      maxChars={maxChars}
      className={className}
    />
  );
}

type CreatureEntry = Extract<HandbookEntry, { kind: "creature" }>;

export function CreatureBlock({
  entry,
  compact,
  links = true,
}: {
  entry: CreatureEntry;
  compact?: boolean;
  links?: boolean;
}) {
  const stats = creatureStats(entry.stats ?? {});
  const actions = (entry.actions ?? []).map((a) => {
    const parsed = creatureAction(entry.text, a);
    return {
      name: a.name,
      activation: normActivation(a.activation),
      text: parsed.text,
      fields:
        a.fields && Object.keys(a.fields).length ? a.fields : parsed.fields,
    };
  });
  return (
    <div className={cx(s.creature, compact && s.creatureCompact)}>
      {stats.core.length ? (
        <div
          className={cx(
            s.coreStats,
            stats.core.some(([, v]) => !/^[\d\s+-]*$/.test(v)) &&
              s.coreStatsFormula,
          )}
        >
          {stats.core.map(([k, v]) => (
            <div key={k}>
              <span>{k}</span>
              <strong>{v}</strong>
            </div>
          ))}
        </div>
      ) : null}
      {stats.other.length || entry.size || entry.type ? (
        <StatList
          fields={[
            ...(entry.type
              ? ([["Rodzaj", entry.type]] as Array<[string, string]>)
              : []),
            ...(entry.size
              ? ([["Rozmiar", entry.size]] as Array<[string, string]>)
              : []),
            ...stats.other,
          ]}
          inline={compact}
        />
      ) : null}
      {!compact && links && getCatalogCreature(entry.id)?.mount ? (
        <Link className={s.link} to={MOUNTS_HREF}>
          Porównaj z innymi wierzchowcami
        </Link>
      ) : null}
      {!compact && actions.length ? (
        <div className={s.actions}>
          <h3 className={s.sectionLabel}>Zdolności</h3>
          {actions.map((a, i) => (
            <div key={i} className={s.action}>
              <div className={s.actionHead}>
                <span className={s.actionName}>{a.name}</span>
                {a.activation ? <ActivationBadge value={a.activation} /> : null}
              </div>
              {a.fields ? <StatList fields={a.fields} inline /> : null}
              {a.text ? (
                <RichText
                  text={a.text}
                  refs={entry.refs}
                  selfId={entry.id}
                  links={links}
                />
              ) : null}
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}

export function TableView({
  columns,
  rows,
  maxRows,
  tableId,
  compact,
  links = true,
}: {
  columns: string[];
  rows: string[][];
  maxRows?: number;
  /** Table entry id: cells naming one of its `item` children link to that item. */
  tableId?: string;
  compact?: boolean;
  links?: boolean;
}) {
  const hb = wikiIndex;
  const shown = maxRows ? rows.slice(0, maxRows) : rows;
  const kinds = useMemo(() => columnKinds(columns, rows), [columns, rows]);
  const itemByName = useMemo(() => {
    const map = new Map<string, string>();
    if (!tableId) return map;
    for (const c of hb.children.get(tableId) ?? [])
      if (c.kind === "item") map.set(normalizeName(c.name), c.id);
    return map;
  }, [hb, tableId]);
  const alchemyByName = useMemo(() => {
    const map = new Map<string, string>();
    for (const k of ["ingredient", "recipe"] as const)
      for (const e of hb.byKind.get(k) ?? []) map.set(alchemyKey(e.name), e.id);
    return map;
  }, [hb]);
  // Card-per-row on narrow containers only when there are enough columns to be worth it.
  const cards = !compact && columns.length >= 3;
  return (
    <Table
      wrapperClassName={s.tableWrap}
      maxHeight={rows.length > 14 ? "min(75vh, 720px)" : undefined}
      stackOnNarrow={cards}
      footer={
        maxRows && rows.length > maxRows
          ? `… i ${rows.length - maxRows} wierszy więcej`
          : undefined
      }
    >
      <thead>
        <tr>
          {columns.map((c, i) => (
            <th
              key={i}
              data-col={kinds[i]}
              data-align={kinds[i] === "num" ? "end" : undefined}
            >
              {c}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {shown.map((r, i) => (
          <tr key={i}>
            {r.map((cell, j) => {
              const alchemyId =
                j === 0 ? alchemyByName.get(alchemyKey(cell)) : undefined;
              const itemId = itemByName.get(normalizeName(cell)) ?? alchemyId;
              return (
                <td
                  key={j}
                  data-col={kinds[j]}
                  data-align={kinds[j] === "num" ? "end" : undefined}
                  data-label={columns[j] ?? ""}
                  data-primary={j === 0 || undefined}
                  className={j === 0 ? s.firstCol : undefined}
                >
                  {itemId ? (
                    <span className={s.cellWithThumb}>
                      {alchemyId ? (
                        <AlchemyThumb src={imageForName(cell)} size={24} />
                      ) : null}
                      <EntryLink id={itemId}>{cell}</EntryLink>
                    </span>
                  ) : cell ? (
                    cell.includes("\n") ? (
                      <RichText
                        text={cell}
                        selfId={tableId}
                        previews={!compact}
                        links={links}
                      />
                    ) : cell.includes("[[") ? (
                      <InlineText
                        text={cell}
                        selfId={tableId}
                        previews={!compact}
                        links={links}
                      />
                    ) : (
                      <StatValue text={cell} />
                    )
                  ) : (
                    <span className={s.emptyCell}>—</span>
                  )}
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
    </Table>
  );
}

type TableEntry = Extract<HandbookEntry, { kind: "table" }>;

/** Notes kept in a table's `text` (FORMAT cleanup applied); nothing when empty. */
export function TableNotes({
  entry,
  compact,
  links,
}: {
  entry: TableEntry;
  compact?: boolean;
  links?: boolean;
}) {
  const notes = tableNotes(entry);
  if (!notes) return null;
  return (
    <aside className={cx(s.notes, compact && s.notesCompact)}>
      <div className={s.notesLabel}>Uwagi</div>
      <RichText
        text={notes}
        refs={entry.refs}
        selfId={entry.id}
        links={links}
        previews={!compact}
        maxChars={compact ? 400 : undefined}
      />
    </aside>
  );
}

/** A table entry rendered as a block: table first, then its notes. */
export function TableBlock({
  entry,
  compact,
  links,
  title,
}: {
  entry: TableEntry;
  compact?: boolean;
  links?: boolean;
  /** Heading above the table (child tables inside a parent page). */
  title?: ReactNode;
}) {
  return (
    <section className={s.tableBlock} id={title ? entry.id : undefined}>
      {title ? <h3 className={s.tableTitle}>{title}</h3> : null}
      {entry.rows.length ? (
        <TableView
          columns={entry.columns}
          rows={entry.rows}
          maxRows={compact ? 10 : undefined}
          tableId={entry.id}
          compact={compact}
          links={links}
        />
      ) : null}
      <TableNotes entry={entry} compact={compact} links={links} />
    </section>
  );
}

/** Tables whose parent is this entry (FORMAT.md moves inline tables into child `table` entries). */
export function ChildTables({ entry }: { entry: HandbookEntry }) {
  const hb = wikiIndex;
  const tables = (hb.children.get(entry.id) ?? []).filter(
    (c) => c.kind === "table",
  );
  if (!tables.length) return null;
  return (
    <div className={s.childTables}>
      {getEntries(tables.map((table) => table.id)).map((t) =>
        t.kind === "table" ? (
          <TableBlock
            key={t.id}
            entry={t}
            title={
              <EntryLink id={t.id} noPreview>
                {t.name}
              </EntryLink>
            }
          />
        ) : null,
      )}
    </div>
  );
}

type ItemEntry = Extract<HandbookEntry, { kind: "item" }>;

const ITEM_ICONS: Record<string, ReactNode> = {
  cena: <Coins size={13} />,
  koszt: <Coins size={13} />,
  waga: <Weight size={13} />,
  obrazenia: <Swords size={13} />,
  pancerz: <Shield size={13} />,
};
const SHORT_FIELD = 40;

/** Item fields split into short stat rows (price, weight, damage…) and long labeled texts (effects). */
export function itemFacts(entry: ItemEntry): {
  short: Array<[string, string]>;
  long: Array<[string, string]>;
} {
  const short: Array<[string, string]> = [];
  const long: Array<[string, string]> = [];
  // Compare against the visible text: `[[ataku podstawowego|ability:x]]` → "ataku podstawowego".
  const text = normalizeName(
    (entry.text ?? "").replace(/\[\[([^|\]]+)\|[^\]]+\]\]/g, "$1"),
  );
  for (const [k, v] of Object.entries(entry.fields ?? {})) {
    const value = v.trim();
    if (!value || k === "Nazwa") continue;
    if (value.length <= SHORT_FIELD) short.push([k, value]);
    // Effects usually equal the entry text (rendered as the body) — don't show them twice.
    else if (!text.includes(normalizeName(value))) long.push([k, value]);
  }
  return { short, long };
}

export function ItemStats({
  entry,
  compact,
}: {
  entry: ItemEntry;
  compact?: boolean;
}) {
  const { short, long } = itemFacts(entry);
  if (!short.length && !long.length) return null;
  return (
    <div className={cx(s.statList, compact && s.statListInline)}>
      <dl className={s.statRows}>
        {short.map(([k, v]) => (
          <div
            key={k}
            className={s.statRow}
            data-tone={ACCENT_STATS.has(k) ? "accent" : undefined}
          >
            <dt>
              <span className={s.itemLabel}>
                {ITEM_ICONS[normalizeName(k)]}
                {k}
              </span>
            </dt>
            <dd>
              <StatValue text={v} />
            </dd>
          </div>
        ))}
        {long.map(([k, v]) => (
          <div key={k} className={s.statRow} data-long>
            <dt>{k}</dt>
            <dd>
              <RichText
                text={v}
                selfId={entry.id}
                links={!compact}
                previews={!compact}
              />
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/**
 * Full content of an entry in one flow (previews, cards): requirements, stat card, item / creature blocks,
 * recipe ingredients, quest card, body and table. Entry pages compose the same pieces into an infobox
 * layout instead (WikiEntryPage).
 */
export function EntryContent({
  entry,
  compact,
  maxChars,
  previews,
  links,
  bodyClassName,
}: {
  entry: HandbookEntry;
  compact?: boolean;
  maxChars?: number;
  previews?: boolean;
  links?: boolean;
  bodyClassName?: string;
}) {
  const fields =
    entry.kind === "creature" || entry.kind === "item"
      ? undefined
      : fieldsOf(entry);
  const quest = questOf(entry);
  if (entry.kind === "table")
    return <TableBlock entry={entry} compact={compact} links={links} />;
  return (
    <>
      <Requirements entry={entry} compact={compact} links={links} />
      {fields ? (
        <StatList fields={fields} inline={compact} links={links && !compact} />
      ) : null}
      {entry.kind === "item" ? (
        <ItemStats entry={entry} compact={compact} />
      ) : null}
      {entry.kind === "creature" ? (
        <CreatureBlock entry={entry} compact={compact} links={links} />
      ) : null}
      {quest ? (
        <QuestCard
          quest={quest}
          entry={entry}
          compact={compact}
          links={links}
        />
      ) : null}
      <EntryBody
        entry={entry}
        maxChars={maxChars}
        previews={previews}
        links={links}
        className={bodyClassName}
      />
      {entry.kind === "recipe" ? (
        <RecipeIngredients recipe={entry} compact={compact} />
      ) : null}
    </>
  );
}

/** True when the entry has something of its own to show (text, stats, table, quest…), not only children. */
export function hasOwnContent(entry: HandbookEntry): boolean {
  if (entry.kind === "table")
    return entry.rows.length > 0 || Boolean(tableNotes(entry));
  if (entry.kind === "creature") return true;
  if (entry.kind === "recipe" && recipeIngredientLists(entry).length)
    return true;
  if (entry.kind === "item" && itemFacts(entry).short.length) return true;
  return Boolean(fieldsOf(entry) || questOf(entry) || bodyText(entry));
}

const PREVIEW_CHILDREN = 8;

/** Compact preview (hover card, quick-find pane). Entries without text fall back to children / refs. */
export function EntryPreview({
  entry,
  links = false,
}: {
  entry: HandbookEntry;
  links?: boolean;
}) {
  const hb = wikiIndex;
  const title = entryTitle(hb, entry);
  const context = entryContext(hb, entry);
  const kids = (hb.children.get(entry.id) ?? []).filter(
    (c) => c.kind !== "table",
  );
  const counts = childCounts(hb, entry.id);
  const own = hasOwnContent(entry);
  const detailed = entry.kind === "pathLevel" || entry.kind === "talentTier";
  const refs = own
    ? []
    : (entry.refs ?? []).flatMap((r) => hb.byId.get(r) ?? []);
  const list = detailed || !own ? (kids.length ? kids : refs) : [];
  return (
    <div className={s.preview} data-kind-group={kindGroup(entry.kind)}>
      <div className={s.previewHead}>
        <KindIcon kind={entry.kind} size={15} />
        <div className={s.previewTitles}>
          <div className={s.previewKind}>
            {KIND_SINGULAR[entry.kind]}
            {context ? <span> · {context}</span> : null}
          </div>
          <h3 className={s.previewName}>
            <EntryThumb entry={entry} size={24} />
            {title}
          </h3>
        </div>
        <PageRef entry={entry} />
      </div>
      <EntryFacts entry={entry} />
      {counts.length && !detailed ? (
        <div className={s.previewCounts}>
          {counts.map(([k, n]) => (
            <span key={k} data-kind-group={kindGroup(k)}>
              {countLabel(k, n)}
            </span>
          ))}
        </div>
      ) : null}
      <div className={s.previewBody}>
        <EntryContent
          entry={entry}
          compact
          previews={false}
          links={links}
          maxChars={900}
        />
      </div>
      {list.length ? (
        <PreviewChildren
          hb={hb}
          list={list}
          title={title}
          detailed={detailed}
        />
      ) : null}
    </div>
  );
}

function PreviewChildren({
  hb,
  list,
  title,
  detailed,
}: {
  hb: WikiIndex;
  list: WikiSummary[];
  title: string;
  detailed: boolean;
}) {
  const shown = list.slice(0, PREVIEW_CHILDREN);
  const ids = shown
    .filter((c) => detailed || c.kind === "pathLevel")
    .map((c) => c.id);
  const loadedIds = new Set(ids);
  return (
    <ul className={s.previewChildren}>
      {shown.map((c) => {
        const loaded = loadedIds.has(c.id) ? getEntry(c.id) : undefined;
        const body = detailed && loaded ? stripMarkup(bodyText(loaded)) : "";
        // Own children drop the "<parent> · " prefix: the header already names the parent.
        const full = entryTitle(hb, c);
        const label = full.startsWith(`${title} · `)
          ? full.slice(title.length + 3)
          : full;
        // A path level has no text of its own; sum it up by its options.
        const grand =
          detailed || c.kind !== "pathLevel"
            ? []
            : (hb.children.get(c.id) ?? []).filter((g) => g.kind !== "table");
        const choose = loaded?.kind === "pathLevel" ? loaded.choose : undefined;
        return (
          <li key={c.id} className={grand.length ? s.previewRow : undefined}>
            <strong>{label}</strong>
            {grand.length ? (
              <span>
                {choose ? (
                  <span className={s.previewChoose}>wybierz {choose}: </span>
                ) : null}
                {grand.map((g) => g.name).join(" / ")}
              </span>
            ) : body ? (
              ` — ${body.slice(0, 110)}${body.length > 110 ? "…" : ""}`
            ) : (
              ""
            )}
          </li>
        );
      })}
      {list.length > PREVIEW_CHILDREN ? (
        <li className={s.previewMore}>
          … i {list.length - PREVIEW_CHILDREN} więcej
        </li>
      ) : null}
    </ul>
  );
}
