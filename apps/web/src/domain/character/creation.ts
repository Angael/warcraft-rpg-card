/**
 * Why: turns the creation wizard's picks into a new character. It stores choices only (handbook
 * identity ids, `grantChoices` picks, base characteristics, size, the optional starter kit);
 * derive() fills everything the race, origin, class and path grant.
 * Use in: the creation wizard and tests that need a freshly created character.
 * Keep out: what the wizard offers (./creationOptions.ts) and rendering.
 */
import {
  type ClassStarterKit,
  type StarterKitSelections,
  resolveStarterKitItems,
} from "@/data/starterKits";
import { handbookAbility } from "@/domain/abilities/handbookAbilities";
import { classFreeBasicPu } from "@/domain/character/creationOptions";
import {
  handbookChoiceOptions,
  skillKeyOf,
} from "@/domain/engine/handbookGrants";
import { refreshDerivedFields } from "@/domain/save/saveV2";
import { getSkillNameByKey } from "@/lib/skillReferenceData";
import { getDefaultEnergyResourceNameForClass } from "@/lib/wowReferenceData";
import { type Character, createDefaultCharacter } from "@/types/character";
import {
  CHARACTERISTICS,
  CHARACTERISTIC_NAMES,
  type Characteristic,
  type ClassId,
  type ClassPathId,
  type OriginId,
  type RaceId,
  type Size,
} from "@/types/enums";
import { choiceKey } from "@wrpg/handbook";

export const BASE_CHARACTERISTIC_POOL = [
  14, 16, 18, 18, 20, 20, 22, 22, 24,
] as const;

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

/** Display labels the class tab still shows for the class picks (the picks themselves are in `grantChoices`). */
const classCreationLabels = (
  classId: string,
  grantChoices: Readonly<Record<string, string>>,
) => {
  const picked = (choiceId: string) =>
    handbookChoiceOptions(classId, choiceId)?.find(
      (option) => option.id === grantChoices[choiceKey(classId, choiceId)],
    );
  const stat = picked("characteristic")?.id.toUpperCase() ?? "";
  const ability = picked("starter_ability")?.grants.find(
    (grant) => grant.kind === "ability",
  );
  const skills = (picked("advanced_skill")?.grants ?? []).flatMap((grant) => {
    if (grant.kind !== "skillRank") return [];
    const key = skillKeyOf(grant.skillId);
    return key ? [`${getSkillNameByKey(key)} (${grant.rank})`] : [];
  });
  return {
    chosenStat: stat,
    chosenAbility:
      ability?.kind === "ability"
        ? (handbookAbility(ability.abilityId)?.name ?? "")
        : "",
    advancedSkillPackage: skills.join(", "),
    freePUBasic: classFreeBasicPu(classId),
  };
};

export interface CreateCharacterFromWizardInput {
  characterName: string;
  raceId: RaceId | "";
  originId: OriginId | "";
  classId: ClassId | "";
  pathId: ClassPathId | "";
  baseCharacteristics: Record<Characteristic, number | null>;
  /** Picks inside the race/origin/class grants by `choiceKey` (class characteristic, Loa…). */
  grantChoices: Readonly<Record<string, string>>;
  /** From the handbook "Rozmiar" field (./creationOptions.ts › startingSize). */
  size: Size;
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

  character = {
    ...character,
    name: input.characterName.trim() || "Nowy Bohater",
    raceId: input.raceId,
    originId: input.originId,
    classId: input.classId,
    classPathId: input.pathId,
    pathId: input.pathId,
    physicalAttributes: { ...character.physicalAttributes, size: input.size },
    resources: {
      ...character.resources,
      energyName: getDefaultEnergyResourceNameForClass(input.classId),
    },
    characteristics: updatedCharacteristics,
    classCreationChoices: input.classId
      ? classCreationLabels(input.classId, input.grantChoices)
      : character.classCreationChoices,
    grantChoices: { ...input.grantChoices },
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
