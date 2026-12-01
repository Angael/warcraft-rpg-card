/**
 * Why: the engine's input contract (#35 target model: save = player choices).
 * `inputsFromV1Character` reads only choices from a v1 character and ignores
 * everything v1 stores as a result (ledger, `bonus`, maxima, granted flags).
 * Use in: derive() callers, the shadow comparison, the future save migrator.
 * Keep out: calculation. Anything computed from these inputs belongs in derive.ts.
 */
import type { Character } from "@/types/character";
import {
  CHARACTERISTICS,
  type Characteristic,
  SIZES,
  type Size,
} from "@/types/enums";

export interface EngineCharacteristicInput {
  base: number;
  /** XP development bought by the player. */
  development: number;
  /** Typed in by the player (v1 has no item modifiers yet). */
  equipment: number;
  temporary: number;
}

export interface EnginePathDecisionInput {
  classId: string;
  pathId: string;
  level: number;
  options: Array<{
    optionId: string;
    selectedParameters: Record<string, string>;
  }>;
}

export interface EngineTalentDecisionInput {
  classId: string;
  tier: number;
  optionId: string;
}

export interface EngineInputs {
  schemaVersion: number;
  level: number;
  size: Size;
  raceId: string;
  originId: string;
  classId: string;
  pathId: string;
  characteristics: Record<Characteristic, EngineCharacteristicInput>;
  creation: {
    chosenStat: string;
    /** v1 stores the picked starter ability by display name. */
    chosenAbilityName: string;
    /** v1 stores the advanced skill package as its rendered label. */
    advancedSkillPackageLabel: string;
  };
  pathDecisions: EnginePathDecisionInput[];
  talentDecisions: EngineTalentDecisionInput[];
  completedAlchemyQuestIds: string[];
  /** Abilities the player bought with PU (v1 ids). */
  boughtAbilityIds: string[];
  /**
   * v1 skill ranks. v1 mixes bought and granted ranks in one number, so until
   * the skills slice stores bought levels this is used as a floor only.
   */
  legacySkillRanks: Record<string, number>;
}

const toSize = (value: string): Size =>
  SIZES.includes(value as Size) ? (value as Size) : "Średni";

export const inputsFromV1Character = (character: Character): EngineInputs => ({
  schemaVersion: character.schemaVersion,
  level: character.experience.level,
  size: toSize(character.physicalAttributes.size),
  raceId: character.raceId,
  originId: character.originId,
  classId: character.classId,
  pathId: character.pathId,
  characteristics: Object.fromEntries(
    CHARACTERISTICS.map((stat) => {
      const value = character.characteristics[stat];
      return [
        stat,
        {
          base: value.base,
          development: value.development,
          equipment: value.equipment,
          temporary: value.temporary,
        },
      ];
    }),
  ) as Record<Characteristic, EngineCharacteristicInput>,
  creation: {
    chosenStat: character.classCreationChoices.chosenStat,
    chosenAbilityName: character.classCreationChoices.chosenAbility,
    advancedSkillPackageLabel:
      character.classCreationChoices.advancedSkillPackage,
  },
  pathDecisions: character.pathDecisionHistory.map((record) => ({
    classId: record.classId,
    pathId: record.pathId,
    level: record.level,
    options: record.selectedOptions.map((option) => ({
      optionId: option.optionId,
      selectedParameters: option.selectedParameters ?? {},
    })),
  })),
  talentDecisions: character.talentDecisionHistory.map((record) => ({
    classId: record.classId,
    tier: record.tier,
    optionId: record.selectedOption.optionId,
  })),
  completedAlchemyQuestIds: [...character.alchemy.completedQuestIds],
  boughtAbilityIds: character.abilities.abilities
    .filter((ability) => ability.bought && ability.abilityId)
    .map((ability) => ability.abilityId as string),
  legacySkillRanks: Object.fromEntries(
    Object.entries(character.skills).map(([key, progress]) => [
      key,
      Math.max(0, Math.floor(progress?.rank ?? 0)),
    ]),
  ),
});
