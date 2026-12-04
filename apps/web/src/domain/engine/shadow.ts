import { CLASS_ABILITY_BOOK } from "@/data/abilities/classes/classAbilityBook";
/**
 * Why: shadow mode for #35. Runs derive() next to the old code and lists every
 * value where they disagree, so the new engine can be proven on real sessions
 * before it drives the UI.
 * Use in: ./shadowReporter.ts (analytics) and tests. Old values are read from
 * a character that went through the v1 load path (normalise + reconcile).
 * Mismatches hold raw save values (v1 stores some picks as labels, and a
 * broken save may hold any text): they are local. Only ./shadowReporter.ts
 * sends them, through the vocabulary gate in ./analyticsSafe.ts. A literal
 * added to a check below goes in SHADOW_LITERALS, or it is dropped.
 * Keep out: sending events, UI, and any write back to the character.
 */
import { getMinGrantedSkillRank } from "@/domain/character/persistence";
import { ZANDALARI_LOA_CHOICE_KEY } from "@/domain/character/zandalariLoaIds";
import {
  calculateSkillChance,
  getCharacteristicTotal,
} from "@/lib/calculations";
import {
  SKILL_REFERENCES,
  getSkillBonusForRank,
  getSkillRankByKey,
} from "@/lib/skillReferenceData";
import type { Character } from "@/types/character";
import { CHARACTERISTICS, isAbilitySchoolId, isClassId } from "@/types/enums";
import type { SourceValueMap } from "@/types/grants/unified";
import {
  type AlchemyCircleKey,
  type DerivedCharacter,
  LEGACY_ABILITY_SOURCE,
  LEGACY_SKILL_GRANT_SOURCE,
  derive,
} from "./derive";
import { mapV1Id } from "./idMap/idMap";
import { type V1Unresolved, inputsFromV1Character } from "./inputs";

const SHADOW_AREAS = [
  "characteristic_bonus",
  "characteristic_total",
  "skill_granted_rank",
  "skill_legacy_grant",
  "stat_legacy_grant",
  "skill_rank",
  "skill_chance_bonus",
  "skill_chance",
  "resource_max",
  "resource_bonus",
  "armor_bonus",
  "points",
  "ability_grant",
  "school_unlock",
  "school_circle",
  "alchemy_free_slots",
  "movement",
  "unresolved_choice",
  "pending_choice",
  "id_map",
] as const;

export type ShadowArea = (typeof SHADOW_AREAS)[number];

/**
 * Words this comparison writes itself (areas, fixed ids and values, prefixes
 * of unresolved choices). Ids from catalogs and rule data need no entry here.
 */
export const SHADOW_LITERALS: readonly string[] = [
  ...SHADOW_AREAS,
  // Fixed ids of the checks below.
  "health",
  "energy",
  "stamina",
  "preparationPoints",
  "talents",
  "triumfBaseline",
  "classResource",
  "destinyPoints",
  "characteristic",
  "resourceMax",
  "armor",
  "battleSkillPu",
  "advancedSkillPu",
  "abilityPu",
  "freeBasicPu",
  "generalPu",
  "alchemyRecipePu",
  "movement",
  "charge",
  "run",
  // Fixed values.
  LEGACY_ABILITY_SOURCE,
  "unlocked",
  "v1",
  "unmapped",
  "missing rule data",
  "pending",
  "empty in v1 save",
  "not recorded by v1",
  // Unresolved choice prefixes: v1 reader fields (./inputs.ts) and derive().
  "originId",
  "pathId",
  "chosenStat",
  "pathCharacteristic",
  "chosenAbility",
  "advancedSkillPackage",
  "pathDecision",
  "talentDecision",
  "handbook",
  "skill",
  "alchemyQuest",
  "race",
  "origin",
  "class",
  "talent",
];

export interface ShadowMismatch {
  area: ShadowArea;
  /** Stat, skill key, resource, or handbook id (v1 id when unmapped). */
  id: string;
  old: string;
  new: string;
}

const sum = (map: SourceValueMap | undefined) =>
  Object.values(map ?? {}).reduce((total, value) => total + value, 0);
const sortedList = (values: Iterable<string>) => [...values].sort().join(",");

export interface ShadowResult {
  derived: DerivedCharacter;
  mismatches: ShadowMismatch[];
  /** v1 values the reader could not recognise (also in `mismatches`, as "<field>:<value>"). */
  unreadable: V1Unresolved[];
}

export const compareWithLegacy = (legacy: Character): ShadowResult => {
  const { inputs, unresolved: unreadable } = inputsFromV1Character(legacy);
  // Derived as on the sheet: handbook grants plus legacy floors (ledger
  // grants above the handbook). Each legacy floor is reported on its own.
  const derived = derive(inputs);
  const ledger = legacy.grantLedger;
  const mismatches: ShadowMismatch[] = [];
  const check = (
    area: ShadowArea,
    id: string,
    oldValue: number | string,
    newValue: number | string,
  ) => {
    if (oldValue === newValue) return;
    mismatches.push({ area, id, old: String(oldValue), new: String(newValue) });
  };

  for (const stat of CHARACTERISTICS) {
    const next = derived.characteristics[stat];
    check(
      "characteristic_bonus",
      stat,
      legacy.characteristics[stat].bonus,
      next.grants.total,
    );
    check(
      "characteristic_total",
      stat,
      getCharacteristicTotal(legacy.characteristics, stat),
      next.total,
    );
  }

  // Mirrors the skill rank/chance logic of the sheet, battle view and store.
  for (const reference of SKILL_REFERENCES) {
    const next = derived.skills[reference.key];
    const grantedRank = getMinGrantedSkillRank(ledger, reference.key);
    const rank = Math.max(
      getSkillRankByKey(legacy.skills, reference.key),
      grantedRank,
    );
    const chanceBonus = legacy.skillChanceBonusesByKey[reference.key] ?? 0;
    // v1 counts every unpaid level as granted; the engine splits them into
    // grants and free levels (rank increases).
    check(
      "skill_granted_rank",
      reference.key,
      grantedRank,
      next.grantedRank + next.freeLevels.length,
    );
    // The sheet keeps a ledger grant the handbook doesn't give (legacy
    // floor): old is the ledger rank, new what the handbook gives for free.
    if (
      next.grantedBy.some((part) => part.sourceId === LEGACY_SKILL_GRANT_SOURCE)
    ) {
      const handbookRank = Math.max(
        0,
        ...next.grantedBy
          .filter((part) => part.sourceId !== LEGACY_SKILL_GRANT_SOURCE)
          .map((part) => part.amount),
      );
      const increases = next.grantedIncreases.reduce(
        (total, part) => total + part.amount,
        0,
      );
      check(
        "skill_legacy_grant",
        reference.key,
        grantedRank,
        handbookRank + increases,
      );
    }
    check("skill_rank", reference.key, rank, next.rank);
    check(
      "skill_chance_bonus",
      reference.key,
      chanceBonus,
      next.chanceBonus.total,
    );
    const bonus = getSkillBonusForRank(reference, rank) + chanceBonus;
    reference.characteristics.forEach((stat, index) => {
      check(
        "skill_chance",
        `${reference.key}:${stat}`,
        calculateSkillChance(
          getCharacteristicTotal(legacy.characteristics, stat),
          reference.category === "battle",
          bonus,
        ),
        next.chances[index],
      );
    });
  }

  // A ledger numeric grant the handbook doesn't give: old is what the ledger
  // adds above the handbook, new 0 (ids "<area>:<key>", numbers only).
  for (const [id, extra] of Object.entries(derived.legacyGrants)) {
    check("stat_legacy_grant", id, extra, 0);
  }

  const { resources } = legacy;
  check(
    "resource_max",
    "health",
    resources.health.max,
    derived.resources.health.max,
  );
  check(
    "resource_max",
    "energy",
    resources.energy.max,
    derived.resources.energy.max,
  );
  check(
    "resource_max",
    "stamina",
    resources.stamina.max,
    derived.resources.stamina.max,
  );
  check(
    "resource_max",
    "preparationPoints",
    resources.maxPreparationPoints,
    derived.resources.preparationPoints.max,
  );
  // The stored bonus also holds hand edits of the maximum (sidebar editor);
  // those show up here until they become modifiers.
  check(
    "resource_bonus",
    "health",
    resources.maxHealthBonus,
    derived.resources.health.bonus.total,
  );
  check(
    "resource_bonus",
    "energy",
    resources.maxEnergyBonus,
    derived.resources.energy.bonus.total,
  );
  check(
    "resource_bonus",
    "stamina",
    resources.maxStaminaBonus,
    derived.resources.stamina.bonus.total,
  );

  check(
    "armor_bonus",
    "talents",
    legacy.combatStats.armorBonusFromTalents + legacy.combatStats.armorBonus,
    derived.armorBonus.total,
  );
  check(
    "points",
    "triumfBaseline",
    legacy.talentPointBonuses.triumfBaseline,
    derived.resources.classResource.bonus.total,
  );
  check(
    "points",
    "freeBasicPu",
    legacy.talentPointBonuses.freeBasicPu,
    derived.points.freeBasicPu.total,
  );
  check(
    "points",
    "generalPu",
    sum(ledger.pointsBonuses.generalPu),
    derived.points.generalPu.total,
  );
  check(
    "points",
    "alchemyRecipePu",
    sum(ledger.pointsBonuses.alchemyRecipePu),
    derived.points.alchemyRecipePu.total,
  );

  // Abilities are compared by handbook id: the old side goes through the map.
  const legacyGranted = new Map<string, string[]>();
  for (const ability of legacy.abilities.abilities) {
    if (!ability.abilityId) continue;
    const handbookId = mapV1Id("abilities", ability.abilityId);
    if (!handbookId) {
      check("id_map", ability.abilityId, "v1", "unmapped");
    }
    const grantedBy = ability.grantedBySourceIds ?? [];
    if (grantedBy.length === 0) continue;
    // v1 has duplicate ids for some handbook entries; merge like derive() does.
    const key = handbookId ?? `v1:${ability.abilityId}`;
    const merged = legacyGranted.get(key) ?? [];
    for (const sourceId of grantedBy) {
      if (!merged.includes(sourceId)) merged.push(sourceId);
    }
    legacyGranted.set(key, merged);
  }
  const derivedGranted = Object.entries(derived.abilities).filter(
    ([, ability]) => ability.grantedBy.length > 0,
  );
  for (const [id, ability] of derivedGranted) {
    check(
      "ability_grant",
      id,
      sortedList(legacyGranted.get(id) ?? []),
      sortedList(ability.grantedBy),
    );
  }
  for (const [id, grantedBy] of legacyGranted) {
    if (derived.abilities[id]?.grantedBy.length) continue;
    check("ability_grant", id, sortedList(grantedBy), "");
  }

  // Book access: a class book counts as accessible unless lost, so a v1
  // unlock of a class's own book (it writes one with every circle III talent)
  // and a handbook loss both compare as "can use this book".
  const classBooks: readonly string[] = isClassId(legacy.classId)
    ? CLASS_ABILITY_BOOK[legacy.classId]
    : [];
  const schools = new Set([
    ...legacy.abilities.unlockedClassAbilitySchools,
    ...Object.keys(derived.unlockedSchools),
    ...Object.keys(derived.lostSchools),
  ]);
  for (const schoolId of schools) {
    const isClassBook = classBooks.includes(schoolId);
    const oldAccess =
      isClassBook ||
      legacy.abilities.unlockedClassAbilitySchools.includes(
        schoolId as (typeof legacy.abilities.unlockedClassAbilitySchools)[number],
      );
    const newAccess =
      isAbilitySchoolId(schoolId) &&
      (Boolean(derived.unlockedSchools[schoolId]?.length) ||
        (isClassBook && !derived.lostSchools[schoolId]));
    check(
      "school_unlock",
      mapV1Id("schools", schoolId) ?? schoolId,
      oldAccess ? "unlocked" : "",
      newAccess ? "unlocked" : "",
    );
  }
  const circleSchools = new Set([
    ...Object.keys(legacy.abilities.unlockedClassAbilityCircles),
    ...Object.keys(derived.schoolCircles),
  ]);
  for (const schoolId of circleSchools) {
    check(
      "school_circle",
      mapV1Id("schools", schoolId) ?? schoolId,
      legacy.abilities.unlockedClassAbilityCircles[
        schoolId as keyof typeof legacy.abilities.unlockedClassAbilityCircles
      ] ?? 0,
      (isAbilitySchoolId(schoolId) && derived.schoolCircles[schoolId]?.total) ||
        0,
    );
  }
  for (const circle of ["0", "1", "2", "3"] as AlchemyCircleKey[]) {
    check(
      "alchemy_free_slots",
      circle,
      sum(
        ledger.alchemyFreeRecipeSlotsByCircle[
          Number(circle) as keyof typeof ledger.alchemyFreeRecipeSlotsByCircle
        ],
      ),
      derived.alchemyFreeRecipeSlots[circle]?.total ?? 0,
    );
  }

  const { combatStats } = legacy;
  check(
    "movement",
    "movement",
    combatStats.movement,
    derived.movement.movement,
  );
  check("movement", "charge", combatStats.charge, derived.movement.charge);
  check("movement", "run", combatStats.run, derived.movement.run);

  const unresolvedIds = new Set([
    ...unreadable.map(({ field, value }) => `${field}:${value}`),
    ...derived.unresolvedChoices,
  ]);
  for (const id of unresolvedIds) {
    check("unresolved_choice", id, "", "missing rule data");
  }

  // A choice with no pick gives nothing on either side, so every value above
  // can agree while a grant is missing. Report each, with why v1 has no pick:
  // v1 records the class advanced skill package and the Zandalari Loa. A
  // package v1 has but the reader could not recognise is already reported
  // above, so not again here.
  const classEntryId = mapV1Id("classes", legacy.classId);
  const packageUnreadable = unreadable.some(
    (entry) => entry.field === "advancedSkillPackage",
  );
  for (const choice of derived.pendingChoices) {
    const recordedByV1 =
      (classEntryId !== undefined &&
        choice === `${classEntryId}/advanced_skill`) ||
      choice === ZANDALARI_LOA_CHOICE_KEY;
    if (recordedByV1 && packageUnreadable) continue;
    check(
      "pending_choice",
      choice,
      recordedByV1 ? "empty in v1 save" : "not recorded by v1",
      "pending",
    );
  }

  return { derived, mismatches, unreadable };
};
