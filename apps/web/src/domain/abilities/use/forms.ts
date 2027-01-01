/**
 * Why: one body at a time. Handbook p. 249: a transformation used during another one means "zamianę efektów obecnej
 * zdolności na inne, a nie ich kumulację". And what lasts only in an animal form („Dzika Regeneracja” with „Dzikie
 * Odnowienie”) goes when the last such form does.
 * Use in: applyUse.ts, and wherever else a form may end: with the turn (ChargeKeeper) and with a reset of the sheet.
 * Keep out: which abilities are transformations (domain/abilities/abilityTypes.ts).
 */
import {
  isAnimalForm,
  isTransformation,
} from "@/domain/abilities/abilityTypes";
import type { Character } from "@/types/character";
import { type UseRecords, abilitiesOn } from "./useStatus";
import { usesOf } from "./uses";

/** The records once the transformation `key` starts: every other one is over. The same object when none was on. */
export const usesInForm = (
  uses: UseRecords | undefined,
  key: string,
): UseRecords | undefined => {
  const idOf = (it: string) => it.split("#")[0] ?? it;
  const isOther = (it: string) => it !== key && isTransformation(idOf(it));
  if (!isTransformation(idOf(key))) return uses;
  if (!Object.entries(uses ?? {}).some(([it, { on }]) => on && isOther(it)))
    return uses;
  return Object.fromEntries(
    Object.entries(uses ?? {}).flatMap(([it, record]) => {
      if (!record.on || !isOther(it)) return [[it, record] as const];
      const { on: _on, ...rest } = record;
      return Object.keys(rest).length ? [[it, rest] as const] : [];
    }),
  );
};

const isAnimal = ({ uses }: Character) => abilitiesOn(uses).some(isAnimalForm);

/** `after` without the "stan" that lasted only in the animal form the character had `before`. */
export const leavingForm = (before: Character, after: Character): Character => {
  const { activeStanceId: id } = after;
  return id &&
    isAnimal(before) &&
    !isAnimal(after) &&
    usesOf(after, id).some(({ isStance, stays }) => isStance && stays?.withForm)
    ? { ...after, activeStanceId: undefined }
    : after;
};
