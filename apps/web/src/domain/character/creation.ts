import type {
  RaceAbilityBook,
  RaceAbilityBookEntry,
} from "@/data/abilities/races/types";
import type { ClassPathDecisionDefinition } from "@/data/paths/types";
import { getStartingSize } from "@/data/races";
import {
  type ClassStarterKit,
  type StarterKitSelections,
  resolveStarterKitItems,
} from "@/data/starting/classStarterKits";
import type {
  ClassStarterAbilities,
  ClassStartingData,
  SkillGrant,
} from "@/data/starting/classStartingData";
import type {
  RaceEntry,
  RaceStartingData,
} from "@/data/starting/raceStartingData";
import {
  type ZandalariLoaId,
  setZandalariLoa,
} from "@/domain/character/zandalariLoa";
import { refreshDerivedFields } from "@/domain/save/saveV2";
import { buildPathDecisionId } from "@/lib/classPathDecisions";
import { applyUnifiedGrantEffectsToCharacter } from "@/lib/grants/applyUnifiedEffects";
import { applyGrantBundle } from "@/lib/grants/engine";
import {
  clampSkillRank,
  getSkillNameByKey,
  getSkillReferenceByKey,
} from "@/lib/skillReferenceData";
import { getMissingTalentDecisionsUpToLevel } from "@/lib/talentDecisions";
import { getDefaultEnergyResourceNameForClass } from "@/lib/wowReferenceData";
import { type Character, createDefaultCharacter } from "@/types/character";
import {
  CHARACTERISTICS,
  CHARACTERISTIC_NAMES,
  CLASS_ID,
  CLASS_PATH_ID,
  type Characteristic,
  type ClassId,
  type ClassPathId,
  RACE_ID,
  type RaceId,
  isOriginId,
} from "@/types/enums";
import type { UnifiedGrantEffects } from "@/types/grants/unified";

export const BASE_CHARACTERISTIC_POOL = [
  14, 16, 18, 18, 20, 20, 22, 22, 24,
] as const;

export const TESTED_RACE_IDS = new Set<RaceId>([
  RACE_ID.sethrakowie,
  RACE_ID.ludzie,
  RACE_ID.draenei,
]);

export const TESTED_CLASS_IDS = new Set<ClassId>([
  CLASS_ID.druid,
  CLASS_ID.wojownik,
  CLASS_ID.lotr,
]);

export const TESTED_CLASS_PATH_IDS = new Set<ClassPathId>([
  CLASS_PATH_ID.druid_druid_kla,
  CLASS_PATH_ID.wojownik_gladiator,
  CLASS_PATH_ID.lotr_truciciel,
]);

export const statLabel = (stat: string, bonus: number): string => {
  const name = CHARACTERISTIC_NAMES[stat as Characteristic] ?? stat;
  const sign = bonus >= 0 ? "+" : "";
  return `${stat} (${name}) ${sign}${bonus}`;
};

export const createInitialBaseCharacteristics = (
  isDevMode: boolean,
): Record<Characteristic, number | null> =>
  Object.fromEntries(
    CHARACTERISTICS.map((characteristic, index) => [
      characteristic,
      isDevMode ? BASE_CHARACTERISTIC_POOL[index] : null,
    ]),
  ) as Record<Characteristic, number | null>;

export const buildValueCountMap = (
  values: readonly (number | null)[],
): Map<number, number> => {
  const counts = new Map<number, number>();
  for (const value of values) {
    if (value === null) continue;
    counts.set(value, (counts.get(value) ?? 0) + 1);
  }
  return counts;
};

export const getBaseValueOptions = (
  characteristic: Characteristic,
  baseCharacteristics: Record<Characteristic, number | null>,
  basePoolCounts: ReadonlyMap<number, number>,
  baseAssignedCounts: ReadonlyMap<number, number>,
): Array<{ value: string; label: string }> => {
  const currentValue = baseCharacteristics[characteristic];

  return [...basePoolCounts.entries()]
    .map(([value, totalCount]) => {
      const assignedCount = baseAssignedCounts.get(value) ?? 0;
      const reservedByCurrent = currentValue === value ? 1 : 0;
      const available = totalCount - (assignedCount - reservedByCurrent);
      return { value, available };
    })
    .filter((entry) => entry.available > 0)
    .sort((a, b) => a.value - b.value)
    .map((entry) => ({
      value: String(entry.value),
      label:
        entry.available > 1
          ? `${entry.value} (${entry.available}x)`
          : String(entry.value),
    }));
};

export const mapSkillRanks = (
  characterSkills: Record<string, { rank: number }>,
  skills: SkillGrant[],
): NonNullable<UnifiedGrantEffects["skillRanks"]> =>
  skills
    .map((entry) => {
      const reference = getSkillReferenceByKey(entry.skillKey);
      if (!reference) return null;
      const rank = clampSkillRank(reference, entry.rank);
      const previousRank = characterSkills[reference.key]?.rank ?? 0;
      if (rank <= 0) return null;
      return { skillKey: reference.key, rank, previousRank };
    })
    .filter(
      (
        entry,
      ): entry is { skillKey: string; rank: number; previousRank: number } =>
        Boolean(entry?.skillKey),
    );

interface CreateCharacterFromWizardInput {
  characterName: string;
  selectedRace: RaceId | "";
  originId: string;
  selectedClass: ClassId | "";
  selectedPath: ClassPathId | "";
  selectedPathDefinitionPathId: ClassPathId | "";
  baseCharacteristics: Record<Characteristic, number | null>;
  chosenStat: string;
  chosenAbilityId: string;
  advancedChoiceIdx: number;
  /** Zandalari "Kraina Bogów" pick; ignored for other races. */
  zandalariLoa?: ZandalariLoaId | null;
  raceData: RaceEntry | null;
  raceAbilityBook: RaceAbilityBook | null;
  originData: RaceStartingData | null;
  originAbilities: readonly RaceAbilityBookEntry[];
  classStartingData: ClassStartingData | null;
  classStarterAbilities: ClassStarterAbilities;
  level1PathDecision: ClassPathDecisionDefinition | null;
  /** Null: player skips the handbook kit (campaign-adjusted equipment). */
  starterKit?: ClassStarterKit | null;
  starterKitSelections?: StarterKitSelections;
}

const applyCreationEffects = (
  character: Character,
  effects: UnifiedGrantEffects,
  sourceId: string,
): Character => {
  const withEffects = applyUnifiedGrantEffectsToCharacter(
    character,
    effects,
    sourceId,
  );

  return {
    ...withEffects,
    grantLedger: applyGrantBundle(withEffects.grantLedger, {
      sourceId,
      effects,
    }),
  };
};

const toAbilityIds = (entries: readonly { id?: string }[]): string[] =>
  entries
    .map((entry) => entry.id)
    .filter((abilityId): abilityId is string => Boolean(abilityId));

export const createCharacterFromWizardInput = (
  input: CreateCharacterFromWizardInput,
): Character => {
  let character = createDefaultCharacter();
  const updatedCharacteristics = { ...character.characteristics };

  for (const characteristic of CHARACTERISTICS) {
    const assignedValue = input.baseCharacteristics[characteristic];
    if (assignedValue === null) continue;
    updatedCharacteristics[characteristic] = {
      ...updatedCharacteristics[characteristic],
      base: assignedValue,
    };
  }

  const selectedClassAbility =
    input.classStarterAbilities.choiceGroup.find(
      (ability) => ability.id === input.chosenAbilityId,
    ) ?? null;

  character = {
    ...character,
    name: input.characterName.trim() || "Nowy Bohater",
    raceId: input.selectedRace,
    originId: input.originId,
    classId: input.selectedClass,
    classPathId: input.selectedPathDefinitionPathId,
    pathId: input.selectedPath,
    physicalAttributes: input.selectedRace
      ? {
          ...character.physicalAttributes,
          size: getStartingSize(
            input.selectedRace,
            isOriginId(input.originId) ? input.originId : null,
          ),
        }
      : character.physicalAttributes,
    resources: {
      ...character.resources,
      energyName: getDefaultEnergyResourceNameForClass(input.selectedClass),
    },
    characteristics: updatedCharacteristics,
    classCreationChoices: {
      chosenStat: input.chosenStat,
      chosenAbility: selectedClassAbility?.name ?? "",
      advancedSkillPackage: input.classStartingData?.advancedSkillChoice
        ? (
            input.classStartingData.advancedSkillChoice.options[
              input.advancedChoiceIdx
            ] ?? []
          )
            .map(
              (entry) => `${getSkillNameByKey(entry.skillKey)} (${entry.rank})`,
            )
            .join(", ")
        : "",
      freePUBasic: input.classStartingData?.freePUBasic ?? 0,
    },
  };

  if (input.raceData) {
    const effects: UnifiedGrantEffects = {
      statBonuses: input.raceData.base.stats as Partial<
        Record<Characteristic, number>
      >,
      skillRanks: mapSkillRanks(character.skills, input.raceData.base.skills),
      abilities: toAbilityIds(input.raceAbilityBook?.baseAbilities ?? []).map(
        (abilityId) => ({ abilityId }),
      ),
    };
    character = applyCreationEffects(
      character,
      effects,
      `race:${input.selectedRace}`,
    );
  }

  if (input.originData && input.originId) {
    const effects: UnifiedGrantEffects = {
      statBonuses: input.originData.stats as Partial<
        Record<Characteristic, number>
      >,
      skillRanks: mapSkillRanks(character.skills, input.originData.skills),
      abilities: toAbilityIds(input.originAbilities).map((abilityId) => ({
        abilityId,
      })),
    };
    character = applyCreationEffects(
      character,
      effects,
      `origin:${character.originId}`,
    );
  }

  if (input.classStartingData) {
    const classStats = { ...input.classStartingData.stats };
    if (input.chosenStat && input.classStartingData.choiceStats) {
      classStats[input.chosenStat] =
        (classStats[input.chosenStat] ?? 0) +
        input.classStartingData.choiceStats.bonus;
    }

    const allSkills = [
      ...input.classStartingData.basicSkills,
      ...input.classStartingData.combatSkills,
      ...input.classStartingData.advancedSkills,
    ];
    if (input.classStartingData.advancedSkillChoice) {
      const group =
        input.classStartingData.advancedSkillChoice.options[
          input.advancedChoiceIdx
        ];
      if (group) allSkills.push(...group);
    }

    const classAbilityIds = input.classStarterAbilities.alwaysGranted.map(
      (ability) => ability.id,
    );
    if (input.chosenAbilityId) {
      const chosen = input.classStarterAbilities.choiceGroup.find(
        (ability) => ability.id === input.chosenAbilityId,
      );
      if (chosen) classAbilityIds.push(chosen.id);
    }

    const effects: UnifiedGrantEffects = {
      statBonuses: classStats as Partial<Record<Characteristic, number>>,
      skillRanks: mapSkillRanks(character.skills, allSkills),
      abilities: classAbilityIds.map((abilityId) => ({ abilityId })),
    };
    character = applyCreationEffects(
      character,
      effects,
      `class:${input.selectedClass}`,
    );
  }

  if (input.starterKit) {
    const kitItems = resolveStarterKitItems(
      input.starterKit,
      input.starterKitSelections ?? {},
    );
    const kitNotes = kitItems
      .filter(({ weapon, armor }) => !weapon && !armor)
      .map(({ name, quantity, weight, description }) =>
        [
          quantity > 1 ? `${quantity}× ${name}` : name,
          description,
          weight > 0 ? `${Number((quantity * weight).toFixed(2))} j.` : "",
        ]
          .filter(Boolean)
          .join(" · "),
      )
      .join("\n");
    character = {
      ...character,
      weapons: kitItems.flatMap(({ weapon }) =>
        weapon ? [{ ...weapon }] : [],
      ),
      equipment: {
        ...character.equipment,
        armor: kitItems.flatMap(({ armor }) => (armor ? [{ ...armor }] : [])),
        inventoryNotes: kitNotes,
      },
    };
  }

  if (input.level1PathDecision) {
    character = {
      ...character,
      pendingPathDecisions: [
        {
          decisionId: buildPathDecisionId(
            input.selectedPathDefinitionPathId,
            1,
          ),
          pathId: input.selectedPathDefinitionPathId,
          classId: input.selectedClass,
          level: 1,
          chooseCount: input.level1PathDecision.chooseCount,
          options: input.level1PathDecision.options,
        },
      ],
    };
  }

  if (input.zandalariLoa) {
    character = setZandalariLoa(character, input.zandalariLoa);
  }

  // Derived fields (ranks, bonuses, granted abilities) come from derive().
  return refreshDerivedFields({
    ...character,
    pendingTalentDecisions: getMissingTalentDecisionsUpToLevel(character),
    isCreated: true,
  });
};
