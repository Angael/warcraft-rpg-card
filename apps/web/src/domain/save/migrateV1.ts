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
 * - ability overrides equal to the catalog, or a name equal to the engine's
 *   rename, → derived (dropped); v2 has no overrides on catalog abilities, so
 *   every other override moves into the ability's note, prose verbatim
 *   (Sali's "Forma Kobry" and `orzezwienie` texts), after any v1 note;
 * - the v1 class resource maximum of a class whose maximum the engine derives
 *   (Wojownik Triumf) → reported as replaced, never a hand-edit modifier;
 * - skill ranks above the grants with no recorded purchase → bought levels,
 *   flagged (v1 can't tell PU purchases from typed-in ranks).
 * Report rows carry named facts (`detail`: rank, levels bought, effective
 * maximum) so the notice can say what happened without an "old → new" read.
 * Use in persistence when a v1 record is loaded or imported.
 * Keep out: storage access, UI.
 */
import { LEGACY_ABILITY_SOURCE, derive } from "@/domain/engine/derive";
import { mapV1Id } from "@/domain/engine/idMap/idMap";
import type { EngineInputs } from "@/domain/engine/inputs";
import { progressionState } from "@/domain/engine/progression";
import { CHARACTER_SCHEMA_VERSION, type Character } from "@/types/character";
import { CHARACTERISTICS, type ClassId } from "@/types/enums";
import type { EngineModifier } from "@/types/modifiers";
import type {
  MigrationReportItem,
  SaveMigrationInfo,
} from "@/types/saveMigration";
import type { Ability } from "@/types/schemas";
import { KNOWN_V1_ABILITY_EDITS } from "./knownV1AbilityEdits";
import { migrateV2ToV3 } from "./migrations/v2ToV3";
import { migrateV3ToV4 } from "./migrations/v3ToV4";
import { migrateV4ToV5 } from "./migrations/v4ToV5";
import { migrateV5ToV6 } from "./migrations/v5ToV6";
import { migrateV6ToV7 } from "./migrations/v6ToV7";
import { migrateV7ToV8 } from "./migrations/v7ToV8";
import { migrateV8ToV10 } from "./migrations/v8ToV10";
import { migrateV10ToV11 } from "./migrations/v10ToV11";
import { migrateV11ToV12 } from "./migrations/v11ToV12";
import { migrateV12ToV13 } from "./migrations/v12ToV13";
import { migrateV13ToV14 } from "./migrations/v13ToV14";
import { migrateV14ToV15 } from "./migrations/v14ToV15";
import { migrateV15ToV16 } from "./migrations/v15ToV16";
import { migrateV16ToV17 } from "./migrations/v16ToV17";
import { migrateV17ToV18 } from "./migrations/v17ToV18";
import { migrateV18ToV19 } from "./migrations/v18ToV19";
import { migrateV19ToV20 } from "./migrations/v19ToV20";
import { migrateV20ToV21 } from "./migrations/v20ToV21";
import {
  EQUIPMENT_MODIFIER_SOURCE,
  SAVE_V2_VERSION,
  type SaveV2,
  type SaveV21,
  characterFromSave,
  toSave,
} from "./saveV2";
import { V1_ALCHEMY_EXPERT_QUEST_ID } from "./v1/alchemyQuestIds";
import {
  inputsFromV1Character,
  v1BoughtSkillLevels,
  v1LegacyNumericGrants,
  v1LegacySkillRanks,
  v1OwnedAbilityIds,
} from "./v1/engineInputs";
import { getV1CatalogAbility } from "./v1/frozenRules";
import { handbookSkillIdFromV1, v1SkillKeyFromHandbook } from "./v1/skillKeys";
import type { V1CharacterRecord } from "./v1/types";

export const LEGACY_GRANT_MODIFIER_SOURCE = "v1:legacy-grant";

interface MigratedV1Inputs {
  inputs: EngineInputs;
  report: MigrationReportItem[];
  /**
   * v1 ids of abilities kept as custom (`v1:legacy-ability`; one with no
   * handbook entry becomes a custom ability in the v2→v3 step).
   */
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
  label: "Dawna premia (zapisana w starej wersji arkusza)",
  temporary: false,
  freeFromGm: true,
});

// v1 "temporary" characteristic values stayed until the player cleared them
// (Sali's hat); they become permanent equipment modifiers with the same total.
const migrateTemporaryModifier = (modifier: EngineModifier): EngineModifier =>
  modifier.source === "temporary"
    ? {
        ...modifier,
        id: modifier.id.replace(/^v1:temporary:/, "v1:equipment-temporary:"),
        source: EQUIPMENT_MODIFIER_SOURCE,
        label: "Ekwipunek (dawne pole Tymczasowe)",
        temporary: false,
      }
    : modifier;

/**
 * Classes whose class resource maximum the engine derives from the rules.
 * HOOK(#35 class resource max): the engine change that derives Wojownik
 * Triumf lands separately; extend this list with every class it derives so
 * the v1 stored maximum is reported as replaced instead of being kept.
 */
export const CLASSES_WITH_DERIVED_RESOURCE_MAX: readonly ClassId[] = [
  "class:wojownik",
];

const sum = (values: readonly number[]) =>
  values.reduce((total, value) => total + value, 0);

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

/**
 * The engine inputs a v1 character migrates to, with the report items that
 * explain them (everything except the ability overrides, see migrateV1).
 */
export const migratedV1Inputs = (v1: V1CharacterRecord): MigratedV1Inputs => {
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
  // Expert's old STA grant becomes a maximum Kondycja grant. The v1 ledger
  // still subtracts it from the stored bonus when identifying hand edits.
  const legacyExpertBonus =
    v1.grantLedger.statBonuses.STA?.[V1_ALCHEMY_EXPERT_QUEST_ID] ?? 0;
  if (legacyExpertBonus) {
    legacy.characteristics.STA =
      (legacy.characteristics.STA ?? 0) - legacyExpertBonus;
  }

  const modifiers = withoutDestinyGrantedNow(
    inputs.modifiers.map(migrateTemporaryModifier),
    handbook.resources.destinyPoints.bonus.total -
      (legacy.resourceMax.destinyPoints ?? 0),
  );
  const pendingResourceRows: {
    item: MigrationReportItem;
    resource: keyof ReturnType<typeof derive>["resources"];
  }[] = [];
  for (const modifier of modifiers) {
    const item: MigrationReportItem = {
      kind:
        modifier.source === EQUIPMENT_MODIFIER_SOURCE
          ? "equipment"
          : "handEdit",
      id: modifier.id,
      oldValue: modifier.amount,
      newValue: modifier.amount,
      action: "keptAsModifier",
    };
    add(item);
    if (modifier.target.kind === "resourceMax")
      pendingResourceRows.push({ item, resource: modifier.target.resource });
  }

  // The v1 stored class resource maximum (Dalinar's Triumf 3) is replaced by
  // the rules' value: reported, never turned into a modifier that would fight
  // the formula. The stored value itself stays in the save as it is.
  const classResourceMax = v1.resources.other?.max ?? 0;
  if (
    classResourceMax > 0 &&
    inputs.classId &&
    CLASSES_WITH_DERIVED_RESOURCE_MAX.includes(inputs.classId)
  ) {
    add({
      kind: "classResourceMaxReplaced",
      id: "classResource",
      oldValue: classResourceMax,
      newValue: "wyliczane z zasad",
      action: "derived",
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
        ? (handbook.resources.triumph?.bonus.total ?? 0)
        : key === "energy"
          ? // v1 had one class pool; the rules may count its points to Gniew.
            ((handbook.resources.energy ?? handbook.resources.rage)?.bonus
              .total ?? 0)
          : handbook.resources[key].bonus.total;
    keep(
      `resourceMax:${key}`,
      {
        kind: "resourceMax",
        resource: key === "classResource" ? "triumph" : key,
      },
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
    const id = handbookSkillIdFromV1(skillKey);
    keep(
      `chance:${skillKey}`,
      { kind: "skill", skillKey: id ?? skillKey, aspect: "chance" },
      sum(Object.values(sources ?? {})),
      (id && handbook.skills[id]?.chanceBonus.total) || 0,
    );
  }

  const customSkillRanks: Record<string, number> = {};
  for (const [key, rank] of Object.entries(v1LegacySkillRanks(v1))) {
    const id = handbookSkillIdFromV1(key);
    const skill = id ? handbook.skills[id] : undefined;
    const free =
      (skill?.grantedRank ?? 0) +
      sum((skill?.grantedIncreases ?? []).map((part) => part.amount));
    if (rank <= free) continue;
    customSkillRanks[id ?? key] = rank;
    add({
      kind: "legacyGrant",
      id: `skill:${key}`,
      oldValue: rank,
      newValue: free,
      action: "keptAsCustomGrant",
    });
  }

  for (const [key, levels] of Object.entries(v1BoughtSkillLevels(v1))) {
    if (v1.skills[key]?.boughtLevels) continue;
    add({
      kind: "skillRanksAssumedBought",
      id: key,
      oldValue: v1.skills[key]?.rank ?? 0,
      newValue: v1.skills[key]?.rank ?? 0,
      action: "assumedBought",
      detail: { rank: v1.skills[key]?.rank ?? 0, levelsBought: levels.length },
    });
  }

  // Owned v1 abilities that nothing gives any more stay as custom abilities.
  const owned = v1OwnedAbilityIds(v1);
  const ownedHandbookIds = [
    ...new Set(owned.flatMap((v1Id) => mapV1Id("abilities", v1Id) ?? [])),
  ];
  const withOwned = derive({
    ...inputs,
    modifiers,
    customSkillRanks,
    customAbilityIds: ownedHandbookIds,
  });
  for (const { item, resource } of pendingResourceRows) {
    item.detail = { effectiveMax: withOwned.resources[resource]?.max };
  }
  // A v1 path "ability" that is a handbook bonus row (no card, e.g. "+2
  // wybrane mikstury") is still given by the path: not legacy.
  const grantedPicks = new Set(
    progressionState(inputs).granted.map((pick) => pick.entryId),
  );
  // An owned id with no handbook entry is kept too (nothing can grant it).
  const customAbilityIds = owned.filter((v1Id) => {
    const handbookId = mapV1Id("abilities", v1Id);
    if (handbookId && grantedPicks.has(handbookId)) return false;
    return !handbookId || withOwned.abilities[handbookId]?.legacy;
  });
  const legacyHandbookIds = [
    ...new Set(
      customAbilityIds.flatMap((v1Id) => mapV1Id("abilities", v1Id) ?? []),
    ),
  ];
  for (const v1Id of customAbilityIds) {
    add({
      kind: "legacyAbility",
      id: v1Id,
      oldValue: "owned",
      newValue: "owned",
      action: "keptAsLegacyAbility",
    });
  }

  return {
    inputs: {
      ...inputs,
      modifiers,
      customSkillRanks,
      customAbilityIds: legacyHandbookIds,
    },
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

const PASSIVE_LABEL = (value: unknown) => (value ? "pasywna" : "aktywna");

/** The note line that keeps a v1 override the rules don't give. */
const overrideNoteLine = (
  field: (typeof OVERRIDE_FIELDS)[number],
  value: unknown,
): string => {
  switch (field) {
    case "name":
      return `Własna nazwa: ${String(value)}`;
    case "description":
      return `Własny opis:\n${String(value)}`;
    case "isPassive":
      return `Oznaczona jako ${PASSIVE_LABEL(value)}`;
    case "puCost":
      return `Własny koszt PU: ${String(value)}`;
  }
};

/**
 * The rule that now shows this v1 edit by itself, if the character has it: every edit in the
 * players' saves was reviewed by hand (./knownV1AbilityEdits.json), so the wording is not compared.
 */
const coveringSource = (
  abilityId: string,
  field: string,
  sources: ReadonlySet<string>,
): string | undefined =>
  KNOWN_V1_ABILITY_EDITS.find(
    (edit) =>
      edit.abilityId === abilityId &&
      edit.field === field &&
      sources.has(edit.coveredBy),
  )?.coveredBy;

// Overrides equal to the catalog are derivable, and so is a name equal to the
// engine's rename and a known edit the character's rules now show (Sali's
// Forma Kobry text). v2 never overrides a catalog ability, so any other
// override moves into the ability's note: prose the player wrote is kept.
const migrateAbilityOverrides = (
  ability: Ability,
  engine: { rename?: string; sources: ReadonlySet<string> },
  report: MigrationReportItem[],
): Ability => {
  // A v1 path or talent ability left the v1 catalog with the v1 path data
  // (#35 PR B): any override it has is the player's and goes to the note.
  if (!ability.abilityId) return ability;
  const catalog = getV1CatalogAbility(ability.abilityId);
  if (!catalog && !mapV1Id("abilities", ability.abilityId)) return ability;
  const next: Ability = { ...ability };
  const noteLines = ability.helperNote?.trim() ? [ability.helperNote] : [];
  for (const field of OVERRIDE_FIELDS) {
    const value = ability[field];
    if (value === undefined) continue;
    delete next[field];
    const marker =
      typeof value === "number"
        ? value
        : field === "isPassive"
          ? String(value)
          : "edited";
    const coveredBy = coveringSource(ability.abilityId, field, engine.sources);
    const catalogValue = catalog?.[field];
    const derivable =
      value === catalogValue ||
      (field === "name" &&
        engine.rename !== undefined &&
        value === engine.rename) ||
      coveredBy !== undefined ||
      // A granted (not bought) ability costs nothing whatever its cost says.
      (field === "puCost" && !ability.bought);
    if (!derivable) noteLines.push(overrideNoteLine(field, value));
    report.push({
      kind: derivable ? "abilityDerived" : "abilityOverride",
      id: `${ability.abilityId}:${field}`,
      oldValue: marker,
      newValue: derivable
        ? typeof catalogValue === "number"
          ? catalogValue
          : "derived"
        : "note",
      action: derivable ? "derived" : "movedToNote",
      ...(coveredBy ? { detail: { coveredBy } } : {}),
    });
  }
  if (noteLines.length > 0) next.helperNote = noteLines.join("\n\n");
  return next;
};

export interface V1MigrationResult {
  save: SaveV21;
  character: Character;
  report: MigrationReportItem[];
}

/**
 * Migrates a v1 character (already through the v1 load path) to the latest
 * save: the v2 form first, then every later migration in turn.
 * `raw` is the original v1 JSON, kept once as `migration.v1Backup`.
 */
export const migrateV1 = (
  v1: V1CharacterRecord,
  raw: unknown,
  now: string = new Date().toISOString(),
  extra: MigrationReportItem[] = [],
  replacedV2?: unknown,
): V1MigrationResult => {
  const { inputs, report, customAbilityIds } = migratedV1Inputs(v1);
  const derived = derive(inputs);
  const engineOf = (v1Id: string | undefined) => {
    const handbookId = v1Id ? mapV1Id("abilities", v1Id) : undefined;
    const ability = handbookId ? derived.abilities[handbookId] : undefined;
    return {
      ...(ability?.name ? { rename: ability.name } : {}),
      sources: new Set(ability?.modifications.map((part) => part.ruleId)),
    };
  };
  const custom = new Set(customAbilityIds);
  const abilities = v1.abilities.abilities.map((ability) => {
    const migrated = migrateAbilityOverrides(
      ability,
      engineOf(ability.abilityId),
      report,
    );
    if (ability.abilityId && custom.has(ability.abilityId) && !ability.bought)
      return { ...migrated, grantedBySourceIds: [LEGACY_ABILITY_SOURCE] };
    return { ...migrated, grantedBySourceIds: [] };
  });
  report.push(...extra);

  const skills: Character["skills"] = {};
  for (const [key, levels] of Object.entries(v1BoughtSkillLevels(v1))) {
    skills[key] = { rank: 0, boughtLevels: [...levels] };
  }
  const migration: SaveMigrationInfo = {
    from: 1,
    at: now,
    report,
    v1Backup: structuredClone(raw),
  };
  if (replacedV2 !== undefined) migration.replacedV2 = replacedV2;
  const { grantLedger: _ledger, ...legacyFields } = v1;
  const v2Character: Character = {
    ...legacyFields,
    schemaVersion: CHARACTER_SCHEMA_VERSION,
    skills,
    abilities: { ...v1.abilities, abilities },
    modifiers: inputs.modifiers.map((modifier) =>
      modifier.target.kind === "skill"
        ? {
            ...modifier,
            target: {
              ...modifier.target,
              skillKey: v1SkillKeyFromHandbook(modifier.target.skillKey),
            },
          }
        : modifier,
    ),
    customSkillRanks: Object.fromEntries(
      Object.entries(inputs.customSkillRanks ?? {}).map(([id, rank]) => [
        v1SkillKeyFromHandbook(id),
        rank,
      ]),
    ),
    migration,
  };
  // The v2 form names abilities by v1 id; the v2→v3 step maps them (and
  // turns the unmapped ones into custom abilities). Canonical form: hydrate
  // once, so the stored save equals save(hydrate(save)).
  // The v2 form keeps the v1 decision records; v3→v4 maps them.
  const {
    pathOptionIds: _paths,
    talentIds: _talents,
    grantChoices: _choices,
    legacyDecisions: _legacy,
    resources: { custom: _custom, ...resources },
    gear: _gear,
    ...shared
  } = toSave(v2Character);
  const v2: SaveV2 = {
    ...shared,
    schemaVersion: SAVE_V2_VERSION,
    alchemy: structuredClone(v1.alchemy),
    resources: {
      ...resources,
      other: { ...v1.resources.other },
      energy: v1.resources.energy.current,
      energyName: v1.resources.energyName,
    },
    weapons: structuredClone(v1.weapons ?? []),
    equipment: {
      armor: [],
      inventoryNotes: "",
      items: [],
      ...structuredClone(v1.equipment),
    },
    bumBonusFromEquipment: v1.abilities.bumBonusFromEquipment ?? 0,
    pathDecisionHistory: structuredClone(v1.pathDecisionHistory ?? []),
    talentDecisionHistory: structuredClone(v1.talentDecisionHistory ?? []),
    pendingPathDecisions: [],
    pendingTalentDecisions: [],
  };
  const v3 = migrateV2ToV3(v2, now).save;
  const v4 = migrateV3ToV4(v3, now).save;
  const v5 = migrateV4ToV5(
    { ...v4, grantChoices: { ...v1.grantChoices, ...v4.grantChoices } },
    now,
  ).save;
  const v6 = migrateV5ToV6(v5, now).save;
  const character = characterFromSave(
    migrateV20ToV21(
      migrateV19ToV20(
        migrateV18ToV19(
          migrateV17ToV18(
            migrateV16ToV17(
              migrateV15ToV16(
                migrateV14ToV15(
                  migrateV13ToV14(
                    migrateV12ToV13(
                      migrateV11ToV12(
                        migrateV10ToV11(
                          migrateV8ToV10(
                            migrateV7ToV8(migrateV6ToV7(v6, now).save),
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
              ),
            ),
          ),
        ),
      ),
    ),
  );
  return {
    save: toSave(character),
    character,
    report: character.migration?.report ?? report,
  };
};
