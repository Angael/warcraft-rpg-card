/**
 * Why: the engine's input contract (#35 target model: save = player choices).
 * Inputs hold ids only, typed where an enum exists, so derive() never looks
 * anything up by a display name or label.
 * `inputsFromV1Character` is the only place that reads a v1 character: it takes
 * the choices, translates v1's label-keyed creation picks to ids, and ignores
 * everything v1 stores as a result (maxima, granted flags). The ledger is
 * read to split v1 skill ranks, characteristic/chance/resource bonuses into
 * bought levels and hand-edit modifiers. Two v1 stop-gaps pass ledger values
 * through: characteristic grants (until the characteristics area) and the
 * highest skill rank the ledger grants (a floor for old saves whose stored
 * grants the handbook no longer gives, until the migrator).
 * Use in: derive() callers, the shadow comparison, the future save migrator.
 * Keep out: calculation. Anything computed from these inputs belongs in derive.ts.
 */
import { getMinGrantedSkillRank } from "@/domain/character/persistence";
import {
  ZANDALARI_LOA_CHOICE_KEY,
  isZandalariLoaId,
} from "@/domain/character/zandalariLoaIds";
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
  skillKeyOf,
} from "./handbookGrants";

/** Choice id of a class's "X lub Y" starter ability in grants.json. */
export const STARTER_ABILITY_CHOICE = "starter_ability";
import { mapV1Id } from "./idMap/idMap";

export interface EngineCharacteristicInput {
  base: number;
  /** XP development bought by the player. */
  development: number;
}

/** What a modifier changes. Only additive amounts; nothing is overridden. */
export type ModifierTarget =
  | { kind: "skill"; skillKey: SkillKey; aspect: "rank" | "chance" }
  | { kind: "characteristic"; stat: Characteristic }
  | {
      kind: "resourceMax";
      resource:
        | "health"
        | "energy"
        | "stamina"
        | "preparationPoints"
        | "destinyPoints";
    }
  | { kind: "armor" }
  | { kind: "damage" }
  | { kind: "um" };

/**
 * A manual edit (#35 decision 1): an additive amount on one target, with
 * where it came from. Temporary ones are cleared by the player (buffs).
 */
export interface EngineModifier {
  id: string;
  target: ModifierTarget;
  amount: number;
  /** Where it comes from ("equipment", "gm", "v1:hand-edit"…). */
  source: string;
  /** What the sheet shows next to the amount. */
  label: string;
  temporary: boolean;
  /** Given by the GM for free (no PU, no item). */
  freeFromGm: boolean;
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
  };
  /**
   * Picks inside handbook grant choices: option id by `choiceKey(entryId,
   * choiceId)`, e.g. `{ "class:lowca/advanced_skill": "mistrzostwo_broni_bialej" }`.
   */
  grantChoices: Record<string, string>;
  pathDecisions: EnginePathDecisionInput[];
  talentDecisions: EngineTalentDecisionInput[];
  completedAlchemyQuestIds: string[];
  /** Abilities the player bought with PU (v1 ids). */
  boughtAbilityIds: string[];
  /**
   * Skill rank levels bought with PU (#35 decision 2), e.g. `{ atletyka: [2, 3] }`.
   * A level a grant also covers is refunded, not lost.
   */
  boughtSkillLevels: Record<SkillKey, number[]>;
  modifiers: EngineModifier[];
  /**
   * v1 STOP-GAP (#35): the v1 ledger's characteristic grants, keyed by
   * source. When set, derive() uses these instead of the rule-data ones, so
   * the sheet keeps main's baseline. Removed by the characteristics area;
   * shadow mode derives without it to keep reporting rule-data vs ledger
   * differences.
   */
  v1LedgerGrants?: Pick<GrantLedger, "statBonuses">;
  /**
   * v1 STOP-GAP (#35): per skill, the highest rank the v1 ledger grants.
   * Saves keep the race/origin grants written at creation, so an old save can
   * hold a grant the handbook no longer gives (before #42 a Syrena got Parada
   * 1). Where this is above what the handbook grants give for free, derive()
   * keeps it as a grant from `v1:legacy-grant`, so the rank doesn't silently
   * drop; shadow mode reports each one. The save
   * migrator turns them into report entries and removes this field.
   */
  v1LegacySkillRanks?: Record<SkillKey, number>;
  /**
   * v1 STOP-GAP (#35): abilities the v1 save owns without having bought them (v1 ids). derive()
   * keeps one that no handbook grant gives as a `v1:legacy-ability` source instead of dropping
   * it, and shadow mode reports it. The save migrator turns them into report entries.
   */
  v1OwnedAbilityIds?: string[];
}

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
const v1BoughtSkillLevels = (character: Character) => {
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

const v1LegacySkillRanks = (character: Character) => {
  const ranks: Record<SkillKey, number> = {};
  for (const key of Object.keys(character.grantLedger.skillRankGrantsByKey)) {
    const rank = getMinGrantedSkillRank(character.grantLedger, key);
    if (rank > 0) ranks[key] = rank;
  }
  return ranks;
};

// v1 characteristic equipment/temporary fields and the hand-edited part of the
// resource maxima (stored bonus minus what grants give) become modifiers.
const v1Modifiers = (character: Character): EngineModifier[] => {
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
  const handEdits = [
    ["health", resources.maxHealthBonus],
    ["energy", resources.maxEnergyBonus],
    ["stamina", resources.maxStaminaBonus],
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
  return modifiers;
};

/** Reads the choices of a v1 character. Throws only when race or class is not a known id. */
export const inputsFromV1Character = (character: Character): V1InputsResult => {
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
  const grantChoices: Record<string, string> = {};
  if (choices.advancedSkillPackage) {
    const pick = advancedSkillPick(classId, choices.advancedSkillPackage);
    if (pick) grantChoices[pick.key] = pick.optionId;
    else note("advancedSkillPackage", choices.advancedSkillPackage);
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
    boughtSkillLevels: v1BoughtSkillLevels(character),
    modifiers: v1Modifiers(character),
    // v1 stop-gaps: the ledger's characteristic grants and skill rank floors.
    v1LedgerGrants: structuredClone({
      statBonuses: character.grantLedger.statBonuses,
    }),
    v1LegacySkillRanks: v1LegacySkillRanks(character),
    v1OwnedAbilityIds: character.abilities.abilities
      .filter((ability) => !ability.bought && ability.abilityId)
      .map((ability) => ability.abilityId as string),
  };
  return { inputs, unresolved };
};
