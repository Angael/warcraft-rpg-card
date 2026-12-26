/**
 * Why: the one way a player changes a companion. They type into the value itself; "35" is the new value, "+5" is
 * added to it. Where that is kept is decided here: a handbook creature keeps the handbook's block and a
 * modification on top, the player's own creature has the new value written into its block.
 * Use in: the companion card's editors (StatEditor, AddStatDialog, CompanionAbilitiesDialog).
 * Keep out: how a modification changes a number (companionModifications.ts).
 */
import type {
  Companion,
  CompanionAbility,
  CompanionBlock,
  CompanionModifications,
  ModifiedStat,
} from "@/types/companions";
import { CHARACTERISTIC_NAMES, type Characteristic } from "@/types/enums";
import { MODIFIED_STATS, readChange } from "./companionModifications";
import { type CompanionView, companionBlock } from "./companionStats";

/** "attack" is the whole line of the player's own creature; a handbook attack changes in its two parts. */
export type EditedStat = ModifiedStat | "attack";

const isCharacteristic = (stat: string): stat is Characteristic =>
  stat in CHARACTERISTIC_NAMES;

const valueIn = (
  block: CompanionBlock,
  stat: EditedStat,
): string | undefined =>
  isCharacteristic(stat)
    ? block.characteristics[stat]
    : stat === "attackChance" || stat === "attackDamage"
      ? block.stats.attack
      : block.stats[stat];

/** The value under the player's modification. */
export const unmodifiedStat = (companion: Companion, stat: EditedStat) =>
  valueIn(companionBlock(companion), stat);

export const statChange = (companion: Companion, stat: EditedStat) =>
  stat === "attack" ? undefined : companion.modifications?.changes[stat];

/** What the field starts with: the player's own value or change, nothing over a handbook number. */
export const typedStat = (companion: Companion, stat: EditedStat): string =>
  statChange(companion, stat) ??
  (companion.block ? unmodifiedStat(companion, stat) : undefined) ??
  "";

const withModifications = (
  { modifications }: Companion,
  next: Partial<CompanionModifications>,
): Pick<Companion, "modifications"> => {
  const merged = { changes: {}, ...modifications, ...next };
  return {
    modifications:
      Object.keys(merged.changes).length || merged.abilities
        ? merged
        : undefined,
  };
};

const withChange = (
  companion: Companion,
  stat: EditedStat,
  change: string | undefined,
) => {
  if (stat === "attack") return {};
  const { [stat]: _, ...changes } = companion.modifications?.changes ?? {};
  return withModifications(companion, {
    changes: change ? { ...changes, [stat]: change } : changes,
  });
};

/** The change of the companion for what was typed; undefined when it cannot be read. Empty takes the change back. */
export const editStat = (
  companion: Companion,
  stat: EditedStat,
  typed: string,
): Partial<Companion> | undefined => {
  const text = typed.trim();
  if (!text) return withChange(companion, stat, undefined);
  const { block } = companion;
  const isPart = stat === "attackChance" || stat === "attackDamage";
  if (block && !isPart && (stat === "attack" || !/^[+\-−–]/.test(text))) {
    return {
      ...withChange(companion, stat, undefined),
      block: isCharacteristic(stat)
        ? {
            ...block,
            characteristics: { ...block.characteristics, [stat]: text },
          }
        : { ...block, stats: { ...block.stats, [stat]: text } },
    };
  }
  const change = stat === "attack" ? undefined : readChange(stat, text);
  return change === undefined ? undefined : withChange(companion, stat, change);
};

/** Takes back the change, or the whole value when the player's own creature has no change on it. */
export const clearStat = (
  companion: Companion,
  stat: EditedStat,
): Partial<Companion> => {
  const { block } = companion;
  if (!block || statChange(companion, stat))
    return withChange(companion, stat, undefined);
  if (isCharacteristic(stat)) {
    const { [stat]: _, ...characteristics } = block.characteristics;
    return { block: { ...block, characteristics } };
  }
  if (stat === "attackChance" || stat === "attackDamage") return {};
  const { [stat]: _, ...stats } = block.stats;
  return { block: { ...block, stats } };
};

/** Values the card does not show, to be added. One reaction is what everybody has, so the card leaves it out. */
export const missingStats = (
  companion: Companion,
  { block, boosts }: CompanionView,
): (readonly [EditedStat, string])[] =>
  MODIFIED_STATS.flatMap(([stat, label]): (readonly [EditedStat, string])[] => {
    if (stat === "armor") return [];
    if (stat === "capacity" && companion.kind !== "mount") return [];
    if (stat === "reactions" && block.stats.reactions === "1")
      return boosts.reactions ? [] : [[stat, label]];
    if (valueIn(block, stat)) return [];
    if (!companion.block) return [[stat, label]];
    return stat === "attackChance"
      ? [["attack", "Atak podstawowy"]]
      : stat === "attackDamage"
        ? []
        : [[stat, label]];
  });

export const editAbilities = (
  companion: Companion,
  abilities: readonly CompanionAbility[],
): Partial<Companion> => {
  const kept = abilities.filter(({ name, text }) => `${name}${text}`.trim());
  const { block } = companion;
  if (block) return { block: { ...block, abilities: kept } };
  const written = companionBlock(companion).abilities;
  return withModifications(companion, {
    abilities:
      JSON.stringify(kept) === JSON.stringify(written) ? undefined : kept,
  });
};
