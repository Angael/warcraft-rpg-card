/**
 * Why: totems, stations and statues are companions without a stat block of their own. What the character's talents
 * add to them is settled when they are put up, as an ordinary change the player can see and edit on the card.
 * Use in: summoning from an ability (components/companions/summoning).
 * Keep out: the numbers and the rules of the things (packages/handbook › standing.ts).
 */
import { formulaValuesOf } from "@/domain/character/formulaValues";
import { deriveCharacter } from "@/domain/engine/characterDerived";
import { progressionOf } from "@/domain/engine/progression";
import type { Character } from "@/types/character";
import type { Companion, CompanionModifications } from "@/types/companions";
import { STANDING_BONUSES, STANDING_THINGS } from "@wrpg/handbook";
import { statNumber } from "./companionStats";

/** What the character's own entries add to a thing of this id; undefined when nothing. */
export const standingBonus = (
  character: Character,
  creatureId: string,
): CompanionModifications | undefined => {
  const thing = STANDING_THINGS[creatureId];
  if (!thing) return undefined;
  const { abilities } = deriveCharacter(character);
  const owned = new Set([
    ...Object.keys(abilities),
    ...progressionOf(character).granted.map(({ entryId }) => entryId),
  ]);
  const values = formulaValuesOf(character);
  const sum = { health: 0, armor: 0 };
  for (const {
    by,
    kind,
    fromBooks,
    health = 0,
    armor = 0,
  } of STANDING_BONUSES) {
    if (kind !== thing.kind || !owned.has(by)) continue;
    if (fromBooks && !creatureId.startsWith("ability:")) continue;
    sum.health +=
      typeof health === "number" ? health : (statNumber(health, values) ?? 0);
    sum.armor += armor;
  }
  const changes: CompanionModifications["changes"] = {};
  for (const stat of ["health", "armor"] as const)
    if (sum[stat]) changes[stat] = `${sum[stat] > 0 ? "+" : ""}${sum[stat]}`;
  return Object.keys(changes).length ? { changes } : undefined;
};

/** Things that go when a new one of this id is put up ("Na raz może być aktywny 1 totem danego typu"). */
export const replacedBy = (
  companions: readonly Companion[],
  creatureId: string,
): Companion[] => {
  const thing = STANDING_THINGS[creatureId];
  if (!thing?.only) return [];
  return companions.filter(
    ({ creatureId: other = "" }) =>
      other === creatureId ||
      (thing.only === "kind" && STANDING_THINGS[other]?.kind === thing.kind),
  );
};

/** It is gone when its time runs out; a station only stops working and stays. */
export const goesWithTime = (creatureId = ""): boolean => {
  const kind = STANDING_THINGS[creatureId]?.kind;
  return kind === "totem" || kind === "statue";
};
