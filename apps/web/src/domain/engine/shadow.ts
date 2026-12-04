/**
 * Why: shadow mode for #35. Runs derive() next to the old code and lists every
 * value where they disagree, so the new engine can be proven on real sessions
 * before it drives the UI.
 * Use in: ./shadowReporter.ts (analytics) and tests. Old values are read from
 * a character that went through the v1 load path (normalise + reconcile).
 * Mismatches go to analytics, so ids read from a save are sent only when they
 * are id-shaped (`safeChoiceId`); anything else may be free text (v1 stores
 * some picks as labels) and is cut to "<unrecognised>". The raw values stay in
 * `ShadowResult.unreadable`, which is never sent.
 * Keep out: sending events, UI, and any write back to the character.
 */
import { getMinGrantedSkillRank } from "@/domain/character/persistence";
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
import { CHARACTERISTICS, isAbilitySchoolId } from "@/types/enums";
import type { SourceValueMap } from "@/types/grants/unified";
import { type AlchemyCircleKey, type DerivedCharacter, derive } from "./derive";
import { mapV1Id } from "./idMap/idMap";
import { type V1Unresolved, inputsFromV1Character } from "./inputs";

export type ShadowArea =
  | "characteristic_bonus"
  | "characteristic_total"
  | "skill_granted_rank"
  | "skill_rank"
  | "skill_chance_bonus"
  | "skill_chance"
  | "resource_max"
  | "resource_bonus"
  | "armor_bonus"
  | "points"
  | "ability_grant"
  | "school_unlock"
  | "school_circle"
  | "alchemy_free_slots"
  | "movement"
  | "unresolved_choice"
  | "pending_choice"
  | "id_map";

export interface ShadowMismatch {
  area: ShadowArea;
  /** Stat, skill key, resource, or handbook id (v1 id when unmapped). */
  id: string;
  old: string;
  new: string;
}

const ID_CHAR = /[A-Za-z0-9_:/.-]/;
const MAX_ID_LENGTH = 120;
const UNRECOGNISED = "<unrecognised>";

/**
 * An id from a save, safe to send: kept while it is id-shaped (ASCII slug
 * characters), otherwise cut after the last ":" before the first other
 * character, so "chosenAbility:Fireball of Doom" → "chosenAbility:<unrecognised>".
 */
export const safeChoiceId = (value: string): string => {
  const bad = [...value].findIndex((ch) => !ID_CHAR.test(ch));
  if (bad === -1 && value.length <= MAX_ID_LENGTH) return value;
  const end = bad === -1 ? MAX_ID_LENGTH : bad;
  const keep = value.slice(0, end).lastIndexOf(":");
  return `${keep === -1 ? "" : value.slice(0, keep + 1)}${UNRECOGNISED}`;
};

/**
 * v1 fields that hold a display label, not an id ("Kula Ognia", a package's
 * rendered text). A one-word label looks like an id, so its value never goes
 * out, whatever its shape.
 */
const V1_LABEL_FIELDS: ReadonlySet<string> = new Set([
  "chosenAbility",
  "advancedSkillPackage",
]);

const unreadableId = ({ field, value }: V1Unresolved) =>
  V1_LABEL_FIELDS.has(field)
    ? `${field}:${UNRECOGNISED}`
    : safeChoiceId(`${field}:${value}`);

const sum = (map: SourceValueMap | undefined) =>
  Object.values(map ?? {}).reduce((total, value) => total + value, 0);
// Source ids read from a save (grantedBySourceIds) go out too.
const sortedList = (values: Iterable<string>) =>
  [...values].map(safeChoiceId).sort().join(",");

export interface ShadowResult {
  derived: DerivedCharacter;
  mismatches: ShadowMismatch[];
  /** Raw v1 values the reader could not recognise; local only, never sent. */
  unreadable: V1Unresolved[];
}

export const compareWithLegacy = (legacy: Character): ShadowResult => {
  const { inputs, unresolved: unreadable } = inputsFromV1Character(legacy);
  // Without the v1 ledger grants, so rule-data vs ledger gaps still show.
  const derived = derive({ ...inputs, v1LedgerGrants: undefined });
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
    legacy.combatStats.armorBonusFromTalents,
    derived.armorBonus.total,
  );
  check(
    "points",
    "triumfBaseline",
    legacy.talentPointBonuses.triumfBaseline,
    derived.points.triumfBaseline.total,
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

  const schools = new Set([
    ...legacy.abilities.unlockedClassAbilitySchools,
    ...Object.keys(derived.unlockedSchools),
  ]);
  for (const schoolId of schools) {
    check(
      "school_unlock",
      mapV1Id("schools", schoolId) ?? schoolId,
      legacy.abilities.unlockedClassAbilitySchools.includes(
        schoolId as (typeof legacy.abilities.unlockedClassAbilitySchools)[number],
      )
        ? "unlocked"
        : "",
      isAbilitySchoolId(schoolId) && derived.unlockedSchools[schoolId]?.length
        ? "unlocked"
        : "",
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
    ...unreadable.map(unreadableId),
    ...derived.unresolvedChoices.map(safeChoiceId),
  ]);
  for (const id of unresolvedIds) {
    check("unresolved_choice", id, "", "missing rule data");
  }

  // A choice with no pick gives nothing on either side, so every value above
  // can agree while a grant is missing. Report each, with why v1 has no pick:
  // v1 records only the class advanced skill package. A package v1 has but the
  // reader could not recognise is already reported above, so not again here.
  const classEntryId = mapV1Id("classes", legacy.classId);
  const packageUnreadable = unreadable.some(
    (entry) => entry.field === "advancedSkillPackage",
  );
  for (const choice of derived.pendingChoices) {
    const recordedByV1 =
      classEntryId !== undefined && choice === `${classEntryId}/advanced_skill`;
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
