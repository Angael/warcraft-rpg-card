/**
 * Why: the save format (#35; v21 keeps plants and potions in `gear`, v20 keeps the charges the handbook gives under their own ids, what was done this turn and the level abilities were bought at, v19 remembers when abilities were used and what is on, v18 links gear to handbook rewards, v17 tracks one active stance, v16 adds favourite abilities, v15 records held gear, v14 adds PU from play, v13 adds companions, v12 keeps every owned thing in one typed `gear` list, v10 gives Triumf and Moc Runiczna
 * fields of their own and keeps any number of the player's own resources, v8 keeps Energia and Gniew apart, v7 uses
 * handbook alchemy IDs, v6 uses handbook skills,
 * v5 uses handbook identities, v4 uses handbook path and talent picks, and v3 uses
 * handbook abilities). The save holds only the player's
 * inputs, and everything the engine derives is filled back in on load.
 * Open level-up decisions are derived from the level (domain/engine/progression.ts),
 * not saved.
 * - `toSave(character)` strips every derived field (characteristic bonuses, maxima, ranks, chance bonuses, granted abilities,
 *   unlocked books, combat totals) and keeps identity, decisions, purchases,
 *   equipment, gameplay state, notes, modifiers and explicit custom entries.
 * - `characterFromSave(save)` hydrates the in-memory character and fills the derived fields from derive(), so
 *   components that read stored fields keep working.
 * - `abilityOrder` keeps the full list order (saved + granted abilities), so
 *   lists read the same before and after a save round trip or migration.
 * save → hydrate → save is idempotent (saveV2.test.ts).
 * Use in: persistence (localStorage, cloud, JSON export) and the store,
 * which re-hydrates after every change (`refreshDerivedFields`).
 * Keep out: the migrations (./migrateV1.ts, ./migrations/) and storage access.
 */
import { isStance } from "@/domain/abilities/abilityTypes";
import {
  type TurnTally,
  cleanTally,
  listOwned,
  withCharges,
} from "@/domain/abilities/charges/charges";
import { type UseRecords, cleanUses } from "@/domain/abilities/use/useStatus";
import {
  withAlwaysKnownAlchemyRecipeIds,
  withoutAlwaysKnownAlchemyRecipeIds,
} from "@/domain/character/alchemyRecipes";
import {
  normalizeHealthCurrentValue,
  normalizeResourceValue,
} from "@/domain/character/characterValues";
import { createGear } from "@/domain/character/gear";
import {
  type HandbookSchoolId,
  LEGACY_ABILITY_SOURCE,
  derive,
} from "@/domain/engine/derive";
import { inputsFromCharacter } from "@/domain/engine/inputs";
import { type QuestRecords, cleanQuestRecords } from "@/domain/quests/quests";
import type { CharacterAlchemyState } from "@/types/alchemy";
import {
  CHARACTER_SCHEMA_VERSION,
  type Character,
  type CharacterNote,
  type Experience,
  type PhysicalAttributes,
  createDefaultCharacter,
  normalizeCharacterNotes,
} from "@/types/character";
import type {
  ClassCreationChoices,
  RaceCreationChoices,
} from "@/types/classProgression";
import type { Companion } from "@/types/companions";
import { CHARACTERISTICS, type Characteristic } from "@/types/enums";
import type { EngineModifier } from "@/types/modifiers";
import type { SaveMigrationInfo } from "@/types/saveMigration";
import {
  type Ability,
  type Equipment,
  GEAR_TYPES,
  type GearItem,
  type PermanentBonus,
  type Resource,
} from "@/types/schemas";
import type { CustomResource } from "@/types/schemas/resources";
import type {
  V1PathDecisionRecord,
  V1TalentDecisionRecord,
} from "@/types/v1Decisions";
import type { ExtraPu } from "@wrpg/campaign";
import type {
  AlchemyWithStock,
  EquipmentWithMirror,
  LegacyInventory,
} from "./legacyInventory";
import type { UnmappedV1Decision } from "./v1Decisions";

/** v2 saves name abilities by v1 id; ./migrations/v2ToV3.ts maps them. */
export const SAVE_V2_VERSION = 2 as const;
/** v3 saves name path and talent decisions by v1 id; ./migrations/v3ToV4.ts maps them. */
export const SAVE_V3_VERSION = 3 as const;
/** v4 saves name race, origin, class and path by v1 ID. */
export const SAVE_V4_VERSION = 4 as const;
/** v5 saves use v1 skill keys. */
export const SAVE_V5_VERSION = 5 as const;
/** v6 saves use v1 alchemy IDs. */
export const SAVE_V6_VERSION = 6 as const;
/** v7 saves hold Energia or Gniew in one field, told apart by its name. */
export const SAVE_V7_VERSION = 7 as const;
/** v8 saves have one slot for Triumf, Moc Runiczna or a resource of the player's own. */
export const SAVE_V8_VERSION = 8 as const;
/** v9 saves have the `gear` list of v12, with everything else still as in v7. */
export const SAVE_V9_VERSION = 9 as const;
/** v12 saves have no companions. */
export const SAVE_V12_VERSION = 12 as const;
/** v13 saves have no PU from play. */
export const SAVE_V13_VERSION = 13 as const;
/** v14 saves do not say which gear is held. */
export const SAVE_V14_VERSION = 14 as const;
/** v15 saves have no favourite abilities. */
export const SAVE_V15_VERSION = 15 as const;
/** v16 saves have no active stance. */
export const SAVE_V16_VERSION = 16 as const;
/** v17 saves have no gear linked to handbook rewards. */
export const SAVE_V17_VERSION = 17 as const;
/** v18 saves do not remember what was used. */
export const SAVE_V18_VERSION = 18 as const;
/** v19 saves have charges only as resources the player made. */
export const SAVE_V19_VERSION = 19 as const;
/** v20 saves count plants and potions beside the inventory. */
export const SAVE_V20_VERSION = 20 as const;
/** Latest save version written by persist. */
export const SAVE_VERSION = 21 as const;

/** Source of the equipment column modifiers (characteristic grid). */
export const EQUIPMENT_MODIFIER_SOURCE = "equipment";

/** The v21 save: player inputs only, with handbook IDs. */
export interface SaveV21 {
  schemaVersion: typeof SAVE_VERSION;
  // Identity and description
  name: string;
  raceId: string;
  originId: string;
  classId: string;
  pathId: string;
  characterImageUrl: string;
  background: string;
  faithOrPatron: string;
  affiliation: string;
  profession: string;
  madness: number;
  phobias: string;
  manias: string;
  physicalAttributes: PhysicalAttributes;
  experience: Experience;
  isCreated: boolean;
  // Decisions
  classCreationChoices: ClassCreationChoices;
  raceCreationChoices: RaceCreationChoices;
  /** Handbook path options picked at levels with a choice (others give all options). */
  pathOptionIds: string[];
  /** Handbook talents picked, one per talent level. */
  talentIds: string[];
  /** The one stance the player has activated, by handbook ability id. */
  activeStanceId?: string;
  /** When abilities were used and what is on (domain/abilities/use/useStatus); absent when nothing. */
  uses?: UseRecords;
  /** What was done this turn, for the charges (domain/abilities/charges); absent without them. */
  tally?: TurnTally;
  /** Picks inside grant choices of path options and talents (`choiceKey` → option id). */
  grantChoices: Record<string, string>;
  /** Quest abilities: the player's counters and marks (domain/quests); absent when there are none. */
  quests?: QuestRecords;
  /** v1 decisions with no handbook counterpart, kept (and reported) by the v3→v4 step. */
  legacyDecisions?: UnmappedV1Decision[];
  /** PU from play (domain/character/extraPu). */
  extraPu: ExtraPu[];
  // Purchases
  characteristics: Record<
    Characteristic,
    { base: number; development: number }
  >;
  /** Skill levels bought with PU (#35 decision 2), only skills with purchases. */
  skills: Record<string, { boughtLevels: number[] }>;
  /**
   * Bought, custom (no abilityId), user-overridden or kept-legacy abilities.
   * Granted abilities without an override are derived and not saved.
   */
  abilities: Ability[];
  /**
   * Order of the whole ability list (saved and granted), as order keys
   * (`abilityOrderKey`), so hydration keeps the player's list order instead of
   * moving granted abilities behind saved ones. Missing keys go last.
   */
  abilityOrder?: string[];
  permanentBonuses: PermanentBonus[];
  /** Known recipes, preparation spent… (all player state); plants and potions are in `gear`. */
  alchemy: CharacterAlchemyState;
  // Equipment
  gear: GearItem[];
  equipment: Equipment;
  // Companions
  companions: Companion[];
  /** The mount the character sits on. */
  riddenCompanionId: string | null;
  // Gameplay state
  resources: {
    health: number;
    /** Energia and Gniew: each only when the character has it. */
    energy?: number;
    rage?: number;
    stamina: number;
    preparationPoints: number;
    destinyPoints: number;
    /** Class resources: each only when the character has it; derive() gives the maximum. */
    triumph?: number;
    runicPower?: number;
    /** The player's own resources and the charges of the handbook (by their id in packages/handbook › charges.ts). */
    custom: CustomResource[];
  };
  combat: { resistance: number; reactions: number; initiative: number };
  // Notes
  notes: CharacterNote[];
  scratchNotes: string;
  // Modifiers and explicit custom entries
  modifiers: EngineModifier[];
  /** Custom skill grants kept from a v1 save (`v1:legacy-grant`). */
  customSkillRanks: Record<string, number>;
  /** Set once, when the save was migrated from v1 (v2→v3 items appended). */
  migration?: SaveMigrationInfo;
}

/** A v20 save: alchemy stock in two maps, copied into `equipment.items`. */
export type SaveV20 = Omit<
  SaveV21,
  "schemaVersion" | "alchemy" | "equipment"
> & {
  schemaVersion: typeof SAVE_V20_VERSION;
  alchemy: AlchemyWithStock;
  equipment: EquipmentWithMirror;
};
/** A v19 save: charges are resources the player made up. */
export type SaveV19 = Omit<SaveV20, "schemaVersion" | "tally"> & {
  schemaVersion: typeof SAVE_V19_VERSION;
};
/** A v18 save: nothing says which abilities were used. */
export type SaveV18 = Omit<SaveV19, "schemaVersion" | "uses"> & {
  schemaVersion: typeof SAVE_V18_VERSION;
};
/** A v17 save: no gear is linked to a handbook reward. */
export type SaveV17 = Omit<SaveV18, "schemaVersion"> & {
  schemaVersion: typeof SAVE_V17_VERSION;
};
/** A v16 save: no active stance. */
export type SaveV16 = Omit<SaveV17, "schemaVersion" | "activeStanceId"> & {
  schemaVersion: typeof SAVE_V16_VERSION;
};
/** A v15 save: no favourite abilities. */
export type SaveV15 = Omit<SaveV16, "schemaVersion"> & {
  schemaVersion: typeof SAVE_V15_VERSION;
};
/** A v14 save: nothing says which gear is held. */
export type SaveV14 = Omit<SaveV15, "schemaVersion"> & {
  schemaVersion: typeof SAVE_V14_VERSION;
};
/** A v13 save: no PU from play. */
export type SaveV13 = Omit<SaveV14, "schemaVersion" | "extraPu"> & {
  schemaVersion: typeof SAVE_V13_VERSION;
};
/** A v12 save: no mounts or summoned creatures. */
export type SaveV12 = Omit<
  SaveV13,
  "schemaVersion" | "companions" | "riddenCompanionId"
> & { schemaVersion: typeof SAVE_V12_VERSION };
/** A v11 save: weapons, armour and notes in separate places, equipment bonuses typed in as totals. */
export type SaveV11 = Omit<SaveV12, "schemaVersion" | "gear" | "equipment"> &
  LegacyInventory & { schemaVersion: 11 };
/** A v10 save: custom resources without icons and colors. */
export type SaveV10 = Omit<SaveV11, "schemaVersion"> & { schemaVersion: 10 };
/** Alchemy up to v9: the "Zielarz" quests were marked done by hand, beside the counter that measures them. */
export type AlchemyWithQuestMarks = AlchemyWithStock & {
  completedQuestIds: string[];
};

/** A v8 save: one extra resource, told apart by its name; no `max` when it holds the class resource. */
export type SaveV8 = Omit<
  SaveV11,
  "schemaVersion" | "resources" | "alchemy"
> & {
  schemaVersion: typeof SAVE_V8_VERSION;
  alchemy: AlchemyWithQuestMarks;
  resources: Omit<SaveV11["resources"], "triumph" | "runicPower" | "custom"> & {
    other: { name: string; current: number; max?: number };
  };
};

/** A v7 save: one class pool in `energy`, which is Gniew when it is named so. */
export type SaveV7 = Omit<SaveV8, "schemaVersion" | "resources"> & {
  schemaVersion: typeof SAVE_V7_VERSION;
  resources: Omit<SaveV8["resources"], "energy" | "rage"> & {
    energy: number;
    energyName: string;
  };
};

/** A v9 save, made from v7 beside v8–v11: the item list is new, the resources are not. */
export type SaveV9 = Omit<SaveV7, "schemaVersion" | keyof LegacyInventory> &
  Pick<SaveV12, "gear" | "equipment"> & {
    schemaVersion: typeof SAVE_V9_VERSION;
  };

/** A v6 save: alchemy still uses v1 IDs. */
export type SaveV6 = Omit<SaveV7, "schemaVersion"> & {
  schemaVersion: typeof SAVE_V6_VERSION;
};

/** A v5 save: skills still use v1 keys. */
export type SaveV5 = Omit<SaveV6, "schemaVersion"> & {
  schemaVersion: typeof SAVE_V5_VERSION;
};

/** A v4 save: identity fields still use v1 IDs. */
export type SaveV4 = Omit<SaveV5, "schemaVersion"> & {
  schemaVersion: typeof SAVE_V4_VERSION;
};

/** A v3 save: abilities by handbook id, path and talent decisions by v1 id. */
export type SaveV3 = Omit<
  SaveV4,
  | "schemaVersion"
  | "pathOptionIds"
  | "talentIds"
  | "grantChoices"
  | "legacyDecisions"
> & {
  schemaVersion: typeof SAVE_V3_VERSION;
  pathDecisionHistory: V1PathDecisionRecord[];
  talentDecisionHistory: V1TalentDecisionRecord[];
  /** The v1 level-up flow's open decisions (v4 derives them). */
  pendingPathDecisions: unknown[];
  pendingTalentDecisions: unknown[];
};

/** A v2 save: the v3 shape with v1 ability ids. */
export type SaveV2 = Omit<SaveV3, "schemaVersion"> & {
  schemaVersion: typeof SAVE_V2_VERSION;
};

const isLegacyAbility = (ability: Ability) =>
  Boolean(ability.grantedBySourceIds?.includes(LEGACY_ABILITY_SOURCE));

/**
 * The order key of each list entry: the ability id, or `custom:<n>` for the
 * n-th entry without one (custom abilities).
 */
export const abilityOrderKeys = (abilities: readonly Ability[]): string[] => {
  let custom = 0;
  return abilities.map((ability) => ability.abilityId ?? `custom:${custom++}`);
};

/** Stable sort of a list by saved order keys; unknown keys keep their place after. */
const sortByOrder = (
  abilities: Ability[],
  order: readonly string[] | undefined,
): Ability[] => {
  if (!order?.length) return abilities;
  const rank = new Map<string, number>();
  order.forEach((key, index) => {
    if (!rank.has(key)) rank.set(key, index);
  });
  const keys = abilityOrderKeys(abilities);
  return abilities
    .map((ability, index) => ({
      ability,
      index,
      rank: rank.get(keys[index] as string) ?? Number.POSITIVE_INFINITY,
    }))
    .sort((a, b) => a.rank - b.rank || a.index - b.index)
    .map((entry) => entry.ability);
};

/**
 * The saved form of an ability entry, or null when it is purely derived.
 * A catalog ability keeps its id, ownership, note and star only (never overrides:
 * the rules give its text); a custom one keeps its own definition.
 */
const savedAbility = (ability: Ability): Ability | null => {
  const legacy = isLegacyAbility(ability) && !ability.bought;
  const note = ability.helperNote?.trim() ? ability.helperNote : undefined;
  if (
    ability.abilityId &&
    !ability.bought &&
    !legacy &&
    !note &&
    !ability.favorite
  )
    return null;
  const saved: Ability = {};
  if (ability.abilityId) {
    saved.abilityId = ability.abilityId;
  } else {
    if (ability.name !== undefined) saved.name = ability.name;
    if (ability.description !== undefined)
      saved.description = ability.description;
    if (ability.isPassive !== undefined) saved.isPassive = ability.isPassive;
    if (ability.puCost !== undefined) saved.puCost = ability.puCost;
  }
  saved.bought = Boolean(ability.bought);
  if (legacy) saved.grantedBySourceIds = [LEGACY_ABILITY_SOURCE];
  if (note) saved.helperNote = note;
  if (ability.favorite) saved.favorite = true;
  if (ability.abilityId && ability.bought && ability.takenAtLevel)
    saved.takenAtLevel = ability.takenAtLevel;
  return saved;
};

const sortedLevels = (levels: readonly number[]) =>
  [...new Set(levels.map((level) => Math.floor(level)))]
    .filter((level) => level > 0)
    .sort((a, b) => a - b);

/** Strips everything derived: the save keeps only the player's inputs. */
export const toSave = (character: Character): SaveV21 => {
  const skills = Object.fromEntries(
    Object.keys(character.skills)
      .sort()
      .flatMap((key) => {
        const boughtLevels = sortedLevels(
          character.skills[key]?.boughtLevels ?? [],
        );
        return boughtLevels.length ? [[key, { boughtLevels }]] : [];
      }),
  );
  const customSkillRanks = Object.fromEntries(
    Object.keys(character.customSkillRanks ?? {})
      .sort()
      .flatMap((key) => {
        const rank = Math.floor(character.customSkillRanks[key] ?? 0);
        return rank > 0 ? [[key, rank]] : [];
      }),
  );
  const { resources, combatStats } = character;
  const save: SaveV21 = {
    schemaVersion: SAVE_VERSION,
    ...(character.activeStanceId
      ? { activeStanceId: character.activeStanceId }
      : {}),
    ...(character.uses ? { uses: character.uses } : {}),
    ...(character.tally ? { tally: character.tally } : {}),
    name: character.name,
    raceId: character.raceId,
    originId: character.originId,
    classId: character.classId,
    pathId: character.pathId || character.classPathId,
    characterImageUrl: character.characterImageUrl,
    background: character.background,
    faithOrPatron: character.faithOrPatron,
    affiliation: character.affiliation,
    profession: character.profession,
    madness: character.madness,
    phobias: character.phobias,
    manias: character.manias,
    physicalAttributes: { ...character.physicalAttributes },
    experience: { ...character.experience },
    isCreated: character.isCreated,
    classCreationChoices: { ...character.classCreationChoices },
    raceCreationChoices: { ...character.raceCreationChoices },
    ...(Object.keys(character.quests ?? {}).length
      ? { quests: structuredClone(character.quests) }
      : {}),
    pathOptionIds: [...character.pathOptionIds],
    talentIds: [...character.talentIds],
    grantChoices: Object.fromEntries(
      Object.entries(character.grantChoices ?? {}).sort(([a], [b]) =>
        a.localeCompare(b),
      ),
    ),
    extraPu: structuredClone(character.extraPu),
    characteristics: Object.fromEntries(
      CHARACTERISTICS.map((stat) => [
        stat,
        {
          base: character.characteristics[stat].base,
          development: character.characteristics[stat].development,
        },
      ]),
    ) as SaveV2["characteristics"],
    skills,
    abilities: character.abilities.abilities.flatMap(
      (ability) => savedAbility(ability) ?? [],
    ),
    abilityOrder: abilityOrderKeys(character.abilities.abilities),
    permanentBonuses: structuredClone(character.abilities.permanentBonuses),
    alchemy: {
      ...structuredClone(character.alchemy),
      knownRecipeIds: withoutAlwaysKnownAlchemyRecipeIds(
        character.alchemy.knownRecipeIds,
      ),
    },
    gear: structuredClone(character.gear),
    equipment: structuredClone(character.equipment),
    companions: structuredClone(character.companions ?? []),
    riddenCompanionId: character.riddenCompanionId ?? null,
    resources: {
      health: resources.health.current,
      ...(resources.energy ? { energy: resources.energy.current } : {}),
      ...(resources.rage ? { rage: resources.rage.current } : {}),
      stamina: resources.stamina.current,
      preparationPoints: resources.preparationPoints,
      destinyPoints: resources.destinyPoints,
      ...(resources.triumph ? { triumph: resources.triumph.current } : {}),
      ...(resources.runicPower
        ? { runicPower: resources.runicPower.current }
        : {}),
      custom: structuredClone(resources.custom),
    },
    combat: {
      resistance: combatStats.resistance,
      reactions: combatStats.reactions,
      initiative: combatStats.initiative,
    },
    notes: structuredClone(character.notes),
    scratchNotes: character.scratchNotes,
    modifiers: (character.modifiers ?? []).map((modifier) => ({
      ...modifier,
      target: { ...modifier.target },
    })),
    customSkillRanks,
  };
  if (character.legacyDecisions?.length)
    save.legacyDecisions = structuredClone(character.legacyDecisions);
  if (character.migration)
    save.migration = structuredClone(character.migration);
  return save;
};

const sumModifiers = (
  modifiers: readonly EngineModifier[],
  match: (modifier: EngineModifier) => boolean,
) =>
  modifiers.reduce(
    (total, modifier) => total + (match(modifier) ? modifier.amount : 0),
    0,
  );

const clamped = (current: number, max: number) =>
  Math.min(normalizeResourceValue(current), max);

/**
 * Fills the derived fields of a character from derive(). The stored fields
 * are caches for components that still read them; nothing reads them back
 * as inputs (domain/engine/inputs.ts › inputsFromCharacter).
 */
export const fillDerivedFields = (character: Character): Character => {
  const inputs = inputsFromCharacter(character);
  const derived = derive(inputs);
  const modifiers = inputs.modifiers;

  const characteristics = { ...character.characteristics };
  for (const stat of CHARACTERISTICS) {
    const value = derived.characteristics[stat];
    // Grid columns: equipment = permanent equipment modifiers, temporary =
    // temporary modifiers, bonus = grants plus every other modifier.
    const equipment = sumModifiers(
      modifiers,
      (modifier) =>
        modifier.target.kind === "characteristic" &&
        modifier.target.stat === stat &&
        !modifier.temporary &&
        modifier.source === EQUIPMENT_MODIFIER_SOURCE,
    );
    const temporary = value.temporary.total;
    characteristics[stat] = {
      base: value.base,
      development: value.development,
      bonus:
        value.total - value.base - value.development - equipment - temporary,
      equipment,
      temporary,
    };
  }

  const skills = Object.fromEntries(
    Object.entries(character.skills).filter(
      ([, entry]) => entry.boughtLevels?.length,
    ),
  );
  const skillChanceBonusesByKey: Record<string, number> = {};
  for (const [key, skill] of Object.entries(derived.skills)) {
    const boughtLevels = character.skills[key]?.boughtLevels;
    if (skill.rank > 0 || boughtLevels?.length) {
      skills[key] = boughtLevels?.length
        ? { rank: skill.rank, boughtLevels: [...boughtLevels] }
        : { rank: skill.rank };
    }
    if (skill.chanceBonus.total) {
      skillChanceBonusesByKey[key] = skill.chanceBonus.total;
    }
  }

  const { resources: res } = derived;
  const { energy, rage, triumph, runicPower, ...ownResources } =
    character.resources;
  const healthMax = res.health.max;
  const resources = {
    ...ownResources,
    health: {
      // Without Życie (Konstelar) the last value waits untouched.
      current: healthMax
        ? normalizeHealthCurrentValue(
            character.resources.health.current,
            healthMax,
          )
        : character.resources.health.current,
      max: healthMax,
    },
    // Nothing stays above its maximum: a form can lower it, and what is over would be spent unseen.
    // A pool the character has just got starts at rest: Energia full, Gniew at 0.
    ...(res.energy
      ? {
          energy: {
            current: clamped(energy?.current ?? res.energy.max, res.energy.max),
            max: res.energy.max,
          },
        }
      : {}),
    ...(res.rage
      ? {
          rage: {
            current: clamped(rage?.current ?? 0, res.rage.max),
            max: res.rage.max,
          },
        }
      : {}),
    // Both only leave their maximum in play, so a character that has just got one starts with it full.
    ...(res.triumph
      ? {
          triumph: {
            current: clamped(
              triumph?.current ?? res.triumph.max,
              res.triumph.max,
            ),
            max: res.triumph.max,
          },
        }
      : {}),
    ...(res.runicPower
      ? {
          runicPower: {
            current: clamped(
              runicPower?.current ?? res.runicPower.max,
              res.runicPower.max,
            ),
            max: res.runicPower.max,
          },
        }
      : {}),
    stamina: {
      current: clamped(character.resources.stamina.current, res.stamina.max),
      max: res.stamina.max,
    },
    maxHealthBonus: res.health.bonus.total,
    maxStaminaBonus: res.stamina.bonus.total,
    maxPreparationPoints: res.preparationPoints.max,
    maxDestinyPoints: res.destinyPoints.max,
    preparationPoints: Math.min(
      normalizeResourceValue(character.resources.preparationPoints),
      res.preparationPoints.max,
    ),
    destinyPoints: Math.min(
      normalizeResourceValue(character.resources.destinyPoints),
      res.destinyPoints.max,
    ),
  };

  const equipmentArmor = sumModifiers(
    modifiers,
    (modifier) =>
      modifier.target.kind === "armor" &&
      modifier.source === EQUIPMENT_MODIFIER_SOURCE,
  );

  // Ability list: saved entries (bought, custom, overridden, kept legacy)
  // plus every ability the engine grants, with the engine's sources.
  const listed = new Set<object>();
  const abilities: Ability[] = character.abilities.abilities.flatMap(
    (entry) => {
      const engine = entry.abilityId
        ? derived.abilities[entry.abilityId]
        : undefined;
      if (engine) {
        listed.add(engine);
        return [{ ...entry, grantedBySourceIds: [...engine.grantedBy] }];
      }
      // A catalog ability nothing grants any more (its path or talent
      // decision was undone), not bought and not kept from v1: it's gone,
      // its note with it.
      if (entry.abilityId && !entry.bought && !isLegacyAbility(entry))
        return [];
      return [{ ...entry }];
    },
  );
  for (const ability of Object.values(derived.abilities)) {
    if (listed.has(ability) || ability.legacy) continue;
    if (ability.grantedBy.length === 0) continue;
    abilities.push({
      abilityId: ability.handbookId,
      bought: false,
      grantedBySourceIds: [...ability.grantedBy],
    });
  }
  const unlockedClassAbilityCircles: Character["abilities"]["unlockedClassAbilityCircles"] =
    {};
  for (const [schoolId, breakdown] of Object.entries(derived.schoolCircles)) {
    if (breakdown && breakdown.total > 0)
      unlockedClassAbilityCircles[schoolId as HandbookSchoolId] =
        breakdown.total;
  }

  return {
    ...character,
    characteristics,
    skills,
    skillChanceBonusesByKey,
    resources,
    combatStats: {
      ...character.combatStats,
      armorBonus: equipmentArmor,
      armorBonusFromTalents: derived.armorBonus.total - equipmentArmor,
      movement: derived.movement.movement,
      charge: derived.movement.charge,
      run: derived.movement.run,
    },
    talentPointBonuses: {
      triumfBaseline: res.triumph?.bonus.total ?? 0,
      freeBasicPu: derived.points.freeBasicPu.total,
    },
    abilities: {
      ...character.abilities,
      abilities,
      unlockedClassAbilitySchools: Object.keys(
        derived.unlockedSchools,
      ) as HandbookSchoolId[],
      unlockedClassAbilityCircles,
    },
  };
};

const savedPool = (current: number | undefined): Resource | undefined =>
  current === undefined ? undefined : { current, max: 0 };

/** Hydrates an in-memory character from a current save (derived fields filled from derive()). */
export const characterFromSave = (save: SaveV21): Character => {
  const defaults = createDefaultCharacter();
  // Older saves also hold `unlockedPerkIds` and `completedQuestIds`; the Herbalizm counter says both.
  const {
    unlockedPerkIds: _perks,
    completedQuestIds: _marks,
    ...alchemy
  } = structuredClone(
    save.alchemy ?? defaults.alchemy,
  ) as SaveV21["alchemy"] & {
    unlockedPerkIds?: string[];
    completedQuestIds?: string[];
  };
  const characteristics = { ...defaults.characteristics };
  for (const stat of CHARACTERISTICS) {
    const saved = save.characteristics?.[stat];
    characteristics[stat] = {
      base: saved?.base ?? 0,
      development: saved?.development ?? 0,
      bonus: 0,
      equipment: 0,
      temporary: 0,
    };
  }
  const skills = Object.fromEntries(
    Object.entries(save.skills ?? {}).flatMap(([key, entry]) => {
      const boughtLevels = sortedLevels(entry?.boughtLevels ?? []);
      return boughtLevels.length ? [[key, { rank: 0, boughtLevels }]] : [];
    }),
  );
  const resources = save.resources;
  const character: Character = {
    ...defaults,
    schemaVersion: CHARACTER_SCHEMA_VERSION,
    name: save.name,
    raceId: save.raceId,
    originId: save.originId,
    classId: save.classId,
    classPathId: save.pathId,
    pathId: save.pathId,
    characterImageUrl: save.characterImageUrl ?? "",
    background: save.background ?? "",
    faithOrPatron: save.faithOrPatron ?? "",
    affiliation: save.affiliation ?? "",
    profession: save.profession ?? "",
    madness: save.madness ?? 0,
    phobias: save.phobias ?? "",
    manias: save.manias ?? "",
    physicalAttributes: {
      ...defaults.physicalAttributes,
      ...save.physicalAttributes,
    },
    experience: { ...defaults.experience, ...save.experience },
    isCreated: Boolean(save.isCreated),
    classCreationChoices: {
      ...defaults.classCreationChoices,
      ...save.classCreationChoices,
    },
    raceCreationChoices: { ...save.raceCreationChoices },
    pathOptionIds: [...(save.pathOptionIds ?? [])],
    talentIds: [...(save.talentIds ?? [])],
    activeStanceId: save.activeStanceId,
    uses: cleanUses(save.uses),
    tally: cleanTally(save.tally),
    grantChoices: { ...save.grantChoices },
    quests: cleanQuestRecords(save.quests),
    extraPu: structuredClone(save.extraPu ?? []),
    characteristics,
    skills,
    skillChanceBonusesByKey: {},
    abilities: {
      ...defaults.abilities,
      abilities: structuredClone(save.abilities ?? []),
      permanentBonuses: structuredClone(save.permanentBonuses ?? []),
    },
    alchemy: {
      ...alchemy,
      knownRecipeIds: withAlwaysKnownAlchemyRecipeIds(
        alchemy.knownRecipeIds ?? [],
      ),
    },
    gear: structuredClone(save.gear ?? [])
      .map((item) =>
        // Early v9 saves had two more types.
        GEAR_TYPES.includes(item.type)
          ? item
          : { ...item, type: "other" as const },
      )
      .map((item) =>
        // A mount that is gone cannot hold anything: back to the backpack.
        item.carriedBy &&
        !(save.companions ?? []).some(({ id }) => id === item.carriedBy)
          ? { ...item, carriedBy: undefined }
          : item,
      )
      // The handbook names and weighs plants and potions, whatever the save says.
      .map((item) => (item.alchemyId ? createGear(item) : item)),
    equipment: structuredClone(save.equipment ?? defaults.equipment),
    companions: structuredClone(save.companions ?? []),
    riddenCompanionId: save.riddenCompanionId ?? null,
    resources: {
      ...defaults.resources,
      health: { current: resources?.health ?? 0, max: 0 },
      energy: savedPool(resources?.energy),
      rage: savedPool(resources?.rage),
      stamina: { current: resources?.stamina ?? 0, max: 0 },
      preparationPoints: resources?.preparationPoints ?? 0,
      destinyPoints: resources?.destinyPoints ?? 0,
      triumph: savedPool(resources?.triumph),
      runicPower: savedPool(resources?.runicPower),
      custom: structuredClone(resources?.custom ?? []),
    },
    combatStats: {
      ...defaults.combatStats,
      resistance: save.combat?.resistance ?? 0,
      reactions: save.combat?.reactions ?? 1,
      initiative: save.combat?.initiative ?? 0,
    },
    notes: normalizeCharacterNotes(save.notes ?? []),
    scratchNotes: save.scratchNotes ?? "",
    modifiers: structuredClone(save.modifiers ?? []),
    customSkillRanks: { ...save.customSkillRanks },
  };
  if (save.legacyDecisions?.length)
    character.legacyDecisions = structuredClone(save.legacyDecisions);
  if (save.migration) character.migration = structuredClone(save.migration);
  const filled = fillDerivedFields(character);
  const { activeStanceId: stanceId } = filled;
  const owned = listOwned(filled);
  if (stanceId && !(isStance(stanceId, owned) && owned.has(stanceId))) {
    return withCharges(
      fillDerivedFields({ ...character, activeStanceId: undefined }),
    );
  }
  return {
    ...withCharges(filled),
    abilities: {
      ...filled.abilities,
      abilities: sortByOrder(filled.abilities.abilities, save.abilityOrder),
    },
  };
};

/** Refreshes the live sheet caches through the current save format. */
export const refreshDerivedFields = (character: Character): Character =>
  characterFromSave(toSave(character));

const isSaveShape = (value: unknown, version: number) =>
  Boolean(value) &&
  typeof value === "object" &&
  (value as { schemaVersion?: unknown }).schemaVersion === version &&
  typeof (value as { resources?: { health?: unknown } }).resources?.health ===
    "number";

/** True for a record in the v2 save shape (v1 ability ids). */
export const isSaveV2 = (value: unknown): value is SaveV2 =>
  isSaveShape(value, SAVE_V2_VERSION);

/** True for a record in the v3 save shape (v1 decision ids). */
export const isSaveV3 = (value: unknown): value is SaveV3 =>
  isSaveShape(value, SAVE_V3_VERSION);

/** True for a v4 save (v1 identity ids). */
export const isSaveV4 = (value: unknown): value is SaveV4 =>
  isSaveShape(value, SAVE_V4_VERSION);

/** True for a v5 save (v1 skill keys). */
export const isSaveV5 = (value: unknown): value is SaveV5 =>
  isSaveShape(value, SAVE_V5_VERSION);

/** True for a v6 save (v1 alchemy IDs). */
export const isSaveV6 = (value: unknown): value is SaveV6 =>
  isSaveShape(value, SAVE_V6_VERSION);

/** Previews of the item list (#116) also wrote 8 and previews of companions (#127) 10, in the shape of v7; only those name their class pool. */
const namesItsPool = (value: unknown) =>
  "energyName" in (value as { resources: object }).resources;

/** True for a v7 save (Energia or Gniew in one field). */
export const isSaveV7 = (value: unknown): value is SaveV7 =>
  isSaveShape(value, SAVE_V7_VERSION) ||
  ((isSaveShape(value, SAVE_V8_VERSION) || isSaveShape(value, 10)) &&
    namesItsPool(value));

/** True for a v8 save (one extra resource). */
export const isSaveV8 = (value: unknown): value is SaveV8 =>
  isSaveShape(value, SAVE_V8_VERSION) && !namesItsPool(value);

/** True for a v9 save (the item list with v7 resources). */
export const isSaveV9 = (value: unknown): value is SaveV9 =>
  isSaveShape(value, SAVE_V9_VERSION);

/** True for a v10 save (custom resources without icons and colors). */
export const isSaveV10 = (value: unknown): value is SaveV10 =>
  isSaveShape(value, 10) && !namesItsPool(value);

/** True for a v11 save (the old inventory). */
export const isSaveV11 = (value: unknown): value is SaveV11 =>
  isSaveShape(value, 11);

/** True for a v12 save (no companions). */
export const isSaveV12 = (value: unknown): value is SaveV12 =>
  isSaveShape(value, SAVE_V12_VERSION);

/** True for a v15 save (no favourite abilities). */
export const isSaveV15 = (value: unknown): value is SaveV15 =>
  isSaveShape(value, SAVE_V15_VERSION);

/** True for a v14 save (no held gear). */
export const isSaveV14 = (value: unknown): value is SaveV14 =>
  isSaveShape(value, SAVE_V14_VERSION);

/** True for a v13 save (no PU from play). */
export const isSaveV13 = (value: unknown): value is SaveV13 =>
  isSaveShape(value, SAVE_V13_VERSION);

/** True for a v16 save. */
export const isSaveV16 = (value: unknown): value is SaveV16 =>
  isSaveShape(value, SAVE_V16_VERSION);

/** True for a v17 save. */
export const isSaveV17 = (value: unknown): value is SaveV17 =>
  isSaveShape(value, SAVE_V17_VERSION);

/** True for a v18 save (no used abilities). */
export const isSaveV18 = (value: unknown): value is SaveV18 =>
  isSaveShape(value, SAVE_V18_VERSION);

export const isSaveV19 = (value: unknown): value is SaveV19 =>
  isSaveShape(value, SAVE_V19_VERSION);

/** True for a v20 save (alchemy stock beside the inventory). */
export const isSaveV20 = (value: unknown): value is SaveV20 =>
  isSaveShape(value, SAVE_V20_VERSION);

/** True for a record in the latest save shape. */
export const isSave = (value: unknown): value is SaveV21 =>
  isSaveShape(value, SAVE_VERSION);
