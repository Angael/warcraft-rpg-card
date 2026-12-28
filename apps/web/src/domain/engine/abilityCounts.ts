/**
 * Why: some bonuses grow with how many abilities a character bought or knows ("Każda wykupiona zdolność aktywna z
 * Ksiąg Druida zapewnia postaci 1 INT").
 * Use in: derive.ts, as a source of GrantScale. Keep out: which bonus counts what (handbook grants).
 */
import { isForm } from "@/domain/abilities/abilityTypes";
import { ABILITY_TEXT_INDEX, type AbilityFilter } from "@wrpg/handbook";
import { handbookSchoolOf } from "./handbookUnlocks";

const matches = (id: string, filter: AbilityFilter = {}): boolean => {
  if (filter.formsOnly) return isForm(id);
  const book = handbookSchoolOf(id);
  if (!book) return false;
  const { schoolIds, exceptSchoolIds, activeOnly } = filter;
  return (
    (!schoolIds || schoolIds.includes(book)) &&
    !exceptSchoolIds?.includes(book) &&
    (!activeOnly ||
      /(^|\/)aktywna/.test(ABILITY_TEXT_INDEX.abilities[id]?.activation ?? ""))
  );
};

/** Only abilities from books count, except forms: a race's own ability is not bought or learned from one. */
export const abilityCount =
  (boughtIds: readonly string[], reachedIds: readonly string[]) =>
  (
    source: "boughtAbilities" | "knownAbilities",
    filter?: AbilityFilter,
  ): number => {
    const ids = new Set([
      ...boughtIds,
      ...(source === "knownAbilities" ? reachedIds : []),
    ]);
    return [...ids].filter((id) => matches(id, filter)).length;
  };
