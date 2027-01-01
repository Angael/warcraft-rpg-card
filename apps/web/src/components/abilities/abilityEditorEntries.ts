/**
 * Why: the ability editor's list: every ability of the character's books (owned or not) by book and
 * circle, then the owned ones outside those books (race, origin, path, lost books, custom) by source.
 * Joins the book offers (what can be bought) with the sheet's ability rows (what the character has).
 * Use in: AbilityEditorModal (Finder groups, detail pane).
 * Keep out: book access rules (domain/abilities/abilityBook.ts), store access, React.
 */
import type { AbilityListItem } from "@/components/abilities/AbilityList";
import { offeredChanceBonuses } from "@/components/abilities/derivedAbilityView";
import {
  type BookOffer,
  type BookSection,
  circleLabel,
} from "@/domain/abilities/abilityBook";
import {
  type HandbookAbility,
  type ResolvedAbility,
  handbookAbility,
  resolveAbility,
} from "@/domain/abilities/handbookAbilities";
import {
  type CharacterDerived,
  sourceLabel,
} from "@/domain/engine/characterDerived";
import type { ChanceBonus } from "@/lib/formula";
import { fuzzySearch } from "@/lib/fuzzy";

/**
 * How the character has an ability: paid for with PU, given by a race/class/path (free), written by
 * the player, or kept from an old save.
 */
export type Ownership = "bought" | "granted" | "custom" | "legacy";

export interface EditorEntry {
  /** The handbook id (stable through buying and removing), or the sheet row's key. */
  key: string;
  ability: ResolvedAbility;
  catalog?: HandbookAbility;
  /** Set when one of the character's books has it. */
  offer?: BookOffer;
  /** The sheet row, when owned. */
  item?: AbilityListItem;
  ownership?: Ownership;
  /** Not owned: the chance bonuses it would have once bought. */
  chanceBonuses?: ChanceBonus[];
  /** What grants it, as labels ("Rasa: Orkowie"). */
  grantedBy: string[];
  /** What took it away, as labels; empty when it is not lost. */
  lostBy: string[];
  /** The player's own save entry: can be removed (a granted one comes back by itself). */
  removable: boolean;
  /** "Oręż · Krąg I", "Orkowie", "Własne". */
  place: string;
}

export interface EditorGroup {
  key: string;
  title: string;
  note?: string;
  level: 1 | 2;
  /** The book the group belongs to; unset for abilities outside the character's books. */
  schoolId?: BookSection["schoolId"];
  /** Owned / all abilities of the group (its sub-groups included), whatever the filter shows. */
  owned: number;
  total: number;
  entries: EditorEntry[];
}

export type EditorFilter = "all" | "owned" | "available";

const CUSTOM_LABEL = "Własne";

const ownedFields = (
  item: AbilityListItem,
  derived: CharacterDerived,
): Pick<
  EditorEntry,
  "item" | "ownership" | "grantedBy" | "lostBy" | "removable"
> => {
  const engine = item.ability.abilityId
    ? derived.abilities[item.ability.abilityId]
    : undefined;
  const granted = Boolean(
    engine && !engine.legacy && engine.grantedBy.length > 0,
  );
  return {
    item,
    ownership: item.isCustom
      ? "custom"
      : item.derived?.legacy
        ? "legacy"
        : granted
          ? "granted"
          : "bought",
    grantedBy:
      granted && engine
        ? engine.grantedBy.map((id) => sourceLabel(id, derived.modifierLabels))
        : [],
    lostBy: item.derived?.lostBy ?? [],
    removable: item.index >= 0 && !item.grantedOnly,
  };
};

/** Only what the rules give this character; the rest waits behind „Wszystkie księgi i kręgi”. */
export const withoutClosed = (
  sections: readonly BookSection[],
  items: readonly AbilityListItem[],
): BookSection[] => {
  const owned = new Set(items.map(({ ability }) => ability.abilityId));
  return sections.map((section) => ({
    ...section,
    circles: section.circles
      .map((circle) => ({
        ...circle,
        offers: circle.offers.filter(
          ({ ability, state }) =>
            state.kind === "open" || owned.has(ability.id),
        ),
      }))
      .filter(({ offers }) => offers.length),
  }));
};

export const buildEditorGroups = (
  sections: readonly BookSection[],
  items: readonly AbilityListItem[],
  derived: CharacterDerived,
): EditorGroup[] => {
  const itemById = new Map<string, AbilityListItem>();
  for (const item of items) {
    const id = item.ability.abilityId;
    if (id && !itemById.has(id)) itemById.set(id, item);
  }
  const inBooks = new Set<AbilityListItem>();
  const usedKeys = new Set<string>();
  const groups: EditorGroup[] = [];
  const countOwned = (entries: EditorEntry[]) =>
    entries.filter((entry) => entry.ownership).length;

  for (const section of sections) {
    const circles = section.circles.map(({ circle, note, offers }) => {
      const title = circle ? circleLabel(circle) : "Bez kręgu";
      const entries = offers.map((offer): EditorEntry => {
        const id = offer.ability.id;
        const item = itemById.get(id);
        if (item) inBooks.add(item);
        usedKeys.add(id);
        return {
          key: id,
          ability: item?.ability ?? resolveAbility({ abilityId: id }),
          catalog: offer.ability,
          offer,
          place: `${section.name} · ${title}`,
          ...(item
            ? ownedFields(item, derived)
            : {
                chanceBonuses: offeredChanceBonuses(id, derived),
                grantedBy: [],
                lostBy: (derived.lostAbilities[id] ?? []).map((sourceId) =>
                  sourceLabel(sourceId, derived.modifierLabels),
                ),
                removable: false,
              }),
        };
      });
      return {
        key: `${section.schoolId}:${circle}`,
        title,
        ...(note ? { note } : {}),
        level: 2 as const,
        schoolId: section.schoolId,
        owned: countOwned(entries),
        total: entries.length,
        entries,
      };
    });
    groups.push(
      {
        key: section.schoolId,
        title: section.name,
        level: 1,
        schoolId: section.schoolId,
        owned: circles.reduce((sum, circle) => sum + circle.owned, 0),
        total: circles.reduce((sum, circle) => sum + circle.total, 0),
        entries: [],
      },
      ...circles,
    );
  }

  const bySource = new Map<string, EditorEntry[]>();
  for (const item of items) {
    if (inBooks.has(item)) continue;
    const { abilityId, source } = item.ability;
    const place = source || CUSTOM_LABEL;
    // The id keeps the selection when rows shift; a duplicate in the save falls back to its row key.
    const key = abilityId && !usedKeys.has(abilityId) ? abilityId : item.key;
    usedKeys.add(key);
    const entry: EditorEntry = {
      key,
      ability: item.ability,
      catalog: handbookAbility(abilityId),
      place,
      ...ownedFields(item, derived),
    };
    const list = bySource.get(place);
    if (list) list.push(entry);
    else bySource.set(place, [entry]);
  }
  for (const [title, entries] of bySource)
    groups.push({
      key: `source:${title}`,
      title,
      level: 1,
      owned: entries.length,
      total: entries.length,
      entries,
    });
  return groups;
};

const matchesFilter = (entry: EditorEntry, filter: EditorFilter) =>
  filter === "all" ||
  (filter === "owned"
    ? Boolean(entry.ownership)
    : !entry.ownership && entry.offer?.state.kind === "open");

/** The groups narrowed to a filter and a search (names, texts, book and circle); order is kept. */
export const filterEditorGroups = (
  groups: readonly EditorGroup[],
  filter: EditorFilter,
  query: string,
): EditorGroup[] =>
  groups.map((group) => ({
    ...group,
    entries: fuzzySearch(
      group.entries.filter((entry) => matchesFilter(entry, filter)),
      query,
      ({ ability, catalog, place }) => [
        ability.name,
        catalog?.name,
        ability.description,
        place,
      ],
      { keepOrder: true },
    ),
  }));

export const countEntries = (
  groups: readonly EditorGroup[],
  filter: EditorFilter,
) =>
  groups.reduce(
    (sum, group) =>
      sum +
      group.entries.filter((entry) => matchesFilter(entry, filter)).length,
    0,
  );
