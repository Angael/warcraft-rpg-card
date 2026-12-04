/**
 * Why: the v1 → v2 save migrator (#35). A v1 save stores results (bonuses,
 * maxima, ranks, the grant ledger) next to the player's choices; v2 keeps the
 * choices only. Every v1 value is either recognised as derivable or kept as
 * an explicit modifier / custom entry, and each one goes into a typed report
 * stored with the save (`migration`) and shown to the player once. Nothing
 * is dropped silently; the original v1 JSON is kept once (`v1Backup`).
 * Rules, per category:
 * - characteristic equipment / temporary fields → `equipment` modifiers
 *   (v1 "temporary" values persisted across sessions like gear, e.g. Sali's
 *   hat; same total);
 * - stored totals above the ledger (characteristic, chance, resource maxima,
 *   destiny, armor) → `v1:hand-edit` modifiers;
 * - ledger grants above what the handbook gives → `v1:legacy-grant`
 *   modifiers (numeric) or custom skill grants (`customSkillRanks`);
 * - v1-owned abilities no handbook grant gives and nobody bought → custom
 *   abilities marked `v1:legacy-ability`;
 * - ability overrides equal to the catalog, or name/description on an
 *   ability the engine now modifies (Sali's "Forma Kobry", `orzezwienie`),
 *   → derived (dropped); other overrides stay as the player's overrides;
 * - skill ranks above the grants with no recorded purchase → bought levels,
 *   flagged (v1 can't tell PU purchases from typed-in ranks).
 * Use in: persistence when a v1 record is loaded or imported; deriveFromV1
 * for a character still in the v1 shape (golden and shadow tests).
 * Keep out: storage access, UI.
 */
import { LEGACY_ABILITY_SOURCE, derive } from "@/domain/engine/derive";
import {
  type EngineInputs,
  inputsFromV1Character,
  v1LegacyNumericGrants,
  v1LegacySkillRanks,
  v1OwnedAbilityIds,
} from "@/domain/engine/inputs";
import { getAbilityCatalogEntryById } from "@/lib/abilityCatalog";
import { CHARACTER_SCHEMA_VERSION, type Character } from "@/types/character";
import { CHARACTERISTICS } from "@/types/enums";
import type { EngineModifier } from "@/types/modifiers";
import type {
  MigrationReportItem,
  MigrationReportKind,
  SaveMigrationInfo,
} from "@/types/saveMigration";
import type { Ability } from "@/types/schemas";
import {
  EQUIPMENT_MODIFIER_SOURCE,
  type SaveV2,
  characterFromSave,
  toSaveV2,
} from "./saveV2";

export const LEGACY_GRANT_MODIFIER_SOURCE = "v1:legacy-grant";

export interface MigratedV1Inputs {
  inputs: EngineInputs;
  report: MigrationReportItem[];
  /** v1 ids of abilities kept as custom (`v1:legacy-ability`). */
  customAbilityIds: string[];
}

const legacyModifier = (
  id: string,
  target: EngineModifier["target"],
  amount: number,
): EngineModifier => ({
  id: `v1:legacy-grant:${id}`,
  target,
  amount,
  source: LEGACY_GRANT_MODIFIER_SOURCE,
  label: "Dawny grant (zapisany w v1)",
  temporary: false,
  freeFromGm: true,
});

// v1 "temporary" characteristic values stayed until the player cleared them
// (Sali's hat); they become permanent equipment modifiers with the same total.
const fromV1Modifier = (modifier: EngineModifier): EngineModifier =>
  modifier.source === "temporary"
    ? {
        ...modifier,
        id: modifier.id.replace(/^v1:temporary:/, "v1:equipment-temporary:"),
        source: EQUIPMENT_MODIFIER_SOURCE,
        label: "Ekwipunek (dawne pole Tymczasowe)",
        temporary: false,
      }
    : modifier;

const sum = (values: readonly number[]) =>
  values.reduce((total, value) => total + value, 0);

/**
 * The engine inputs a v1 character migrates to, with the report items that
 * explain them (everything except the ability overrides, see migrateV1).
 */
/**
 * The v1 destiny maximum is a stored total (3 + ledger grants + what the player typed), so the
 * hand edit is "stored minus ledger". A grant the ledger lacked but the handbook now gives
 * ("Szczęście Zabójcy" +1) would count twice: the hand edit shrinks by what grants give above the
 * ledger, and goes away when nothing is left (Zhaara: v1 max 4 stays 4).
 */
const withoutDestinyGrantedNow = (
  modifiers: EngineModifier[],
  grantedAboveLedger: number,
): EngineModifier[] => {
  if (grantedAboveLedger <= 0) return modifiers;
  return modifiers.flatMap((modifier) => {
    if (modifier.id !== "v1:hand-edit:destinyPoints") return [modifier];
    const amount = modifier.amount - grantedAboveLedger;
    return amount === 0 ? [] : [{ ...modifier, amount }];
  });
};

export const migratedV1Inputs = (v1: Character): MigratedV1Inputs => {
  const { inputs, unresolved } = inputsFromV1Character(v1);
  const report: MigrationReportItem[] = [];
  const add = (item: MigrationReportItem) => report.push(item);

  for (const { field, value } of unresolved) {
    add({
      kind: "unresolvedChoice",
      id: field,
      oldValue: value,
      newValue: null,
      action: "flagged",
    });
  }

  // What the handbook grants give without any v1 extra.
  const handbook = derive({ ...inputs, modifiers: [] });
  const legacy = v1LegacyNumericGrants(v1.grantLedger);

  const modifiers = withoutDestinyGrantedNow(
    inputs.modifiers.map(fromV1Modifier),
    handbook.resources.destinyPoints.bonus.total -
      (legacy.resourceMax.destinyPoints ?? 0),
  );
  for (const modifier of modifiers) {
    add({
      kind:
        modifier.source === EQUIPMENT_MODIFIER_SOURCE
          ? "equipment"
          : "handEdit",
      id: modifier.id,
      oldValue: modifier.amount,
      newValue: modifier.amount,
      action: "keptAsModifier",
    });
  }

  const keep = (
    id: string,
    target: EngineModifier["target"],
    ledgerTotal: number | undefined,
    handbookTotal: number,
  ) => {
    const extra = (ledgerTotal ?? 0) - handbookTotal;
    if (extra <= 0) return;
    modifiers.push(legacyModifier(id, target, extra));
    add({
      kind: "legacyGrant",
      id,
      oldValue: ledgerTotal ?? 0,
      newValue: handbookTotal,
      action: "keptAsModifier",
    });
  };
  for (const stat of CHARACTERISTICS) {
    keep(
      `characteristic:${stat}`,
      { kind: "characteristic", stat },
      legacy.characteristics[stat],
      handbook.characteristics[stat].grants.total,
    );
  }
  for (const [resource, total] of Object.entries(legacy.resourceMax)) {
    const key = resource as keyof typeof legacy.resourceMax;
    const handbookTotal =
      key === "classResource"
        ? handbook.resources.classResource.bonus.total
        : handbook.resources[key].bonus.total;
    keep(
      `resourceMax:${key}`,
      { kind: "resourceMax", resource: key },
      total,
      handbookTotal,
    );
  }
  for (const [pool, total] of Object.entries(legacy.points)) {
    const key = pool as keyof typeof legacy.points;
    keep(
      `points:${key}`,
      { kind: "points", pool: key },
      total,
      handbook.points[key].total,
    );
  }
  keep("armor", { kind: "armor" }, legacy.armor, handbook.armorBonus.total);
  for (const [skillKey, sources] of Object.entries(
    v1.grantLedger.skillChanceBonusesByKey,
  )) {
    keep(
      `chance:${skillKey}`,
      { kind: "skill", skillKey, aspect: "chance" },
      sum(Object.values(sources ?? {})),
      handbook.skills[skillKey]?.chanceBonus.total ?? 0,
    );
  }

  const customSkillRanks: Record<string, number> = {};
  for (const [key, rank] of Object.entries(v1LegacySkillRanks(v1))) {
    const skill = handbook.skills[key];
    const free =
      (skill?.grantedRank ?? 0) +
      sum((skill?.grantedIncreases ?? []).map((part) => part.amount));
    if (rank <= free) continue;
    customSkillRanks[key] = rank;
    add({
      kind: "legacyGrant",
      id: `skill:${key}`,
      oldValue: rank,
      newValue: free,
      action: "keptAsCustomGrant",
    });
  }

  for (const [key, levels] of Object.entries(inputs.boughtSkillLevels)) {
    if (v1.skills[key]?.boughtLevels) continue;
    add({
      kind: "skillRanksAssumedBought",
      id: key,
      oldValue: v1.skills[key]?.rank ?? 0,
      newValue: levels.length,
      action: "assumedBought",
    });
  }

  // Owned v1 abilities that nothing gives any more stay as custom abilities.
  const owned = v1OwnedAbilityIds(v1);
  const withOwned = derive({
    ...inputs,
    modifiers,
    customSkillRanks,
    customAbilityIds: owned,
  });
  const customAbilityIds = owned.filter((v1Id) =>
    Object.values(withOwned.abilities).some(
      (ability) => ability.legacy && ability.v1Ids.includes(v1Id),
    ),
  );
  for (const v1Id of customAbilityIds) {
    add({
      kind: "legacyAbility",
      id: v1Id,
      oldValue: "owned",
      newValue: null,
      action: "keptAsCustomAbility",
    });
  }

  return {
    inputs: { ...inputs, modifiers, customSkillRanks, customAbilityIds },
    report,
    customAbilityIds,
  };
};

const OVERRIDE_FIELDS = [
  "name",
  "description",
  "isPassive",
  "puCost",
] as const satisfies readonly (keyof Ability)[];

// Overrides equal to the catalog are derivable; name and description of an
// ability the engine modifies are derived from the rule data (#35 decision 6).
const migrateAbilityOverrides = (
  ability: Ability,
  engineModified: boolean,
  report: MigrationReportItem[],
): Ability => {
  const catalog = getAbilityCatalogEntryById(ability.abilityId);
  if (!catalog || !ability.abilityId) return ability;
  const next: Ability = { ...ability };
  for (const field of OVERRIDE_FIELDS) {
    const value = ability[field];
    if (value === undefined) continue;
    const marker =
      typeof value === "number"
        ? value
        : field === "isPassive"
          ? String(value)
          : "edited";
    const derivable =
      value === catalog[field] ||
      (engineModified && (field === "name" || field === "description"));
    if (derivable) delete next[field];
    report.push({
      kind: derivable ? "abilityDerived" : "abilityOverride",
      id: `${ability.abilityId}:${field}`,
      oldValue: marker,
      newValue: derivable
        ? typeof catalog[field] === "number"
          ? (catalog[field] as number)
          : "derived"
        : marker,
      action: derivable ? "derived" : "keptAsOverride",
    });
  }
  return next;
};

export interface V1MigrationResult {
  save: SaveV2;
  character: Character;
  report: MigrationReportItem[];
}

/**
 * Migrates a v1 character (already through the v1 load path) to a v2 save.
 * `raw` is the original v1 JSON, kept once as `migration.v1Backup`.
 */
export const migrateV1 = (
  v1: Character,
  raw: unknown,
  now: string = new Date().toISOString(),
  extra: MigrationReportItem[] = [],
  replacedV2?: unknown,
): V1MigrationResult => {
  const { inputs, report, customAbilityIds } = migratedV1Inputs(v1);
  const derived = derive(inputs);
  const modifiedV1Ids = new Set(
    Object.values(derived.abilities)
      .filter((ability) => ability.modifications.length > 0)
      .flatMap((ability) => ability.v1Ids),
  );
  const custom = new Set(customAbilityIds);
  const abilities = v1.abilities.abilities.map((ability) => {
    const migrated = migrateAbilityOverrides(
      ability,
      Boolean(ability.abilityId && modifiedV1Ids.has(ability.abilityId)),
      report,
    );
    if (ability.abilityId && custom.has(ability.abilityId) && !ability.bought)
      return { ...migrated, grantedBySourceIds: [LEGACY_ABILITY_SOURCE] };
    return { ...migrated, grantedBySourceIds: [] };
  });
  report.push(...extra);

  const skills: Character["skills"] = {};
  for (const [key, levels] of Object.entries(inputs.boughtSkillLevels)) {
    skills[key] = { rank: 0, boughtLevels: [...levels] };
  }
  const migration: SaveMigrationInfo = {
    from: 1,
    at: now,
    report,
    v1Backup: structuredClone(raw),
  };
  if (replacedV2 !== undefined) migration.replacedV2 = replacedV2;
  const v2Character: Character = {
    ...v1,
    schemaVersion: CHARACTER_SCHEMA_VERSION,
    skills,
    abilities: { ...v1.abilities, abilities },
    modifiers: inputs.modifiers,
    customSkillRanks: inputs.customSkillRanks ?? {},
    migration,
  };
  // Canonical form: hydrate once, so the stored save equals save(hydrate(save)).
  const character = characterFromSave(toSaveV2(v2Character));
  return { save: toSaveV2(character), character, report };
};

/** Report item counts per kind (analytics and the notice). */
export const countReportKinds = (
  report: readonly MigrationReportItem[],
): Partial<Record<MigrationReportKind, number>> => {
  const counts: Partial<Record<MigrationReportKind, number>> = {};
  for (const item of report) counts[item.kind] = (counts[item.kind] ?? 0) + 1;
  return counts;
};
