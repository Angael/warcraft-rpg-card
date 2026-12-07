/**
 * Why: list books available to the character after school grants and losses.
 * Use in: buy-book offers and purchase warnings.
 */
import type { DerivedCharacter } from "@/domain/engine/derive";
import { type HandbookSchoolId, classSchoolIds } from "./handbookAbilities";

interface BookAccessInput {
  classId: string | undefined;
  derived: Pick<DerivedCharacter, "unlockedSchools" | "lostSchools">;
}

/** The character's books: own class books not lost, then opened ones. */
export const bookSchoolIds = (
  input: BookAccessInput,
): { schoolId: HandbookSchoolId; own: boolean }[] => {
  const own = input.classId ? classSchoolIds(input.classId) : [];
  const lost = new Set(Object.keys(input.derived.lostSchools));
  const result = own
    .filter((id) => !lost.has(id))
    .map((schoolId) => ({ schoolId, own: true }));
  for (const id of Object.keys(
    input.derived.unlockedSchools,
  ) as HandbookSchoolId[])
    if (!result.some((entry) => entry.schoolId === id))
      result.push({ schoolId: id, own: own.includes(id) });
  return result;
};
