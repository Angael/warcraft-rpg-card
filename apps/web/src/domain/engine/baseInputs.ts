/**
 * Builds handbook-ID engine inputs from the player choices on a live character.
 * Use in sheet derivation and save hydration. Computed totals belong in derive.ts.
 */

import { abilitiesOn } from "@/domain/abilities/use/useStatus";
import { isWorn } from "@/domain/character/gear";
import { gearFacts } from "@/domain/character/gearFacts";
import {
  ZANDALARI_LOA_CHOICE_KEY,
  isZandalariLoaId,
} from "@/domain/character/zandalariLoaIds";
import type { QuestRecords } from "@/domain/quests/quests";
import type { Character } from "@/types/character";
import {
  CHARACTERISTICS,
  type Characteristic,
  type ClassId,
  type ClassPathId,
  type OriginId,
  type RaceId,
  SIZES,
  type Size,
  isClassId,
  isClassPathId,
  isOriginId,
  isRaceId,
} from "@/types/enums";
import type { SkillKey } from "@/types/grants/unified";
import type { SituationId } from "@wrpg/handbook";
import type { GrantContext } from "./handbookGrants";

export interface EngineCharacteristicInput {
  base: number;
  /** XP development bought by the player. */
  development: number;
}

export type {
  EngineModifier,
  ModifierPointsPool,
  ModifierTarget,
} from "@/types/modifiers";
import type { EngineModifier } from "@/types/modifiers";

export interface EngineInputs {
  schemaVersion: number;
  level: number;
  size: Size;
  raceId?: RaceId;
  /** Undefined until an origin is picked. */
  originId?: OriginId;
  classId?: ClassId;
  /** Undefined until a path is picked. */
  pathId?: ClassPathId;
  characteristics: Record<Characteristic, EngineCharacteristicInput>;
  /**
   * Picks inside handbook grant choices: option id by `choiceKey(entryId,
   * choiceId)`, e.g. `{ "class:lowca/advanced_skill": "mistrzostwo_broni_bialej" }`.
   */
  grantChoices: Record<string, string>;
  /**
   * Handbook path options picked at path levels with a choice; levels without one give all
   * their options (./progression.ts).
   */
  pathOptionIds: string[];
  /** Handbook talents picked (one per talent level). */
  talentIds: string[];
  /** Armour slots with something worn in them ("Głowa"). */
  wornArmorSlots?: string[];
  rage?: number;
  activeStanceId?: string;
  /** Forms and strengthenings that are on. */
  activeIds?: readonly string[];
  /** Życie and Energia as they are now. The maxima are those of the last derivation: none of the bonuses changes them. */
  pools?: GrantContext["pools"];
  gearFacts?: ReturnType<typeof gearFacts>;
  /** The player's counters and marks of the other quests (domain/quests). */
  quests?: QuestRecords;
  /** What quests count besides the derived sheet. */
  madness?: number;
  knownRecipeIds?: readonly string[];
  herbalismSpent?: number;
  /** Abilities the player bought with PU (handbook ids). */
  boughtAbilityIds: string[];
  /** The levels abilities were bought at, for their "Awanse"; absent when the player never said. */
  takenAt?: Record<string, number>;
  /** The situation the sheet is asked about; none for the sheet as shown (./situational.ts). */
  situation?: SituationId;
  /**
   * Skill rank levels bought with PU (#35 decision 2), e.g. `{ "skill:atletyka": [2, 3] }`.
   * A level a grant also covers is refunded, not lost.
   */
  boughtSkillLevels: Record<SkillKey, number[]>;
  modifiers: EngineModifier[];
  /**
   * Explicit custom skill grants (#35 migrator): rank per skill, from the
   * `v1:legacy-grant` source. A v1 save kept race/origin grants written at
   * creation that the handbook no longer gives (before #42 a Syrena got
   * Parada 1); the migrator keeps each one here instead of dropping it. They
   * act like any grant (cover the bottom levels).
   */
  customSkillRanks?: Record<string, number>;
  /**
   * Explicit custom abilities (#35 migrator): abilities (handbook ids) the player
   * keeps although no handbook grant gives them and they were not bought.
   * derive() shows them from `v1:legacy-ability`.
   */
  customAbilityIds?: string[];
  /** The character sits on a mount. */
  mounted?: boolean;
}

/** Punkty Przeznaczenia every character starts with (handbook p. 15). */
export const BASE_DESTINY_POINTS = 3;

const toSize = (value: string): Size =>
  SIZES.includes(value as Size) ? (value as Size) : "Średni";

/** Choices shared by live derivation and save migration after identity and creation picks are mapped. */
export const characterChoiceInputs = (character: Character): EngineInputs => {
  const raceId = isRaceId(character.raceId) ? character.raceId : undefined;
  const classId = isClassId(character.classId) ? character.classId : undefined;
  const originId = isOriginId(character.originId)
    ? character.originId
    : undefined;
  const pathId = isClassPathId(character.pathId) ? character.pathId : undefined;
  const grantChoices = { ...character.grantChoices };
  const loa = character.raceCreationChoices?.zandalariLoa;
  if (raceId === "race:trolle_zandalari" && isZandalariLoaId(loa)) {
    grantChoices[ZANDALARI_LOA_CHOICE_KEY] ??= loa;
  }

  return {
    schemaVersion: character.schemaVersion,
    level: character.experience.level,
    size: toSize(character.physicalAttributes.size),
    raceId,
    originId,
    classId,
    pathId,
    characteristics: Object.fromEntries(
      CHARACTERISTICS.map((stat) => {
        const value = character.characteristics[stat];
        return [stat, { base: value.base, development: value.development }];
      }),
    ) as Record<Characteristic, EngineCharacteristicInput>,
    grantChoices,
    pathOptionIds: [...(character.pathOptionIds ?? [])],
    talentIds: [...(character.talentIds ?? [])],
    // A v1 record has no item list; the migrator converts its armour last.
    rage: character.resources?.rage?.current,
    activeStanceId: character.activeStanceId,
    activeIds: abilitiesOn(character.uses),
    pools: {
      health: character.resources?.health,
      energy: character.resources?.energy,
    },
    knownRecipeIds: character.alchemy.knownRecipeIds,
    gearFacts: gearFacts(character.gear ?? []),
    wornArmorSlots: (character.gear ?? []).flatMap((item) =>
      isWorn(item) && item.slot ? [item.slot] : [],
    ),
    quests: character.quests ?? {},
    madness: character.madness,
    herbalismSpent: character.alchemy.herbalismPrepSpentTotal,
    boughtAbilityIds: character.abilities.abilities
      .filter((ability) => ability.bought && ability.abilityId)
      .map((ability) => ability.abilityId as string),
    takenAt: Object.fromEntries(
      character.abilities.abilities.flatMap(({ abilityId, takenAtLevel }) =>
        abilityId && takenAtLevel ? [[abilityId, takenAtLevel]] : [],
      ),
    ),
    boughtSkillLevels: {},
    modifiers: [],
  };
};

/** Source id the save uses for an ability kept outside handbook grants or purchases. */
export const LEGACY_ABILITY_SOURCE = "v1:legacy-ability";

/**
 * Inputs of a live character: explicit modifiers, stored bought
 * levels and custom grants only. Never reads the ledger or a stored total.
 */
export const baseInputs = (character: Character): EngineInputs => {
  const inputs = characterChoiceInputs(character);
  const bought: Record<string, number[]> = {};
  for (const [key, progress] of Object.entries(character.skills)) {
    if (progress?.boughtLevels?.length)
      bought[key] = [...progress.boughtLevels];
  }
  inputs.boughtSkillLevels = bought;
  inputs.modifiers = (character.modifiers ?? []).map((modifier) => ({
    ...modifier,
  }));

  inputs.customSkillRanks = { ...(character.customSkillRanks ?? {}) };
  inputs.customAbilityIds = character.abilities.abilities
    .filter(
      (ability) =>
        ability.abilityId &&
        !ability.bought &&
        ability.grantedBySourceIds?.includes(LEGACY_ABILITY_SOURCE),
    )
    .map((ability) => ability.abilityId as string);
  inputs.mounted = (character.companions ?? []).some(
    ({ id }) => id === character.riddenCompanionId,
  );
  return inputs;
};
