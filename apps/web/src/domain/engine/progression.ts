/**
 * Why: the level-up structure of every class path and talent tree, read from the handbook's eager
 * index (`ABILITY_TEXT_INDEX` › classPaths / pathLevels / talentTiers), so the
 * engine, the level-up dialog and the class tab share one reading of "what a level gives":
 * - A path level with `choose` gives the options the player picked (save: `pathOptionIds`).
 * - A path level without `choose` gives all of its options once the character reaches it.
 * - A talent level (5, 10, 15, 20, 25) gives the one talent the player picked from all the tiers
 *   they have at that level: the class's own tree, their path's extra tree (Tarczownik, Grzybomanta) and
 *   the trees a bought ability opens (`talentTree`: "Gracz sam wybiera, z którego z Drzewek… talent wybierze").
 * Granted path options can add picks, replace a talent or remove a level.
 * Nothing pending is stored: a decision is open while the character's level reaches it and the
 * picks are missing.
 * Use in: derive() (granted entries), the class tab and level-up UI, the save migrators.
 * Keep out: grant effects (./handbookGrants.ts, ./handbookUnlocks.ts) and state changes.
 */
import { isClassPathId } from "@/types/enums";
import {
  ABILITY_TEXT_INDEX,
  type ClassPathIndexEntry,
  type Grant,
  type PathLevelIndexEntry,
  type TalentTierIndexEntry,
} from "@wrpg/handbook";
import { handbookGrantsFor } from "./handbookGrants";

const INDEX = ABILITY_TEXT_INDEX;

export type { ClassPathIndexEntry, PathLevelIndexEntry, TalentTierIndexEntry };

/** Handbook class path entry, or undefined. */
export const classPathEntry = (
  classPathId: string,
): ClassPathIndexEntry | undefined =>
  isClassPathId(classPathId) ? INDEX.classPaths[classPathId] : undefined;

export const pathLevelEntry = (
  pathLevelId: string,
): PathLevelIndexEntry | undefined => INDEX.pathLevels[pathLevelId];

export const talentTierEntry = (
  tierId: string,
): TalentTierIndexEntry | undefined => INDEX.talentTiers[tierId];

/** Class path IDs for a class, in handbook order. */
export const classPathIdsForClass = (classId: string) =>
  Object.entries(INDEX.classPaths)
    .filter(([, path]) => path.classId === classId)
    .map(([id]) => id)
    .filter(isClassPathId);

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
  /** The offered talent and alternative ids. */
  talentIds: string[];
}

const treesOpenedBy = (abilityIds: readonly string[]): string[] =>
  abilityIds.flatMap((id) =>
    handbookGrantsFor(id).flatMap((grant) =>
      grant.kind === "talentTree" ? grant.tree : [],
    ),
  );

/** Talents of every tree some ability opens: a pick from one is kept when that ability is sold. */
const BOOK_TREE_TALENTS: ReadonlySet<string> = (() => {
  const trees = new Set(treesOpenedBy(Object.keys(INDEX.abilities)));
  return new Set(
    Object.values(INDEX.talentTiers).flatMap(({ parentId, talents }) =>
      parentId && trees.has(parentId) ? talents : [],
    ),
  );
})();

const resolveTalentLevels = (
  handbookClassIdValue: string | undefined,
  classPathId: string | undefined,
  pathOptionIds: readonly string[],
  abilityIds: readonly string[],
): Array<TalentLevel & { lost?: true }> => {
  if (!handbookClassIdValue) return [];
  const byLevel = new Map<number, TalentLevel & { lost?: true }>();
  const owners = new Set(
    [handbookClassIdValue, classPathId, ...treesOpenedBy(abilityIds)].filter(
      Boolean,
    ),
  );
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
  for (const optionId of pathOptionIds) {
    for (const grant of handbookGrantsFor(optionId)) {
      if (grant.kind === "talentLoss") {
        for (const level of grant.levels) {
          const entry = byLevel.get(level);
          if (entry) entry.lost = true;
        }
      } else if (
        grant.kind === "talentOption" ||
        grant.kind === "talentAlternative"
      ) {
        const entry = byLevel.get(grant.level);
        if (!entry) continue;
        if (grant.kind === "talentOption") {
          entry.talentIds = [
            ...new Set([
              ...entry.talentIds.filter((id) => id !== grant.replaces),
              ...grant.talentIds,
            ]),
          ];
        } else {
          entry.talentIds.push(optionId);
        }
      }
    }
  }
  return [...byLevel.values()].sort((a, b) => a.level - b.level);
};

/** The offered talent levels after applying the path options granted at the current level and the owned abilities. */
export const talentLevelsOf = (
  classId: string | undefined,
  pathId: string | undefined,
  pathOptionIds: readonly string[],
  abilityIds: readonly string[] = [],
): TalentLevel[] =>
  resolveTalentLevels(classId, pathId, pathOptionIds, abilityIds).filter(
    ({ lost }) => !lost,
  );

/** The last stored pick that is still offered at this level. */
export const talentPickAt = (level: TalentLevel, picks: readonly string[]) => {
  for (let index = picks.length - 1; index >= 0; index--) {
    const id = picks[index]!;
    if (level.talentIds.includes(id)) return id;
  }
  return undefined;
};

/** A path option or talent the character has, with its breakdown source and order. */
export interface GrantedPick {
  /** The option or talent id. */
  entryId: string;
  /** Its path level or talent tier (the breakdown source). */
  sourceId: string;
  /** The level it was gained at. */
  order: number;
  alternative?: true;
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
  classId?: string;
  pathId?: string;
  level: number;
  pathOptionIds: readonly string[];
  talentIds: readonly string[];
  /** Bought abilities: some open one more talent tree. */
  abilityIds?: readonly string[];
}): ProgressionState => {
  const state: ProgressionState = {
    granted: [],
    pendingPathLevelIds: [],
    pendingTalentLevels: [],
    unknownPicks: [],
  };
  const picks = new Set(input.pathOptionIds);
  const known = new Set<string>();
  const knownPathOptions: string[] = [];
  const abilityIds = input.abilityIds ?? [];
  const classPathId = input.pathId;
  for (const level of pathLevelsOf(classPathId)) {
    for (const optionId of level.options) known.add(optionId);
    const chosen =
      level.choose === undefined
        ? level.options
        : level.options.filter((optionId) => picks.has(optionId));
    knownPathOptions.push(...chosen);
    if (level.level > input.level) continue;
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

  // Keep dormant picks known when a character drops below the path option that offered them.
  const knownTalents = new Set([
    ...BOOK_TREE_TALENTS,
    ...resolveTalentLevels(
      input.classId,
      classPathId,
      knownPathOptions,
      abilityIds,
    ).flatMap(({ talentIds }) => talentIds),
  ]);
  const grantedOptions = state.granted.map(({ entryId }) => entryId);
  for (const talentLevel of resolveTalentLevels(
    input.classId,
    classPathId,
    grantedOptions,
    abilityIds,
  )) {
    for (const id of talentLevel.talentIds) knownTalents.add(id);
    if (talentLevel.lost || talentLevel.level > input.level) continue;
    const talentId = talentPickAt(talentLevel, input.talentIds);
    if (!talentId) {
      state.pendingTalentLevels.push(talentLevel.level);
      continue;
    }
    const tierId = talentTierIdOf(talentId);
    state.granted.push({
      entryId: talentId,
      sourceId: tierId ?? talentId,
      order: talentLevel.level,
      ...(tierId ? {} : { alternative: true }),
    });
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
  "abilityPoints",
  "armor",
  "skillRank",
  "skillRankIncrease",
  "skillChance",
  "ability",
]);

/**
 * Whether a granted path option or talent shows on the sheet as an owned ability: every talent;
 * a path option unless its grants are only bonuses (see BONUS_KINDS), or, without grants, unless
 * it has no text (or quest) of its own beyond its title.
 */
export const listsAsAbility = (entryId: string): boolean => {
  const entry = INDEX.abilities[entryId];
  if (!entry) return false;
  if (entry.kind === "talent") return true;
  if (entry.kind !== "pathOption") return false;
  if (entry.quest) return true;
  const text = entry.text.trim();
  const titleOnly = text === "" || text === entry.name.trim();
  const grants = handbookGrantsFor(entryId);
  if (grants.length === 0) return !titleOnly;
  return !grants.every(
    (grant) =>
      BONUS_KINDS.has(grant.kind) ||
      // "+5 do Umiejętności Magicznych"; "+2 STA lub +2 SPT": a pick between bonuses is a bonus row too.
      (titleOnly && grant.kind === "derivedStat") ||
      (titleOnly &&
        grant.kind === "choice" &&
        grant.options.every((option) =>
          option.grants.every((inner) => BONUS_KINDS.has(inner.kind)),
        )),
  );
};

/** Display name of a handbook class path ("Gladiator"). */
export const classPathName = (pathId: string): string | undefined =>
  classPathEntry(pathId)?.name;

interface PickingCharacter {
  classId: string;
  pathId: string;
  experience: { level: number };
  pathOptionIds: readonly string[];
  talentIds: readonly string[];
  abilities?: {
    abilities: readonly { abilityId?: string | null | undefined }[];
  };
}

const boughtIds = ({ abilities }: PickingCharacter): string[] =>
  (abilities?.abilities ?? []).flatMap(({ abilityId }) => abilityId ?? []);

/** `progressionState` of a sheet character. */
export const progressionOf = (character: PickingCharacter): ProgressionState =>
  progressionState({
    classId: character.classId,
    pathId: character.pathId || undefined,
    level: character.experience.level,
    pathOptionIds: character.pathOptionIds ?? [],
    talentIds: character.talentIds ?? [],
    abilityIds: boughtIds(character),
  });

/** The talent levels a sheet character is offered now. */
export const offeredTalentLevels = (
  character: PickingCharacter,
): TalentLevel[] =>
  talentLevelsOf(
    character.classId,
    character.pathId,
    grantedPathOptionIds(character),
    boughtIds(character),
  );

/** Ids of the path options a sheet character has now. */
export const grantedPathOptionIds = (
  character: Parameters<typeof progressionOf>[0],
): string[] =>
  progressionOf(character)
    .granted.filter(
      (pick) => !pick.alternative && pick.entryId.startsWith("pathOption:"),
    )
    .map((pick) => pick.entryId);
