/**
 * Why: handbook entry rendering shared by wiki pages and quick-find previews: EntryLink (router link that the
 * HoverPreviewLayer picks up), RichText (FORMAT.md markup: paragraphs, lists, sub-headings, **bold**, with
 * auto-linked names), StatCard ("rolls & math" grid), ItemStats (price/weight/damage chips), EntryFacts
 * (activation / Krąg / PU badges), Requirements, QuestCard, alchemy thumbnails and ingredient lists,
 * CreatureBlock, TableView (+ notes callout, child tables) and EntryPreview.
 * Use in: wiki pages, QuickFindDialog, HoverPreviewLayer.
 * Keep out: data loading (use useHandbook) and page layout.
 */
import { Badge, type MantineColor } from "@mantine/core";
import type { HandbookEntry, LabeledFields } from "@wrpg/handbook";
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
import { Link } from "react-router";
import {
  alchemyKey,
  entryImage,
  imageForName,
  parseIngredient,
} from "../lib/alchemyImages";
import {
  KEY_STATS,
  type Quest,
  abilityMeta,
  activationOf,
  bodyText,
  columnKinds,
  creatureAction,
  creatureBody,
  creatureStats,
  orderedFields,
  questOf,
  statFields,
  tableNotes,
} from "../lib/entryText";
import {
  KIND_SINGULAR,
  entryContext,
  entryTitle,
  normalizeName,
  pageLabel,
  roman,
} from "../lib/handbook";
import { entryHref } from "../lib/kinds";
import { linkify, splitBold, stripMarkup, toBlocks } from "../lib/linkify";
import { useHandbook } from "../lib/loadHandbook";
import s from "./Entry.module.css";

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
  const hb = useHandbook();
  const label = children ?? hb?.byId.get(id)?.name ?? id;
  return (
    <Link
      className={cx(s.link, className)}
      to={entryHref(id)}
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
  const hb = useHandbook();
  const linked = (t: string) =>
    !links
      ? t
      : linkify(hb, t, refs, selfId).map((seg, i) =>
          seg.id ? (
            <EntryLink key={i} id={seg.id} noPreview={!previews}>
              {seg.text}
            </EntryLink>
          ) : (
            <Fragment key={i}>{seg.text}</Fragment>
          ),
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
      ? `${text.slice(0, maxChars).trimEnd()}…`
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

const KIND_COLOR: Partial<Record<HandbookEntry["kind"], MantineColor>> = {
  ability: "blue",
  talent: "indigo",
  pathOption: "indigo",
  keyword: "yellow",
  rule: "yellow",
  skill: "teal",
  creature: "red",
  recipe: "grape",
  ingredient: "grape",
  item: "cyan",
  race: "orange",
  origin: "orange",
  class: "orange",
  classPath: "orange",
  table: "gray",
};

export function KindBadge({ entry }: { entry: HandbookEntry }) {
  return (
    <Badge
      size="sm"
      variant="light"
      radius="sm"
      color={KIND_COLOR[entry.kind] ?? "gray"}
      className={s.kindBadge}
    >
      {KIND_SINGULAR[entry.kind]}
    </Badge>
  );
}

const DICE = /\d+d\d+(?:\s*[+-]\s*\d+(?:\/\d+\s*[A-Z]{2,3})?)?/g;

/** Value text with dice expressions emphasized. */
function StatValue({ text }: { text: string }) {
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

/** Facts line for abilities/recipes/talents: activation, circle, PU cost. */
export function EntryFacts({ entry }: { entry: HandbookEntry }) {
  const act = activationOf(entry);
  const circle = entry.kind === "ability" ? entry.circle : undefined;
  const pu = abilityMeta(entry).puCost;
  if (!act && !circle && pu === undefined) return null;
  return (
    <span className={s.facts}>
      {(act?.split("/") ?? []).map((a) => (
        <Badge
          key={a}
          size="sm"
          radius="sm"
          variant={a.startsWith("aktyw") ? "filled" : "light"}
          color={
            a.startsWith("aktyw")
              ? "orange"
              : a.startsWith("pasyw")
                ? "teal"
                : "gray"
          }
          tt="lowercase"
        >
          {a}
        </Badge>
      ))}
      {circle ? (
        <Badge size="sm" radius="sm" variant="outline" color="dark">
          Krąg {roman(circle)}
        </Badge>
      ) : null}
      {pu !== undefined ? (
        <Badge size="sm" radius="sm" variant="light" color="yellow" tt="none">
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
      loading="lazy"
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
  entry: HandbookEntry;
  size?: number;
  className?: string;
}) {
  return (
    <AlchemyThumb src={entryImage(entry)} size={size} className={className} />
  );
}

/** Recipe ingredients: thumbnail, quantity and a link to the ingredient entry when it exists. */
export function IngredientList({
  ingredients,
  compact,
}: {
  ingredients: string[];
  compact?: boolean;
}) {
  const hb = useHandbook();
  const byKey = useMemo(() => {
    const map = new Map<string, string>();
    for (const e of hb?.byKind.get("ingredient") ?? [])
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
              <span className={s.ingQty}>{qty}×</span>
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

/** "Rolls & math" card: the entry's stat fields as a grid, key numbers emphasized. */
export function StatCard({
  fields,
  compact,
}: {
  fields: LabeledFields;
  compact?: boolean;
}) {
  return (
    <dl className={cx(s.stats, compact && s.statsCompact)}>
      {orderedFields(fields).map(([k, v]) => (
        <div key={k} className={cx(s.stat, KEY_STATS.has(k) && s.statKey)}>
          <dt>{k}</dt>
          <dd>
            <StatValue text={v || "—"} />
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** Entry text without the facts already shown by StatCard / CreatureBlock. */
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
  const actions = (entry.actions ?? []).map((a) => ({
    name: a.name,
    ...creatureAction(entry.text, a),
  }));
  return (
    <div className={cx(s.creature, compact && s.creatureCompact)}>
      {entry.size ? (
        <div className={s.facts}>
          <Badge size="sm" radius="sm" variant="light" color="gray">
            istota {entry.size}
          </Badge>
        </div>
      ) : null}
      {stats.core.length ? (
        <div className={s.coreStats}>
          {stats.core.map(([k, v]) => (
            <div key={k}>
              <span>{k}</span>
              <strong>{v}</strong>
            </div>
          ))}
        </div>
      ) : null}
      {stats.other.length ? (
        <StatCard fields={Object.fromEntries(stats.other)} compact />
      ) : null}
      {!compact && actions.length ? (
        <div className={s.actions}>
          <h3>Zdolności</h3>
          {actions.map((a, i) => (
            <div key={i} className={s.action}>
              <div className={s.actionName}>{a.name}</div>
              {a.fields ? <StatCard fields={a.fields} compact /> : null}
              <RichText text={a.text} refs={entry.refs} links={links} />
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
}: {
  columns: string[];
  rows: string[][];
  maxRows?: number;
  /** Table entry id: cells naming one of its `item` children link to that item. */
  tableId?: string;
  compact?: boolean;
}) {
  const hb = useHandbook();
  const shown = maxRows ? rows.slice(0, maxRows) : rows;
  const kinds = useMemo(() => columnKinds(columns, rows), [columns, rows]);
  const itemByName = useMemo(() => {
    const map = new Map<string, string>();
    if (!hb || !tableId) return map;
    for (const c of hb.children.get(tableId) ?? [])
      if (c.kind === "item") map.set(normalizeName(c.name), c.id);
    return map;
  }, [hb, tableId]);
  const alchemyByName = useMemo(() => {
    const map = new Map<string, string>();
    for (const k of ["ingredient", "recipe"] as const)
      for (const e of hb?.byKind.get(k) ?? [])
        map.set(alchemyKey(e.name), e.id);
    return map;
  }, [hb]);
  // Card-per-row on narrow containers only when there are enough columns to be worth it.
  const cards = !compact && columns.length >= 3;
  return (
    <div
      className={cx(s.tableWrap, rows.length > 14 && s.tableTall)}
      data-cards={cards || undefined}
    >
      <table className={s.table}>
        <thead>
          <tr>
            {columns.map((c, i) => (
              <th key={i} data-col={kinds[i]}>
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
                    data-label={columns[j] ?? ""}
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
                      <StatValue text={cell} />
                    ) : (
                      <span className={s.emptyCell}>—</span>
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      {maxRows && rows.length > maxRows ? (
        <div className={s.more}>… i {rows.length - maxRows} wierszy więcej</div>
      ) : null}
    </div>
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
        />
      ) : null}
      <TableNotes entry={entry} compact={compact} links={links} />
    </section>
  );
}

/** Tables whose parent is this entry (FORMAT.md moves inline tables into child `table` entries). */
export function ChildTables({ entry }: { entry: HandbookEntry }) {
  const hb = useHandbook();
  const tables = (hb?.children.get(entry.id) ?? []).filter(
    (c): c is TableEntry => c.kind === "table",
  );
  if (!tables.length) return null;
  return (
    <div className={s.childTables}>
      {tables.map((t) => (
        <TableBlock
          key={t.id}
          entry={t}
          title={
            <EntryLink id={t.id} noPreview>
              {t.name}
            </EntryLink>
          }
        />
      ))}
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

/** Item fields split into short stat chips (price, weight, damage…) and long labeled texts (effects). */
export function itemFacts(entry: ItemEntry): {
  chips: Array<[string, string]>;
  long: Array<[string, string]>;
} {
  const chips: Array<[string, string]> = [];
  const long: Array<[string, string]> = [];
  const text = normalizeName(entry.text ?? "");
  for (const [k, v] of Object.entries(entry.fields ?? {})) {
    const value = v.trim();
    if (!value || k === "Nazwa") continue;
    if (value.length <= SHORT_FIELD) chips.push([k, value]);
    // Effects usually equal the entry text (rendered as the body) — don't show them twice.
    else if (!text.includes(normalizeName(value))) long.push([k, value]);
  }
  return { chips, long };
}

/** Price · weight · damage line for item lists. */
export function itemMetaLine(entry: ItemEntry): string {
  return itemFacts(entry)
    .chips.map(([, v]) => v)
    .join(" · ");
}

export function ItemStats({
  entry,
  compact,
}: {
  entry: ItemEntry;
  compact?: boolean;
}) {
  const { chips, long } = itemFacts(entry);
  if (!chips.length && !long.length && !entry.category) return null;
  return (
    <div className={cx(s.item, compact && s.itemCompact)}>
      {chips.length ? (
        <div className={s.itemChips}>
          {chips.map(([k, v]) => {
            const key = normalizeName(k);
            return (
              <div key={k} className={s.itemChip} data-key={key}>
                <span className={s.itemChipLabel}>
                  {ITEM_ICONS[key] ?? null}
                  {k}
                </span>
                <strong>
                  <StatValue text={v} />
                </strong>
              </div>
            );
          })}
        </div>
      ) : null}
      {long.map(([k, v]) => (
        <div key={k} className={s.itemLong}>
          <span className={s.ingLabel}>{k}</span>
          <RichText text={v} links={!compact} previews={!compact} />
        </div>
      ))}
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
      {fields ? <StatCard fields={fields} compact={compact} /> : null}
      {entry.kind === "item" ? (
        <ItemStats entry={entry} compact={compact} />
      ) : null}
      {entry.kind === "creature" ? (
        <CreatureBlock entry={entry} compact={compact} links={links} />
      ) : null}
      {entry.kind === "recipe" && entry.ingredients?.length ? (
        <IngredientList ingredients={entry.ingredients} compact={compact} />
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
    </>
  );
}

/** Compact preview (hover card, quick-find pane). */
export function EntryPreview({
  entry,
  links = false,
}: {
  entry: HandbookEntry;
  links?: boolean;
}) {
  const hb = useHandbook();
  const title = hb ? entryTitle(hb, entry) : entry.name;
  const context = hb ? entryContext(hb, entry) : undefined;
  const children =
    entry.kind === "pathLevel" || entry.kind === "talentTier"
      ? (hb?.children.get(entry.id) ?? [])
      : [];
  return (
    <div className={s.preview}>
      <div className={s.previewHead}>
        <KindBadge entry={entry} />
        <EntryFacts entry={entry} />
        <span className={s.grow} />
        <PageRef entry={entry} />
      </div>
      <h3 className={s.previewName}>
        <EntryThumb entry={entry} size={28} />
        {title}
      </h3>
      {context ? <div className={s.context}>{context}</div> : null}
      <EntryContent
        entry={entry}
        compact
        previews={false}
        links={links}
        maxChars={1400}
      />
      {children.length ? (
        <ul className={s.previewChildren}>
          {children.map((c) => {
            const body = stripMarkup(bodyText(c));
            return (
              <li key={c.id}>
                <strong>{c.name}</strong>
                {body
                  ? ` — ${body.slice(0, 120)}${body.length > 120 ? "…" : ""}`
                  : ""}
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
