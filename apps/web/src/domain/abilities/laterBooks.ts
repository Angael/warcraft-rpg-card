/**
 * Why: the ability books a new character cannot open yet but its path or talents can, with what opens
 * them, so a player sees before creation where the character may go.
 * Use in: the wizard's book browser. The books open now: ./bookAccess.ts.
 */
import { handbookGrantsFor } from "@/domain/engine/handbookGrants";
import { pathLevelsOf, talentLevelsOf } from "@/domain/engine/progression";
import type { ChoiceOptionGrant, Grant } from "@wrpg/handbook";
import type { HandbookSchoolId } from "./handbookAbilities";

export interface LaterBook {
  schoolId: HandbookSchoolId;
  /** Path options and talents that open it, lowest level first. */
  openedBy: { entryId: string; level: number }[];
}

const booksOf = (
  grants: readonly (Grant | ChoiceOptionGrant)[],
  seen: ReadonlySet<string>,
): HandbookSchoolId[] =>
  grants.flatMap((grant) => {
    if (grant.kind === "schoolAccess")
      return [grant.schoolId as HandbookSchoolId];
    if (grant.kind === "choice")
      return grant.options.flatMap((option) => booksOf(option.grants, seen));
    // A given ability may be the one that opens the book.
    if (grant.kind === "ability" && !seen.has(grant.abilityId))
      return booksOf(
        handbookGrantsFor(grant.abilityId),
        new Set([...seen, grant.abilityId]),
      );
    return [];
  });

export const laterBooks = (
  classId: string,
  pathId: string,
  open: readonly string[],
): LaterBook[] => {
  const sources = [
    ...pathLevelsOf(pathId).map(({ level, options }) => ({
      level,
      ids: options,
    })),
    ...talentLevelsOf(classId, pathId, []).map(({ level, talentIds }) => ({
      level,
      ids: talentIds,
    })),
  ].sort((a, b) => a.level - b.level);
  const books = new Map<HandbookSchoolId, LaterBook["openedBy"]>();
  for (const { level, ids } of sources)
    for (const entryId of ids)
      for (const schoolId of new Set(
        booksOf(handbookGrantsFor(entryId), new Set([entryId])),
      ))
        if (!open.includes(schoolId))
          books.set(schoolId, [
            ...(books.get(schoolId) ?? []),
            { entryId, level },
          ]);
  return [...books].map(([schoolId, openedBy]) => ({ schoolId, openedBy }));
};
