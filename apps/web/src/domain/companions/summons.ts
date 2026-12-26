/**
 * Abilities that call creatures: where their text says it („3 Sadzonki”), whom and how many. The phrases are
 * handbook data (`summons` on the entry).
 * Used by the summoning popover on ability cards. Keep out: React, the ritual on the screen, saving.
 */
import type { Companion } from "@/types/companions";
import type { AbilitySummon } from "@wrpg/handbook";
import {
  type CatalogCreature,
  UNDEAD_MOUNT_ID,
  getCatalogCreature,
} from "./creatureCatalog";
import { newCompanion } from "./newCompanion";

export type SummonPart = string | AbilitySummon;

/**
 * Cuts the text at the phrases, in the order of the text. A phrase counts once: found ones leave `waiting`, so the
 * same list can go through the paragraphs of one ability.
 */
export const splitSummons = (
  text: string,
  waiting: AbilitySummon[],
): SummonPart[] => {
  const parts: SummonPart[] = [];
  let rest = text;
  while (rest) {
    const [next] = waiting
      .map((summon) => ({ summon, at: rest.indexOf(summon.text) }))
      .filter(({ at }) => at >= 0)
      .sort((a, b) => a.at - b.at);
    if (!next) break;
    waiting.splice(waiting.indexOf(next.summon), 1);
    if (next.at) parts.push(rest.slice(0, next.at));
    parts.push(next.summon);
    rest = rest.slice(next.at + next.summon.text.length);
  }
  if (rest) parts.push(rest);
  return parts;
};

/** How many come at this level; `dice` when the number is rolled, and then `count` is the least. */
export const summonCount = (
  { count = 1, moreAtLevels = [] }: AbilitySummon,
  level: number,
): { count: number; dice?: string } =>
  typeof count === "string"
    ? { count: Number.parseInt(count, 10), dice: count }
    : { count: count + moreAtLevels.filter((from) => level >= from).length };

/** "2d4" thrown once. */
export const rollDice = (dice: string, random = Math.random): number => {
  const [times = 1, sides = 1] = dice.split("d").map(Number);
  return Array.from(
    { length: times },
    () => 1 + Math.floor(random() * sides),
  ).reduce((sum, roll) => sum + roll, 0);
};

export const summonedCreatures = (summon: AbilitySummon): CatalogCreature[] =>
  summon.creatures.flatMap((id) => getCatalogCreature(id) ?? []);

/** New companions of this kind; `bones`: the mount a bone mount was in life. */
export const callCreatures = (
  creature: CatalogCreature,
  count: number,
  bones?: string,
): Companion[] =>
  Array.from({ length: count }, () => ({
    ...newCompanion(creature.mount ? "mount" : "summon", creature),
    ...(creature.id === UNDEAD_MOUNT_ID && bones
      ? { baseCreatureId: bones }
      : {}),
  }));
