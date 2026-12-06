import { CLASS_PATH_ID, type ClassPathId } from "@/types/enums";
/**
 * Why: the level-up structure of every class path and talent tree, read from the handbook's eager
 * index (`@wrpg/handbook/ability-text.json` › classPaths / pathLevels / talentTiers), so the
 * engine, the level-up dialog and the class tab share one reading of "what a level gives":
 * - A path level with `choose` gives the options the player picked (save: `pathOptionIds`).
 * - A path level without `choose` gives all of its options once the character reaches it.
 * - A talent level (5, 10, 15, 20, 25) gives the one talent the player picked from all the tiers
 *   they have at that level: the class's own tree and their path's extra tree (Tarczownik,
 *   Grzybomanta: "Gracz sam wybiera, z którego z Drzewek… talent wybierze").
 * Nothing pending is stored: a decision is open while the character's level reaches it and the
 * picks are missing.
 * Use in: derive() (granted entries), the class tab and level-up UI, the save migrators.
 * Keep out: grant effects (./handbookGrants.ts, ./handbookUnlocks.ts) and state changes.
 */
import type {
  AbilityTextIndex,
  ClassPathIndexEntry,
  Grant,
  PathLevelIndexEntry,
  TalentTierIndexEntry,
} from "@wrpg/handbook";
import TEXT_INDEX from "@wrpg/handbook/ability-text.json";
import { handbookGrantsFor } from "./handbookGrants";
import { mapV1Id } from "./idMap/idMap";

const INDEX = TEXT_INDEX as unknown as AbilityTextIndex;

export type { ClassPathIndexEntry, PathLevelIndexEntry, TalentTierIndexEntry };

/** Handbook class path entry, or undefined. */
export const classPathEntry = (
  classPathId: string,
): ClassPathIndexEntry | undefined => INDEX.classPaths[classPathId];

export const pathLevelEntry = (
  pathLevelId: string,
): PathLevelIndexEntry | undefined => INDEX.pathLevels[pathLevelId];

export const talentTierEntry = (
  tierId: string,
): TalentTierIndexEntry | undefined => INDEX.talentTiers[tierId];

/** Handbook class path ids of a handbook class, in handbook order. */
export const classPathIdsOfClass = (handbookClassId: string): string[] =>
  Object.entries(INDEX.classPaths)
    .filter(([, path]) => path.classId === handbookClassId)
    .map(([id]) => id);

/** The handbook class id of a sheet class id (`wojownik` → `class:wojownik`). */
export const handbookClassId = (classId: string): string | undefined =>
  mapV1Id("classes", classId);

/** The handbook class path id of a sheet path id (`wojownik_gladiator` → `classPath:…`). */
export const handbookClassPathId = (pathId: string): string | undefined =>
  mapV1Id("classPaths", pathId);

/** The levels of a class path, by level. */
export const pathLevelsOf = (
  classPathId: string | undefined,
): Array<PathLevelIndexEntry & { id: string }> =>
  (classPathId ? (classPathEntry(classPathId)?.levels ?? []) : []).flatMap(
    (id) => {
      const level = pathLevelEntry(id);
      return level ? [{ ...level, id }] : [];
    },
  );

/** The path level a path option sits under, or undefined when it isn't one. */
export const pathLevelIdOfOption = (optionId: string): string | undefined => {
  const parentId = INDEX.abilities[optionId]?.parentId;
  return parentId && INDEX.pathLevels[parentId] ? parentId : undefined;
};

/** The talent tier a talent sits under, or undefined when it isn't one. */
export const talentTierIdOf = (talentId: string): string | undefined => {
  const parentId = INDEX.abilities[talentId]?.parentId;
  return parentId && INDEX.talentTiers[parentId] ? parentId : undefined;
};

export interface TalentLevel {
  level: number;
  /** The tiers at this level the character has (class tree, then the path's tree). */
  tierIds: string[];
  /** Their talents, tier by tier. */
  talentIds: string[];
}

/** The talent levels of a class (and its path's extra tree), by level. */
export const talentLevelsOf = (
  handbookClassIdValue: string | undefined,
  classPathId?: string,
): TalentLevel[] => {
  if (!handbookClassIdValue) return [];
  const byLevel = new Map<number, TalentLevel>();
  const owners = [handbookClassIdValue, classPathId].filter(Boolean);
  for (const owner of owners) {
    for (const [tierId, tier] of Object.entries(INDEX.talentTiers)) {
      if (tier.parentId !== owner) continue;
      const entry = byLevel.get(tier.level) ?? {
        level: tier.level,
        tierIds: [],
        talentIds: [],
      };
      entry.tierIds.push(tierId);
      entry.talentIds.push(...tier.talents);
      byLevel.set(tier.level, entry);
    }
  }
  return [...byLevel.values()].sort((a, b) => a.level - b.level);
};

/** A path option or talent the character has, with its breakdown source and order. */
export interface GrantedPick {
  /** The option or talent id. */
  entryId: string;
  /** Its path level or talent tier (the breakdown source). */
  sourceId: string;
  /** The level it was gained at. */
  order: number;
}

export interface ProgressionState {
  /** Path options and talents the character has now. */
  granted: GrantedPick[];
  /** Path levels reached whose picks are missing (fewer than `choose`). */
  pendingPathLevelIds: string[];
  /** Talent levels reached with no pick. */
  pendingTalentLevels: number[];
  /** Stored picks that belong to no level or tier of this class and path. */
  unknownPicks: string[];
}

/**
 * What the class path and talent picks give at a character level. Picks above the level are kept
 * (they come back when the level does) but give nothing; picks of another path are unknown.
 */
export const progressionState = (input: {
  classId: string;
  pathId?: string;
  level: number;
  pathOptionIds: readonly string[];
  talentIds: readonly string[];
}): ProgressionState => {
  const state: ProgressionState = {
    granted: [],
    pendingPathLevelIds: [],
    pendingTalentLevels: [],
    unknownPicks: [],
  };
  const picks = new Set(input.pathOptionIds);
  const known = new Set<string>();
  const classPathId = input.pathId
    ? handbookClassPathId(input.pathId)
    : undefined;
  for (const level of pathLevelsOf(classPathId)) {
    for (const optionId of level.options) known.add(optionId);
    if (level.level > input.level) continue;
    const chosen =
      level.choose === undefined
        ? level.options
        : level.options.filter((optionId) => picks.has(optionId));
    for (const optionId of chosen)
      state.granted.push({
        entryId: optionId,
        sourceId: level.id,
        order: level.level,
      });
    if (level.choose !== undefined && chosen.length < level.choose)
      state.pendingPathLevelIds.push(level.id);
  }
  for (const optionId of input.pathOptionIds)
    if (!known.has(optionId)) state.unknownPicks.push(optionId);

  const talents = new Set(input.talentIds);
  const knownTalents = new Set<string>();
  for (const talentLevel of talentLevelsOf(
    handbookClassId(input.classId),
    classPathId,
  )) {
    for (const talentId of talentLevel.talentIds) knownTalents.add(talentId);
    if (talentLevel.level > input.level) continue;
    const chosen = talentLevel.talentIds.filter((id) => talents.has(id));
    for (const talentId of chosen)
      state.granted.push({
        entryId: talentId,
        sourceId: talentTierIdOf(talentId) ?? talentId,
        order: talentLevel.level,
      });
    if (chosen.length === 0) state.pendingTalentLevels.push(talentLevel.level);
  }
  for (const talentId of input.talentIds)
    if (!knownTalents.has(talentId)) state.unknownPicks.push(talentId);
  state.granted.sort((a, b) => a.order - b.order);
  return state;
};

// Grants that state a path option's whole effect: such an option is a bonus row, not an ability
// card ("Zawodowiec: +4 STR, Parada (2)", "+3 AGY, +4 INT", "Otrzymujesz zdolność X": the
// ability itself is the card). Book access, recipes and ability changes are features of their
// own, so an option with one of them is listed ("Moc natury", "+2 wybrane mikstury").
const BONUS_KINDS: ReadonlySet<Grant["kind"]> = new Set([
  "characteristic",
  "characteristicChoice",
  "resourceMax",
  "destinyPoints",
  "movement",
  "speed",
  "points",
  "armor",
  "skillRank",
  "skillRankIncrease",
  "skillChance",
  "ability",
]);

/**
 * Whether a granted path option or talent shows on the sheet as an owned ability: every talent;
 * a path option unless its grants are only bonuses (see BONUS_KINDS), or, without grants, unless
 * it has no text of its own beyond its title.
 */
export const listsAsAbility = (entryId: string): boolean => {
  const entry = INDEX.abilities[entryId];
  if (!entry) return false;
  if (entry.kind === "talent") return true;
  if (entry.kind !== "pathOption") return false;
  const grants = handbookGrantsFor(entryId);
  if (grants.length > 0)
    return !grants.every((grant) => BONUS_KINDS.has(grant.kind));
  const text = entry.text.trim();
  return text !== "" && text !== entry.name.trim();
};

/** Display name of a sheet path id, from its handbook class path ("Gladiator"). */
export const classPathName = (pathId: string): string | undefined => {
  const classPathId = handbookClassPathId(pathId);
  return classPathId ? classPathEntry(classPathId)?.name : undefined;
};

/** Sheet path ids of a class, in handbook order (paths the id map knows). */
export const classPathIdsForClass = (classId: string): ClassPathId[] => {
  const classEntryId = handbookClassId(classId);
  if (!classEntryId) return [];
  const order = classPathIdsOfClass(classEntryId);
  return (Object.values(CLASS_PATH_ID) as ClassPathId[])
    .filter((pathId) => {
      const id = handbookClassPathId(pathId);
      return id !== undefined && order.includes(id);
    })
    .sort(
      (a, b) =>
        order.indexOf(handbookClassPathId(a) as string) -
        order.indexOf(handbookClassPathId(b) as string),
    );
};

/** `progressionState` of a sheet character. */
export const progressionOf = (character: {
  classId: string;
  pathId: string;
  experience: { level: number };
  pathOptionIds: readonly string[];
  talentIds: readonly string[];
}): ProgressionState =>
  progressionState({
    classId: character.classId,
    pathId: character.pathId || undefined,
    level: character.experience.level,
    pathOptionIds: character.pathOptionIds ?? [],
    talentIds: character.talentIds ?? [],
  });

/** Ids of the path options a sheet character has now. */
export const grantedPathOptionIds = (
  character: Parameters<typeof progressionOf>[0],
): string[] =>
  progressionOf(character)
    .granted.filter((pick) => pick.entryId.startsWith("pathOption:"))
    .map((pick) => pick.entryId);
