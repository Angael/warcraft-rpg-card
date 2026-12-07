/**
 * Why: what the creation wizard offers, read from the handbook only: race, origin, class and path
 * lists (eager identity index), the picks their grants ask for at level 1 (choices on the
 * entry and on the abilities it gives, e.g. the class "+2 STA lub +2 CHA" or the Zandalari Loa),
 * and the starting size from the entries' "Rozmiar" field.
 * Use in: the creation wizard and creation.ts.
 * Keep out: grant effects (derive() applies them) and rendering.
 */
import {
  type ActiveChoice,
  handbookGrantsFor,
  walkGrants,
} from "@/domain/engine/handbookGrants";
import {
  classPathIdsForClass,
  classPathName,
} from "@/domain/engine/progression";
import {
  CHARACTER_IDENTITIES,
  type ClassId,
  type ClassPathId,
  type OriginId,
  type RaceId,
  SIZES,
  type Size,
  isClassId,
  isOriginId,
  isRaceId,
} from "@/types/enums";
import type { LabeledFields } from "@wrpg/handbook";

export interface IdentityOption<Id extends string = string> {
  id: Id;
  name: string;
}

const byName = (a: IdentityOption, b: IdentityOption) =>
  a.name.localeCompare(b.name, "pl");

const identities = <Id extends string>(
  isId: (value: string) => value is Id,
  parentId?: string,
): IdentityOption<Id>[] =>
  Object.entries(CHARACTER_IDENTITIES).flatMap(([id, entry]) =>
    isId(id) && (parentId === undefined || entry.parentId === parentId)
      ? [{ id, name: entry.name }]
      : [],
  );

/** Every handbook race, by name. */
export const raceOptions = (): IdentityOption<RaceId>[] =>
  identities(isRaceId).sort(byName);

/** The race's origins, in handbook order. */
export const originOptionsOf = (raceId: string): IdentityOption<OriginId>[] =>
  raceId ? identities(isOriginId, raceId) : [];

/** Every handbook class, by name. */
export const classOptions = (): IdentityOption<ClassId>[] =>
  identities(isClassId).sort(byName);

/** The class's paths, in handbook order. */
export const pathOptionsOf = (classId: string): IdentityOption<ClassPathId>[] =>
  classPathIdsForClass(classId).map((id) => ({
    id,
    name: classPathName(id) ?? id,
  }));

export const identityName = (id: string): string =>
  CHARACTER_IDENTITIES[id]?.name ?? "";

/**
 * The picks the given race, origin and class ask for at creation (level 1): their own choices and
 * those of the abilities they give. Only picks of choices that are open themselves count for `when`,
 * so a later-level pick or one of another race never opens a choice here.
 */
export const creationChoices = (
  entryIds: readonly string[],
  picks: Readonly<Record<string, string>> = {},
): ActiveChoice[] => {
  const entries = entryIds
    .filter(Boolean)
    .map((id) => ({ sourceId: id, entryId: id, order: 0 }));
  let counted: Record<string, string> = {};
  for (;;) {
    const { choices } = walkGrants(entries, counted, 1);
    const next = Object.fromEntries(
      choices.flatMap(({ key }) => (picks[key] ? [[key, picks[key]]] : [])),
    );
    if (Object.keys(next).length <= Object.keys(counted).length) return choices;
    counted = next;
  }
};

/** The creation picks shown with one entry; `entryIds` are all the identities picked so far. */
export const creationChoicesOf = (
  entryId: string,
  picks: Readonly<Record<string, string>> = {},
  entryIds: readonly string[] = [entryId],
): ActiveChoice[] =>
  creationChoices(entryIds, picks).filter(
    ({ root }) => root.entryId === entryId,
  );

/** Default picks for a class: the first option of each choice (race choices stay open). */
export const defaultClassChoices = (
  classId: string,
): Record<string, string> => {
  const picks: Record<string, string> = {};
  for (;;) {
    const open = creationChoices([classId], picks).flatMap(({ key, grant }) =>
      grant.kind === "choice" && !picks[key] && grant.options[0]
        ? [[key, grant.options[0].id] as const]
        : [],
    );
    if (open.length === 0) return picks;
    for (const [key, optionId] of open) picks[key] = optionId;
  }
};

/** Free PU on basic skills a class starts with (HANDBOOK_GRANTS `points`/`freeBasicPu`). */
export const classFreeBasicPu = (classId: string): number =>
  handbookGrantsFor(classId).reduce(
    (total, grant) =>
      grant.kind === "points" && grant.pool === "freeBasicPu"
        ? total + grant.amount
        : total,
    0,
  );

/** "średni [1,6 - 1,9]" → "Średni"; undefined when the field names no size. */
export const sizeFromField = (field: string | undefined): Size | undefined => {
  const word = field?.trim().split(/\s/)[0]?.toLowerCase();
  return SIZES.find((size) => size.toLowerCase() === word);
};

/** Starting size: the origin's "Rozmiar" when it has one, else the race's, else medium. */
export const startingSize = (
  raceFields: LabeledFields | undefined,
  originFields: LabeledFields | undefined,
): Size =>
  sizeFromField(originFields?.Rozmiar) ??
  sizeFromField(raceFields?.Rozmiar) ??
  "Średni";
