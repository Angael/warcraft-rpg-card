import { FIELD_EXPERIENCE_ID } from "@/domain/alchemy/handbookAlchemy";
/**
 * Translates choices and ledger-backed values from a v1 record into engine inputs.
 * Use in v1 save migration to preserve purchases, hand edits and old grants.
 */
import { mapV1Id } from "@/domain/engine/idMap/idMap";
import {
  BASE_DESTINY_POINTS,
  type EngineInputs,
  type EngineModifier,
  characterChoiceInputs,
} from "@/domain/engine/inputs";
import { mapV1Decisions } from "@/domain/save/v1Decisions";
import type { Character } from "@/types/character";
import { CHARACTERISTICS, type Characteristic } from "@/types/enums";
import { herbalismWithMarks } from "../migrations/v8ToV10";
import { handbookAlchemyQuestIdFromV1 } from "./alchemyQuestIds";
import { migrateClassChoiceLabels } from "./classChoiceLabels";
import { getMinGrantedSkillRank } from "./grantLedgerRanks";
import { resolveV1SkillChoice } from "./skillChoiceOptions";
import { handbookSkillIdFromV1 } from "./skillKeys";
import type { GrantLedger, V1CharacterRecord } from "./types";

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
  /** The raw v1 value: may be any text a save holds (analytics only via ../analyticsSafe.ts). */
  value: string;
}

export interface V1InputsResult {
  inputs: EngineInputs;
  unresolved: V1Unresolved[];
}

const sumValues = (values: Record<string, number> | undefined) =>
  Object.values(values ?? {}).reduce((total, value) => total + value, 0);

// The sheet stores the levels it bought (`boughtLevels`, #35 decision 2).
// Older entries have only one rank per skill: levels above the highest ledger
// grant are the ones the player added; v1 cannot tell PU purchases from hand
// edits, so all count as bought (v1 charges PU for them too).
export const v1BoughtSkillLevels = (character: V1CharacterRecord) => {
  const bought: Record<string, number[]> = {};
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
export const v1LegacySkillRanks = (character: V1CharacterRecord) => {
  const ranks: Record<string, number> = {};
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

// v1 characteristic equipment/temporary fields and the hand-edited part of the
// resource maxima (stored bonus minus what grants give) become modifiers.
export const v1Modifiers = (character: V1CharacterRecord): EngineModifier[] => {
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

/** v1 ids of abilities a v1 save owns without having bought them. */
export const v1OwnedAbilityIds = (character: V1CharacterRecord): string[] =>
  character.abilities.abilities
    .filter((ability) => !ability.bought && ability.abilityId)
    .map((ability) => ability.abilityId as string);

/** Reads identity fields from a v1 record, preserving unknown IDs for migration. */
export const identityFromV1 = ({
  raceId,
  originId,
  classId,
  pathId,
}: Pick<Character, "raceId" | "originId" | "classId" | "pathId">) => ({
  raceId: mapV1Id("races", raceId) ?? raceId,
  originId: mapV1Id("origins", originId) ?? originId,
  classId: mapV1Id("classes", classId) ?? classId,
  pathId: mapV1Id("classPaths", pathId) ?? pathId,
});

/**
 * Inputs of a v1 record (migrator, shadow tests): bought levels and hand
 * edits split from the stored totals by the ledger. Custom grants are left
 * out: the migrator decides them (domain/save/migrateV1.ts).
 */
export const inputsFromV1Character = (
  character: V1CharacterRecord,
): V1InputsResult => {
  const identity = identityFromV1(character);
  const { grantChoices, unresolved } = migrateClassChoiceLabels(
    identity.classId,
    character.classCreationChoices,
    character.grantChoices,
  );
  const inputs = characterChoiceInputs({
    ...character,
    ...identity,
    grantChoices: Object.fromEntries(
      Object.entries(grantChoices).map(([choice, value]) => [
        choice,
        resolveV1SkillChoice(choice, value).value,
      ]),
    ),
  });
  const unknownIdentities = (
    ["raceId", "classId", "originId", "pathId"] as const
  ).flatMap((field) =>
    !inputs[field] && identity[field]
      ? [{ field, value: identity[field] }]
      : [],
  );
  unresolved.unshift(...unknownIdentities);
  // v1 decisions name v1 options: mapped to handbook ids with the id map.
  const mapped = mapV1Decisions(
    character.pathDecisionHistory,
    character.talentDecisionHistory,
  );
  // v1 paid its "Zielarz" quests on their own; now they belong to the ability, which v1 may list as a granted one.
  if (character.alchemy.completedQuestIds.length)
    inputs.customAbilityIds = [FIELD_EXPERIENCE_ID];
  inputs.herbalismSpent = herbalismWithMarks(
    character.alchemy.herbalismPrepSpentTotal,
    character.alchemy.completedQuestIds.map(
      (id) => handbookAlchemyQuestIdFromV1(id) ?? id,
    ),
  );
  inputs.pathOptionIds = mapped.pathOptionIds;
  inputs.talentIds = mapped.talentIds;
  Object.assign(inputs.grantChoices, mapped.grantChoices);
  for (const item of mapped.unmapped)
    unresolved.push({
      field: item.kind === "talent" ? "talentDecision" : "pathDecision",
      value: item.v1Id,
    });
  // A v1 record names abilities by v1 id; one without a handbook entry is
  // left out (the migrator keeps it as a custom ability).
  inputs.boughtAbilityIds = [
    ...new Set(
      inputs.boughtAbilityIds.flatMap(
        (v1Id) => mapV1Id("abilities", v1Id) ?? [],
      ),
    ),
  ];
  inputs.boughtSkillLevels = Object.fromEntries(
    Object.entries(v1BoughtSkillLevels(character)).map(([key, levels]) => [
      handbookSkillIdFromV1(key) ?? key,
      levels,
    ]),
  );
  inputs.modifiers = v1Modifiers(character).map((modifier) =>
    modifier.target.kind === "skill"
      ? {
          ...modifier,
          target: {
            ...modifier.target,
            skillKey:
              handbookSkillIdFromV1(modifier.target.skillKey) ??
              modifier.target.skillKey,
          },
        }
      : modifier,
  );
  return { inputs, unresolved };
};
