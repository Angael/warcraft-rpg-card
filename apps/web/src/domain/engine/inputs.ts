/**
 * Why: the engine's input contract (#35 target model: save = player choices).
 * Inputs hold ids only, typed where an enum exists, so derive() never looks
 * anything up by a display name or label. The v2 save (domain/save) stores
 * exactly these choices plus gameplay state.
 * Two readers:
 * - `inputsFromCharacter`: the live path. Reads an in-memory character that
 *   was hydrated from a v2 save: explicit modifiers, bought skill levels,
 *   explicit custom grants. It never reads the grant ledger or any stored
 *   total (those are caches filled from derive()).
 * - `inputsFromV1Character`: the v1 migrator and shadow tests only. Reads a
 *   v1 record: translates label-keyed creation picks to ids and splits stored
 *   totals into bought levels and hand edits ("stored minus ledger").
 *   `v1LegacySkillRanks`, `v1LegacyNumericGrants` and `v1OwnedAbilityIds` read
 *   what the v1 ledger grants, so the migrator can keep anything above the
 *   handbook as explicit save data.
 * Use in: derive() callers, the shadow comparison, the save migrator.
 * Keep out: calculation. Anything computed from these inputs belongs in derive.ts.
 */
import { getMinGrantedSkillRank } from "@/domain/character/grantLedgerRanks";
import {
  ZANDALARI_LOA_CHOICE_KEY,
  isZandalariLoaId,
} from "@/domain/character/zandalariLoaIds";
import { getPathDecisionForLevel } from "@/lib/classPathDecisions";
import {
  getClassStarterAbilities,
  getClassStartingData,
} from "@/lib/classStartingData";
import { getSkillNameByKey } from "@/lib/skillReferenceData";
import type { Character } from "@/types/character";
import {
  CHARACTERISTICS,
  type Characteristic,
  type ClassId,
  type ClassPathId,
  type OriginId,
  RACE_ID,
  type RaceId,
  SIZES,
  type Size,
  isClassId,
  isClassPathId,
  isOriginId,
  isRaceId,
} from "@/types/enums";
import type { GrantLedger, SkillKey } from "@/types/grants/unified";
import { choiceKey } from "@wrpg/handbook";
import {
  choiceOptionGivingAbility,
  handbookChoiceOptions,
  handbookGrantsFor,
  skillKeyOf,
} from "./handbookGrants";
import { mapV1Id, mapV1PathOption } from "./idMap/idMap";

/** Choice id of a class's "X lub Y" starter ability in grants.json. */
export const STARTER_ABILITY_CHOICE = "starter_ability";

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
  };
  /**
   * Picks inside handbook grant choices: option id by `choiceKey(entryId,
   * choiceId)`, e.g. `{ "class:lowca/advanced_skill": "mistrzostwo_broni_bialej" }`.
   */
  grantChoices: Record<string, string>;
  pathDecisions: EnginePathDecisionInput[];
  talentDecisions: EngineTalentDecisionInput[];
  completedAlchemyQuestIds: string[];
  /** Abilities the player bought with PU (handbook ids). */
  boughtAbilityIds: string[];
  /**
   * Skill rank levels bought with PU (#35 decision 2), e.g. `{ atletyka: [2, 3] }`.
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
  customSkillRanks?: Record<SkillKey, number>;
  /**
   * Explicit custom abilities (#35 migrator): abilities (handbook ids) the player
   * keeps although no handbook grant gives them and they were not bought.
   * derive() shows them from `v1:legacy-ability`.
   */
  customAbilityIds?: string[];
}

/** Ledger totals per target (only targets with a non-zero total). */
export interface V1LegacyNumericGrants {
  characteristics: Partial<Record<Characteristic, number>>;
  resourceMax: Partial<Record<LegacyResourceKey, number>>;
  points: Partial<Record<LegacyPointsKey, number>>;
  armor: number;
}
export type LegacyResourceKey =
  | "health"
  | "energy"
  | "stamina"
  | "preparationPoints"
  | "destinyPoints"
  | "classResource";
export type LegacyPointsKey = "generalPu" | "freeBasicPu" | "alchemyRecipePu";

/** A v1 value that could not be turned into an engine input. */
export interface V1Unresolved {
  /** Which v1 field ("chosenAbility", "advancedSkillPackage", "pathDecision"…). */
  field: string;
  /** The raw v1 value: may be any text a save holds (analytics only via ./analyticsSafe.ts). */
  value: string;
}

export interface V1InputsResult {
  inputs: EngineInputs;
  unresolved: V1Unresolved[];
}

const toSize = (value: string): Size =>
  SIZES.includes(value as Size) ? (value as Size) : "Średni";

const isCharacteristic = (value: string): value is Characteristic =>
  CHARACTERISTICS.includes(value as Characteristic);

const v1SkillPackageLabel = (skills: { skillKey: string; rank: number }[]) =>
  skills
    .map((entry) => `${getSkillNameByKey(entry.skillKey)} (${entry.rank})`)
    .join(", ");

const sameSkillSet = (a: readonly string[], b: readonly string[]) =>
  a.length === b.length && a.every((key) => b.includes(key));

// v1 identifies the advanced skill package by its rendered label; the handbook
// class choice identifies it by option id. Both name the same skills.
const ADVANCED_SKILL_CHOICE = "advanced_skill";
const advancedSkillPick = (
  classId: ClassId,
  label: string,
): { key: string; optionId: string } | undefined => {
  const classData = getClassStartingData(classId);
  const v1Package = classData?.advancedSkillChoice?.options.find(
    (option) => v1SkillPackageLabel(option) === label,
  );
  const entryId = mapV1Id("classes", classId);
  if (!v1Package || !entryId) return undefined;
  const option = handbookChoiceOptions(entryId, ADVANCED_SKILL_CHOICE)?.find(
    (candidate) =>
      sameSkillSet(
        candidate.grants.map((grant) =>
          "skillId" in grant ? (skillKeyOf(grant.skillId) ?? "") : "",
        ),
        v1Package.map((grant) => grant.skillKey),
      ),
  );
  return option
    ? { key: choiceKey(entryId, ADVANCED_SKILL_CHOICE), optionId: option.id }
    : undefined;
};

const sumValues = (values: Record<string, number> | undefined) =>
  Object.values(values ?? {}).reduce((total, value) => total + value, 0);

// The sheet stores the levels it bought (`boughtLevels`, #35 decision 2).
// Older entries have only one rank per skill: levels above the highest ledger
// grant are the ones the player added; v1 cannot tell PU purchases from hand
// edits, so all count as bought (v1 charges PU for them too).
export const v1BoughtSkillLevels = (character: Character) => {
  const bought: Record<SkillKey, number[]> = {};
  for (const [key, progress] of Object.entries(character.skills)) {
    if (progress?.boughtLevels) {
      if (progress.boughtLevels.length > 0)
        bought[key] = [...progress.boughtLevels];
      continue;
    }
    const rank = Math.max(0, Math.floor(progress?.rank ?? 0));
    const granted = getMinGrantedSkillRank(character.grantLedger, key);
    if (rank <= granted) continue;
    bought[key] = Array.from(
      { length: rank - granted },
      (_, index) => granted + index + 1,
    );
  }
  return bought;
};

/** Per skill, the highest rank the v1 ledger grants (migrator input). */
export const v1LegacySkillRanks = (character: Character) => {
  const ranks: Record<SkillKey, number> = {};
  for (const key of Object.keys(character.grantLedger.skillRankGrantsByKey)) {
    const rank = getMinGrantedSkillRank(character.grantLedger, key);
    if (rank > 0) ranks[key] = rank;
  }
  return ranks;
};

const nonZero = <K extends string>(
  entries: [K, number][],
): Partial<Record<K, number>> =>
  Object.fromEntries(entries.filter(([, value]) => value !== 0)) as Partial<
    Record<K, number>
  >;

// v1 writes path/talent "+1 Punkt Przygotowania" to pointsBonuses (it only
// raised the current value) and Triumf's baseline to pointsBonuses too; the
// handbook reads both as maxima.
export const v1LegacyNumericGrants = (
  ledger: GrantLedger,
): V1LegacyNumericGrants => ({
  characteristics: nonZero(
    CHARACTERISTICS.map((stat) => [stat, sumValues(ledger.statBonuses[stat])]),
  ),
  resourceMax: nonZero<LegacyResourceKey>([
    ["health", sumValues(ledger.resourceMaxBonuses.health)],
    ["energy", sumValues(ledger.resourceMaxBonuses.energy)],
    ["stamina", sumValues(ledger.resourceMaxBonuses.stamina)],
    [
      "preparationPoints",
      sumValues(ledger.resourceMaxBonuses.preparationPoints) +
        sumValues(ledger.pointsBonuses.preparationPoints),
    ],
    ["destinyPoints", sumValues(ledger.resourceMaxBonuses.destinyPoints)],
    ["classResource", sumValues(ledger.pointsBonuses.triumfBaseline)],
  ]),
  points: nonZero<LegacyPointsKey>([
    ["generalPu", sumValues(ledger.pointsBonuses.generalPu)],
    ["freeBasicPu", sumValues(ledger.pointsBonuses.freeBasicPu)],
    ["alchemyRecipePu", sumValues(ledger.pointsBonuses.alchemyRecipePu)],
  ]),
  armor: sumValues(ledger.armorBonuses),
});

/** Punkty Przeznaczenia every character starts with (handbook p. 15). */
export const BASE_DESTINY_POINTS = 3;

// v1 characteristic equipment/temporary fields and the hand-edited part of the
// resource maxima (stored bonus minus what grants give) become modifiers.
export const v1Modifiers = (character: Character): EngineModifier[] => {
  const modifiers: EngineModifier[] = [];
  for (const stat of CHARACTERISTICS) {
    const { equipment, temporary } = character.characteristics[stat];
    if (equipment) {
      modifiers.push({
        id: `v1:equipment:${stat}`,
        target: { kind: "characteristic", stat },
        amount: equipment,
        source: "equipment",
        label: "Ekwipunek",
        temporary: false,
        freeFromGm: false,
      });
    }
    if (temporary) {
      modifiers.push({
        id: `v1:temporary:${stat}`,
        target: { kind: "characteristic", stat },
        amount: temporary,
        source: "temporary",
        label: "Tymczasowe",
        temporary: true,
        freeFromGm: false,
      });
    }
  }
  const { resources, grantLedger } = character;
  // Hand-edited characteristic bonus: stored bonus minus ledger stat grants.
  for (const stat of CHARACTERISTICS) {
    const amount =
      character.characteristics[stat].bonus -
      sumValues(grantLedger.statBonuses[stat]);
    if (!amount) continue;
    modifiers.push({
      id: `v1:hand-edit:${stat}`,
      target: { kind: "characteristic", stat },
      amount,
      source: "v1:hand-edit",
      label: "Ręczna zmiana",
      temporary: false,
      freeFromGm: false,
    });
  }
  // Hand-edited skill chance bonus: stored minus ledger chance grants (the
  // ledger grants themselves are replaced by the handbook's).
  for (const [skillKey, stored] of Object.entries(
    character.skillChanceBonusesByKey,
  )) {
    const amount =
      (stored ?? 0) - sumValues(grantLedger.skillChanceBonusesByKey[skillKey]);
    if (!amount) continue;
    modifiers.push({
      id: `v1:hand-edit:chance:${skillKey}`,
      target: { kind: "skill", skillKey, aspect: "chance" },
      amount,
      source: "v1:hand-edit",
      label: "Ręczna zmiana",
      temporary: false,
      freeFromGm: false,
    });
  }
  // Destiny points: v1 stores the maximum itself (base 3 plus grants plus
  // whatever the player typed in the sidebar).
  const handEdits = [
    ["health", resources.maxHealthBonus],
    ["energy", resources.maxEnergyBonus],
    ["stamina", resources.maxStaminaBonus],
    ["destinyPoints", resources.maxDestinyPoints - BASE_DESTINY_POINTS],
  ] as const;
  for (const [resource, stored] of handEdits) {
    const amount = stored - sumValues(grantLedger.resourceMaxBonuses[resource]);
    if (!amount) continue;
    modifiers.push({
      id: `v1:hand-edit:${resource}`,
      target: { kind: "resourceMax", resource },
      amount,
      source: "v1:hand-edit",
      label: "Ręczna zmiana",
      temporary: false,
      freeFromGm: false,
    });
  }
  // Armor: the sheet's typed-in bonus is equipment; the talent bonus field
  // minus the ledger's armor grants is a hand edit.
  const { armorBonus, armorBonusFromTalents } = character.combatStats;
  if (armorBonus) {
    modifiers.push({
      id: "v1:equipment:armor",
      target: { kind: "armor" },
      amount: armorBonus,
      source: "equipment",
      label: "Ekwipunek",
      temporary: false,
      freeFromGm: false,
    });
  }
  const armorEdit = armorBonusFromTalents - sumValues(grantLedger.armorBonuses);
  if (armorEdit) {
    modifiers.push({
      id: "v1:hand-edit:armor",
      target: { kind: "armor" },
      amount: armorEdit,
      source: "v1:hand-edit",
      label: "Ręczna zmiana",
      temporary: false,
      freeFromGm: false,
    });
  }
  return modifiers;
};

// The class's "+2 STA lub +2 CHA" is a handbook choice (option ids are the
// lowercase characteristic); v1 stores the pick as `chosenStat`.
const CLASS_CHARACTERISTIC_CHOICE = "characteristic";
const classCharacteristicPick = (
  classId: ClassId,
  stat: Characteristic,
): { key: string; optionId: string } | undefined => {
  const entryId = mapV1Id("classes", classId);
  if (!entryId) return undefined;
  const optionId = stat.toLowerCase();
  const options = handbookChoiceOptions(entryId, CLASS_CHARACTERISTIC_CHOICE);
  return options?.some((option) => option.id === optionId)
    ? { key: choiceKey(entryId, CLASS_CHARACTERISTIC_CHOICE), optionId }
    : undefined;
};

// v1 path options with "+N do wybranej Cechy" store the picks as
// characteristic parameters; the handbook options they map to hold
// `characteristicChoice` grants. Both list them in the same order.
const pathCharacteristicPicks = (
  record: Character["pathDecisionHistory"][number],
  note: (field: string, value: string) => void,
): Record<string, string> => {
  const picks: Record<string, string> = {};
  const definition = getPathDecisionForLevel(
    record.classId,
    record.pathId,
    record.level,
  );
  for (const selected of record.selectedOptions) {
    const option = definition?.options.find(
      (entry) => entry.optionId === selected.optionId,
    );
    const parameters = (option?.parameters ?? []).filter(
      (parameter) => parameter.kind === "characteristic",
    );
    if (parameters.length === 0) continue;
    const slots = (
      mapV1PathOption(record.pathId, selected.optionId) ?? []
    ).flatMap((entryId) =>
      handbookGrantsFor(entryId).flatMap((grant) =>
        grant.kind === "characteristicChoice"
          ? [choiceKey(entryId, grant.id)]
          : [],
      ),
    );
    parameters.forEach((parameter, index) => {
      const value = selected.selectedParameters?.[parameter.parameterId];
      const slot = slots[index];
      if (!value) return;
      if (slot && isCharacteristic(value)) picks[slot] = value;
      else
        note(
          "pathCharacteristic",
          `${record.pathId}:${selected.optionId}:${parameter.parameterId}`,
        );
    });
  }
  return picks;
};

/** v1 ids of abilities a v1 save owns without having bought them. */
export const v1OwnedAbilityIds = (character: Character): string[] =>
  character.abilities.abilities
    .filter((ability) => !ability.bought && ability.abilityId)
    .map((ability) => ability.abilityId as string);

/**
 * Reads the choices of a character (identity, creation picks, decisions,
 * characteristics, quests, bought abilities). Purchases of skill levels,
 * modifiers and custom grants are filled by the two exported readers.
 * Throws only when race or class is not a known id.
 */
const choiceInputs = (character: Character): V1InputsResult => {
  const unresolved: V1Unresolved[] = [];
  const note = (field: string, value: string) =>
    unresolved.push({ field, value });

  const { raceId, originId, classId, pathId } = character;
  if (!isRaceId(raceId) || !isClassId(classId)) {
    // The message reaches analytics (captureError): no raw save text in it.
    throw new Error(
      `v1 character has unknown ${isRaceId(raceId) ? "class" : "race"}`,
    );
  }
  if (originId && !isOriginId(originId)) note("originId", originId);
  if (pathId && !isClassPathId(pathId)) note("pathId", pathId);

  // v1 stores the starter ability by display name and the skill package as
  // its rendered label; both are resolved to ids here, once.
  const choices = character.classCreationChoices;
  if (choices.chosenStat && !isCharacteristic(choices.chosenStat)) {
    note("chosenStat", choices.chosenStat);
  }
  let chosenAbilityId: string | undefined;
  if (choices.chosenAbility) {
    // v1 starting data stores the pick by name (until PR C).
    chosenAbilityId = getClassStarterAbilities(classId).choiceGroup.find(
      (ability) => ability.name === choices.chosenAbility,
    )?.id;
    if (!chosenAbilityId) note("chosenAbility", choices.chosenAbility);
  }
  const grantChoices: Record<string, string> = {};
  if (choices.advancedSkillPackage) {
    const pick = advancedSkillPick(classId, choices.advancedSkillPackage);
    if (pick) grantChoices[pick.key] = pick.optionId;
    else note("advancedSkillPackage", choices.advancedSkillPackage);
  }
  if (choices.chosenStat && isCharacteristic(choices.chosenStat)) {
    const pick = classCharacteristicPick(classId, choices.chosenStat);
    if (pick) grantChoices[pick.key] = pick.optionId;
    else note("chosenStat", choices.chosenStat);
  }
  // The class starter ability ("X lub Y") is a handbook choice on the class.
  const classEntryId = mapV1Id("classes", classId);
  const chosenHandbookAbility = chosenAbilityId
    ? mapV1Id("abilities", chosenAbilityId)
    : undefined;
  if (classEntryId && chosenHandbookAbility) {
    const option = choiceOptionGivingAbility(
      classEntryId,
      STARTER_ABILITY_CHOICE,
      chosenHandbookAbility,
    );
    if (option)
      grantChoices[choiceKey(classEntryId, STARTER_ABILITY_CHOICE)] = option;
  }
  const loa = character.raceCreationChoices?.zandalariLoa;
  if (raceId === RACE_ID.trolle_zandalari && isZandalariLoaId(loa)) {
    grantChoices[ZANDALARI_LOA_CHOICE_KEY] = loa;
  }

  const pathDecisions: EnginePathDecisionInput[] = [];
  for (const record of character.pathDecisionHistory) {
    if (!isClassId(record.classId) || !isClassPathId(record.pathId)) {
      note(
        "pathDecision",
        `${record.classId}:${record.pathId}:${record.level}`,
      );
      continue;
    }
    Object.assign(grantChoices, pathCharacteristicPicks(record, note));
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
        return [stat, { base: value.base, development: value.development }];
      }),
    ) as Record<Characteristic, EngineCharacteristicInput>,
    creation: {
      chosenStat:
        choices.chosenStat && isCharacteristic(choices.chosenStat)
          ? choices.chosenStat
          : undefined,
      chosenAbilityId,
    },
    grantChoices,
    pathDecisions,
    talentDecisions,
    completedAlchemyQuestIds: [...character.alchemy.completedQuestIds],
    boughtAbilityIds: character.abilities.abilities
      .filter((ability) => ability.bought && ability.abilityId)
      .map((ability) => ability.abilityId as string),
    boughtSkillLevels: {},
    modifiers: [],
  };
  return { inputs, unresolved };
};

/**
 * Inputs of a v1 record (migrator, shadow tests): bought levels and hand
 * edits split from the stored totals by the ledger. Custom grants are left
 * out: the migrator decides them (domain/save/migrateV1.ts).
 */
export const inputsFromV1Character = (character: Character): V1InputsResult => {
  const result = choiceInputs(character);
  // A v1 record names abilities by v1 id; one without a handbook entry is
  // left out (the migrator keeps it as a custom ability).
  result.inputs.boughtAbilityIds = [
    ...new Set(
      result.inputs.boughtAbilityIds.flatMap(
        (v1Id) => mapV1Id("abilities", v1Id) ?? [],
      ),
    ),
  ];
  result.inputs.boughtSkillLevels = v1BoughtSkillLevels(character);
  result.inputs.modifiers = v1Modifiers(character);
  return result;
};

/** Source id the v2 save marks a kept v1 ability with (see derive's LEGACY_ABILITY_SOURCE). */
const CUSTOM_ABILITY_SOURCE = "v1:legacy-ability";

/**
 * Inputs of a live (v2-hydrated) character: explicit modifiers, stored bought
 * levels and custom grants only. Never reads the ledger or a stored total.
 */
export const inputsFromCharacter = (character: Character): V1InputsResult => {
  const result = choiceInputs(character);
  const bought: Record<SkillKey, number[]> = {};
  for (const [key, progress] of Object.entries(character.skills)) {
    if (progress?.boughtLevels?.length)
      bought[key] = [...progress.boughtLevels];
  }
  result.inputs.boughtSkillLevels = bought;
  result.inputs.modifiers = (character.modifiers ?? []).map((modifier) => ({
    ...modifier,
  }));
  result.inputs.customSkillRanks = { ...(character.customSkillRanks ?? {}) };
  result.inputs.customAbilityIds = character.abilities.abilities
    .filter(
      (ability) =>
        ability.abilityId &&
        !ability.bought &&
        ability.grantedBySourceIds?.includes(CUSTOM_ABILITY_SOURCE),
    )
    .map((ability) => ability.abilityId as string);
  return result;
};
