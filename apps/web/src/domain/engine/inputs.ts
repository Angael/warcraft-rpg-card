/**
 * Why: the engine's input contract (#35 target model: save = player choices).
 * Inputs hold ids only, typed where an enum exists, so derive() never looks
 * anything up by a display name or label.
 * `inputsFromV1Character` is the only place that reads a v1 character: it takes
 * the choices, translates v1's label-keyed creation picks to ids, and ignores
 * everything v1 stores as a result (ledger, `bonus`, maxima, granted flags).
 * Use in: derive() callers, the shadow comparison, the future save migrator.
 * Keep out: calculation. Anything computed from these inputs belongs in derive.ts.
 */
import { ABILITY_REGISTRY_BY_ID } from "@/lib/abilityCatalog";
import { getClassStartingData } from "@/lib/classStartingData";
import { getSkillNameByKey } from "@/lib/skillReferenceData";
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

export interface EngineCharacteristicInput {
  base: number;
  /** XP development bought by the player. */
  development: number;
  /** Typed in by the player (v1 has no item modifiers yet). */
  equipment: number;
  temporary: number;
}

export interface EnginePathDecisionInput {
  classId: ClassId;
  pathId: ClassPathId;
  level: number;
  options: Array<{
    optionId: string;
    selectedParameters: Record<string, string>;
  }>;
}

export interface EngineTalentDecisionInput {
  classId: ClassId;
  tier: number;
  optionId: string;
}

export interface EngineInputs {
  schemaVersion: number;
  level: number;
  size: Size;
  raceId: RaceId;
  /** Undefined until an origin is picked. */
  originId?: OriginId;
  classId: ClassId;
  /** Undefined until a path is picked. */
  pathId?: ClassPathId;
  characteristics: Record<Characteristic, EngineCharacteristicInput>;
  creation: {
    chosenStat?: Characteristic;
    /** Ability id from the class starter choice group. */
    chosenAbilityId?: string;
    /** Skill keys of the picked advanced skill package (identifies the package). */
    advancedSkillPackage?: SkillKey[];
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
  legacySkillRanks: Record<SkillKey, number>;
}

export interface V1InputsResult {
  inputs: EngineInputs;
  /** v1 values that could not be turned into an engine input ("<field>:<value>"). */
  unresolved: string[];
}

const toSize = (value: string): Size =>
  SIZES.includes(value as Size) ? (value as Size) : "Średni";

const isCharacteristic = (value: string): value is Characteristic =>
  CHARACTERISTICS.includes(value as Characteristic);

const v1SkillPackageLabel = (skills: { skillKey: string; rank: number }[]) =>
  skills
    .map((entry) => `${getSkillNameByKey(entry.skillKey)} (${entry.rank})`)
    .join(", ");

/** Reads the choices of a v1 character. Throws only when race or class is not a known id. */
export const inputsFromV1Character = (character: Character): V1InputsResult => {
  const unresolved: string[] = [];
  const note = (field: string, value: string) =>
    unresolved.push(`${field}:${value}`);

  const { raceId, originId, classId, pathId } = character;
  if (!isRaceId(raceId) || !isClassId(classId)) {
    throw new Error(
      `v1 character has unknown race/class: ${raceId}/${classId}`,
    );
  }
  if (originId && !isOriginId(originId)) note("originId", originId);
  if (pathId && !isClassPathId(pathId)) note("pathId", pathId);

  // v1 stores the starter ability by display name and the skill package as
  // its rendered label; both are resolved to ids here, once.
  const choices = character.classCreationChoices;
  const classData = getClassStartingData(classId);
  if (choices.chosenStat && !isCharacteristic(choices.chosenStat)) {
    note("chosenStat", choices.chosenStat);
  }
  let chosenAbilityId: string | undefined;
  if (choices.chosenAbility) {
    const choiceGroup = classData?.startingAbilities?.choiceGroup ?? [];
    chosenAbilityId = choiceGroup.find(
      (id) => ABILITY_REGISTRY_BY_ID[id]?.name === choices.chosenAbility,
    );
    if (!chosenAbilityId) note("chosenAbility", choices.chosenAbility);
  }
  let advancedSkillPackage: SkillKey[] | undefined;
  if (choices.advancedSkillPackage) {
    advancedSkillPackage = classData?.advancedSkillChoice?.options
      .find(
        (option) =>
          v1SkillPackageLabel(option) === choices.advancedSkillPackage,
      )
      ?.map((grant) => grant.skillKey);
    if (!advancedSkillPackage) {
      note("advancedSkillPackage", choices.advancedSkillPackage);
    }
  }

  const pathDecisions: EnginePathDecisionInput[] = [];
  for (const record of character.pathDecisionHistory) {
    if (!isClassId(record.classId) || !isClassPathId(record.pathId)) {
      note(
        "pathDecision",
        `${record.classId}_${record.pathId}_${record.level}`,
      );
      continue;
    }
    pathDecisions.push({
      classId: record.classId,
      pathId: record.pathId,
      level: record.level,
      options: record.selectedOptions.map((option) => ({
        optionId: option.optionId,
        selectedParameters: option.selectedParameters ?? {},
      })),
    });
  }
  const talentDecisions: EngineTalentDecisionInput[] = [];
  for (const record of character.talentDecisionHistory) {
    if (!isClassId(record.classId)) {
      note("talentDecision", `${record.classId}::talent::${record.tier}`);
      continue;
    }
    talentDecisions.push({
      classId: record.classId,
      tier: record.tier,
      optionId: record.selectedOption.optionId,
    });
  }

  const inputs: EngineInputs = {
    schemaVersion: character.schemaVersion,
    level: character.experience.level,
    size: toSize(character.physicalAttributes.size),
    raceId,
    originId: originId && isOriginId(originId) ? originId : undefined,
    classId,
    pathId: pathId && isClassPathId(pathId) ? pathId : undefined,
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
      chosenStat:
        choices.chosenStat && isCharacteristic(choices.chosenStat)
          ? choices.chosenStat
          : undefined,
      chosenAbilityId,
      advancedSkillPackage,
    },
    pathDecisions,
    talentDecisions,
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
  };
  return { inputs, unresolved };
};
