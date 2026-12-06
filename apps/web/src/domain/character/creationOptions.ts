/**
 * Why: what the creation wizard offers, read from the handbook only: race, origin, class and path
 * lists (eager identity index), the picks their grants ask for (HANDBOOK_GRANTS `choice` grants on the
 * entry and on the abilities it gives, e.g. the class "+2 STA lub +2 CHA" or the Zandalari Loa),
 * and the starting size from the entries' "Rozmiar" field.
 * Use in: the creation wizard and creation.ts.
 * Keep out: grant effects (derive() applies them) and rendering.
 */
import { handbookGrantsFor } from "@/domain/engine/handbookGrants";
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
import { type Grant, type LabeledFields, choiceKey } from "@wrpg/handbook";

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

/** A pick a creation entry's grants ask for, saved as `grantChoices[key] = optionId`. */
export interface CreationChoice {
  /** `choiceKey(ownerId, choiceId)`. */
  key: string;
  /** The race/origin/class, or the ability it gives, that holds the choice. */
  ownerId: string;
  choiceId: string;
  optionIds: string[];
}

const choicesOn = (ownerId: string): CreationChoice[] =>
  handbookGrantsFor(ownerId).flatMap((grant: Grant) =>
    grant.kind === "choice"
      ? [
          {
            key: choiceKey(ownerId, grant.id),
            ownerId,
            choiceId: grant.id,
            optionIds: grant.options.map((option) => option.id),
          },
        ]
      : [],
  );

/** The picks a race, origin or class needs at creation: its own choices and those of its abilities. */
export const creationChoicesOf = (entryId: string): CreationChoice[] =>
  entryId
    ? [
        ...choicesOn(entryId),
        ...handbookGrantsFor(entryId).flatMap((grant) =>
          grant.kind === "ability" ? choicesOn(grant.abilityId) : [],
        ),
      ]
    : [];

/** Default picks for a class: the first option of each choice (race choices stay open). */
export const defaultClassChoices = (classId: string): Record<string, string> =>
  Object.fromEntries(
    creationChoicesOf(classId).flatMap((choice) =>
      choice.optionIds[0] ? [[choice.key, choice.optionIds[0]]] : [],
    ),
  );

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
