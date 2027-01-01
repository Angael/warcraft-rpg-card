/**
 * Why: turns the creation wizard's picks into a new character. It stores choices only (handbook
 * identity ids, `grantChoices` picks, base characteristics, size, the optional starter kit);
 * derive() fills everything the race, origin, class and path grant.
 * Use in: the creation wizard and tests that need a freshly created character.
 * Keep out: what the wizard offers (./creationOptions.ts) and rendering.
 */
import { CLASS_CHARACTERISTIC_PRIORITY } from "@/data/recommendedCharacteristics";
import {
  type ClassStarterKit,
  type StarterKitSelections,
  resolveStarterKitItems,
} from "@/data/starterKits";
import { handbookAbility } from "@/domain/abilities/handbookAbilities";
import { classFreeBasicPu } from "@/domain/character/creationOptions";
import { createGear } from "@/domain/character/gear";
import { restedHealth } from "@/domain/character/vital";
import { handbookChoiceOptions } from "@/domain/engine/handbookGrants";
import { restingPools } from "@/domain/engine/pools";
import { pathLevelsOf } from "@/domain/engine/progression";
import { refreshDerivedFields } from "@/domain/save/saveV2";
import { ruleText } from "@/lib/handbookRules";
import { getSkillNameByKey } from "@/lib/skillReferenceData";
import { type Character, createDefaultCharacter } from "@/types/character";
import {
  CHARACTERISTICS,
  type Characteristic,
  type ClassId,
  type ClassPathId,
  type OriginId,
  type RaceId,
  type Size,
  isClassId,
} from "@/types/enums";
import type { GearItem } from "@/types/schemas";
import { choiceKey } from "@wrpg/handbook";

/** The values the handbook hands out, one per characteristic: "14, 16, 18…". */
export const BASE_CHARACTERISTIC_POOL: readonly number[] = ruleText(
  "rule:tworzenie_postaci:krok_pierwszy_ustalanie_cech",
)
  .split("\n")
  .at(-1)!
  .split(",")
  .map(Number);

export type BaseCharacteristics = Record<Characteristic, number>;

/** The pool split suggested for the class (largest value to its most important characteristic). */
export const recommendedCharacteristics = (
  classId: string,
): BaseCharacteristics => {
  const priority =
    (isClassId(classId) && CLASS_CHARACTERISTIC_PRIORITY[classId]) ||
    CHARACTERISTICS;
  const values = [...BASE_CHARACTERISTIC_POOL].sort((a, b) => b - a);
  return Object.fromEntries(
    priority.map((characteristic, index) => [characteristic, values[index]]),
  ) as BaseCharacteristics;
};

export const swapCharacteristics = (
  values: BaseCharacteristics,
  a: Characteristic,
  b: Characteristic,
): BaseCharacteristics => ({ ...values, [a]: values[b], [b]: values[a] });

/**
 * One step up (or down) for a characteristic, keeping the pool: it trades values with the nearest higher
 * (lower) one. Of several with that value the one the class needs least gives its value up, and the one it
 * needs most takes the better value. Null at the end of the scale.
 */
export const stepCharacteristic = (
  values: BaseCharacteristics,
  characteristic: Characteristic,
  direction: 1 | -1,
  recommended: BaseCharacteristics,
): BaseCharacteristics | null => {
  const distance = (c: Characteristic) =>
    (values[c] - values[characteristic]) * direction;
  const [partner] = CHARACTERISTICS.filter((c) => distance(c) > 0).sort(
    (a, b) =>
      distance(a) - distance(b) ||
      (recommended[a] - recommended[b]) * direction,
  );
  return partner ? swapCharacteristics(values, characteristic, partner) : null;
};

/** Display labels the class tab still shows for the class picks (the picks themselves are in `grantChoices`). */
export const classCreationLabels = (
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
    return [`${getSkillNameByKey(grant.skillId)} (${grant.rank})`];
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

/** A new character starts rested: full health and stamina, class pools as they are between fights. */
export const readyToPlay = (character: Character): Character => {
  const derived = refreshDerivedFields(character);
  const { stamina } = derived.resources;
  return refreshDerivedFields({
    ...derived,
    resources: {
      ...derived.resources,
      health: restedHealth(derived.resources),
      ...restingPools(derived.resources),
      stamina: { ...stamina, current: stamina.max },
    },
  });
};

/** "Tracisz dostęp do pancerzy skórzanych i lekkich": the armour of the class the path may not wear from level 1. */
const mayNotWear = (
  pathId: string,
  armorKind: GearItem["armorKind"],
): boolean => {
  const word = { light: "lekkich", leather: "skórzanych" } as Record<
    string,
    string | undefined
  >;
  const lost = pathLevelsOf(pathId)
    .filter(({ level, choose }) => level === 1 && choose === undefined)
    .flatMap(({ options }) => options)
    .map(
      (id) =>
        /traci(?:sz)? dostęp do pancerzy ([^.,]+)/iu.exec(ruleText(id))?.[1],
    )
    .join(" ");
  const own = armorKind && word[armorKind];
  return Boolean(own && lost.includes(own));
};

export interface CreateCharacterFromWizardInput {
  characterName: string;
  raceId: RaceId | "";
  originId: OriginId | "";
  classId: ClassId | "";
  pathId: ClassPathId | "";
  baseCharacteristics: BaseCharacteristics;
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
    updatedCharacteristics[characteristic] = {
      ...updatedCharacteristics[characteristic],
      base: input.baseCharacteristics[characteristic],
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
    characteristics: updatedCharacteristics,
    classCreationChoices: input.classId
      ? classCreationLabels(input.classId, input.grantChoices)
      : character.classCreationChoices,
    grantChoices: { ...input.grantChoices },
  };

  if (input.starterKit) {
    character = {
      ...character,
      gear: resolveStarterKitItems(
        input.starterKit,
        input.starterKitSelections ?? {},
      ).map(({ listNote: _listNote, ...item }) => {
        const gear = createGear(item);
        // The kit is the class's: what the path may not wear stays in the backpack.
        return mayNotWear(input.pathId, gear.armorKind)
          ? { ...gear, stowed: true }
          : gear;
      }),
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
