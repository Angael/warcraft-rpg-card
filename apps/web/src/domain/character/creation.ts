/** Applies wizard selections to a new character before deriving the sheet fields. */
import { getStartingSize } from "@/data/races";
import {
  type ClassStarterKit,
  type StarterKitSelections,
  resolveStarterKitItems,
} from "@/data/starting/classStarterKits";
import {
  toV1ClassId,
  toV1OriginId,
  toV1RaceId,
} from "@/domain/character/v1IdBridge";
import {
  type ZandalariLoaId,
  setZandalariLoa,
} from "@/domain/character/zandalariLoa";
import { classCreationGrantChoices } from "@/domain/engine/inputs";
import { refreshDerivedFields } from "@/domain/save/saveV2";
import {
  getClassStarterAbilities,
  getClassStartingData,
} from "@/lib/classStartingData";
import { getSkillNameByKey } from "@/lib/skillReferenceData";
import { getDefaultEnergyResourceNameForClass } from "@/lib/wowReferenceData";
import { type Character, createDefaultCharacter } from "@/types/character";
import {
  CHARACTERISTICS,
  CHARACTERISTIC_NAMES,
  type Characteristic,
  type ClassId,
  type ClassPathId,
  type RaceId,
} from "@/types/enums";

export const BASE_CHARACTERISTIC_POOL = [
  14, 16, 18, 18, 20, 20, 22, 22, 24,
] as const;

export const TESTED_RACE_IDS = new Set<RaceId>([
  "race:sethrakowie",
  "race:ludzie",
  "race:draenei",
]);

export const TESTED_CLASS_IDS = new Set<ClassId>([
  "class:druid",
  "class:wojownik",
  "class:lotr",
]);

export const TESTED_CLASS_PATH_IDS = new Set<ClassPathId>([
  "classPath:druid:druid_kla",
  "classPath:wojownik:gladiator",
  "classPath:lotr:truciciel",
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
  /** Null: player skips the handbook kit (campaign-adjusted equipment). */
  starterKit?: ClassStarterKit | null;
  starterKitSelections?: StarterKitSelections;
}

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

  const legacyClassId = toV1ClassId(input.selectedClass);
  const classStartingData = getClassStartingData(legacyClassId);
  const selectedClassAbility = getClassStarterAbilities(
    legacyClassId,
  ).choiceGroup.find((ability) => ability.id === input.chosenAbilityId);
  const advancedSkills =
    classStartingData?.advancedSkillChoice?.options[input.advancedChoiceIdx] ??
    [];
  const legacyRaceId = toV1RaceId(input.selectedRace);
  character = {
    ...character,
    name: input.characterName.trim() || "Nowy Bohater",
    raceId: input.selectedRace,
    originId: input.originId,
    classId: input.selectedClass,
    classPathId: input.selectedPathDefinitionPathId,
    pathId: input.selectedPath,
    physicalAttributes: legacyRaceId
      ? {
          ...character.physicalAttributes,
          size: getStartingSize(
            legacyRaceId,
            toV1OriginId(input.originId) || null,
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
      advancedSkillPackage: advancedSkills
        .map((entry) => `${getSkillNameByKey(entry.skillKey)} (${entry.rank})`)
        .join(", "),
      freePUBasic: classStartingData?.freePUBasic ?? 0,
    },
    grantChoices: input.selectedClass
      ? classCreationGrantChoices(
          input.selectedClass,
          input.chosenStat,
          selectedClassAbility?.id,
          advancedSkills,
        )
      : {},
  };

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

  // Path level 1 picks and talents stay open: they are derived from the level (progression.ts).
  if (input.zandalariLoa) {
    character = setZandalariLoa(character, input.zandalariLoa);
  }

  const created = refreshDerivedFields({ ...character, isCreated: true });
  return {
    ...created,
    resources: {
      ...created.resources,
      health: {
        ...created.resources.health,
        current: created.resources.health.max,
      },
    },
  };
};
