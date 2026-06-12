/**
 * Why: build runtime race/origin ability books with generated IDs and lookup helpers.
 * Use in: wizard, tabs, ability catalog, and tests that resolve race-origin abilities.
 * Keep out: raw race book source data and unrelated presentation logic.
 */
import { RACE_ABILITY_BOOK_BY_ID as RAW_RACE_ABILITY_BOOK_BY_ID } from "@/data/abilities/races/books";
import type {
  RaceAbilityBook,
  RaceAbilityBookById,
  RaceAbilityBookEntry,
  RaceOriginAbilityBook,
} from "@/data/abilities/races/types";
import { RACE_NAME } from "@/data/races";
import { normalizeLabel, toEntityId } from "@/lib/idUtils";

const buildOriginId = (raceId: string, originName: string): string =>
  `${raceId}__${toEntityId(originName)}`;

const withEntryIds = (
  entries: readonly RaceAbilityBookEntry[],
  scopePrefix: string,
): RaceAbilityBookEntry[] => {
  const slugCounts = new Map<string, number>();
  return entries.map((entry) => {
    const slug = toEntityId(entry.name);
    const nextCount = (slugCounts.get(slug) ?? 0) + 1;
    slugCounts.set(slug, nextCount);
    const suffix = nextCount > 1 ? `_${nextCount}` : "";
    return {
      ...entry,
      id: `${scopePrefix}:${slug}${suffix}`,
    };
  });
};

const withIds = (raceId: string, book: RaceAbilityBook): RaceAbilityBook => ({
  ...book,
  raceId,
  baseAbilities: withEntryIds(book.baseAbilities, `race:${raceId}`),
  origins: book.origins.map<RaceOriginAbilityBook>((origin) => ({
    ...origin,
    originId: buildOriginId(raceId, origin.originName),
    abilities: withEntryIds(
      origin.abilities,
      `origin:${raceId}:${toEntityId(origin.originName)}`,
    ),
  })),
});

export const RACE_ABILITY_BOOK_BY_ID: RaceAbilityBookById = Object.fromEntries(
  Object.entries(RAW_RACE_ABILITY_BOOK_BY_ID).map(([raceId, book]) => [
    raceId,
    withIds(raceId, book),
  ]),
);

export const getOriginId = (
  raceId: string,
  originName: string,
): string | null => {
  const raceBook = RACE_ABILITY_BOOK_BY_ID[raceId];
  if (!raceBook) return null;
  const target = normalizeLabel(originName);
  const origin = raceBook.origins.find(
    (entry) => normalizeLabel(entry.originName) === target,
  );
  return origin?.originId ?? null;
};

const getRaceBookEntry = (raceId: string): RaceAbilityBook | null =>
  RACE_ABILITY_BOOK_BY_ID[raceId] ?? null;

export const getRaceOriginById = (
  raceId: string,
  originId: string,
): RaceOriginAbilityBook | null => {
  const entry = getRaceBookEntry(raceId);
  if (!entry || !originId.trim()) return null;

  return entry.origins.find((origin) => origin.originId === originId) ?? null;
};

export const getRaceOrigins = (raceId: string): string[] => {
  const entry = getRaceBookEntry(raceId);
  if (!entry) return [];

  return entry.origins
    .filter(
      (origin) =>
        origin.originName !== "BONUSY DODATKOWE" &&
        !origin.originName.startsWith("Origin "),
    )
    .map((origin) => origin.originName);
};

export const getRaceOriginsById = (
  raceId: string,
): Array<{ id: string; name: string }> => {
  const entry = getRaceBookEntry(raceId);
  if (!entry) return [];

  return entry.origins
    .filter(
      (origin) =>
        origin.originName !== "BONUSY DODATKOWE" &&
        !origin.originName.startsWith("Origin "),
    )
    .map((origin) => ({ id: origin.originId ?? "", name: origin.originName }));
};

export const getRaceAbilityBook = (raceId: string): RaceAbilityBook | null =>
  getRaceBookEntry(raceId);

export const getRaceNameById = (raceId: string): string | null =>
  RACE_NAME[raceId as keyof typeof RACE_NAME] ?? null;
