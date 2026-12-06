/**
 * Why: the v1 → v2 save migration report (#35), stored once with the migrated
 * save to record migration decisions and recover GM rulings.
 * Use in: domain/save and character persistence.
 */

/** What kind of v1 value an item is about. */
export type MigrationReportKind =
  /** A v1 ledger grant above what the handbook gives: kept as an explicit grant/modifier. */
  | "legacyGrant"
  /** A v1-owned ability no handbook grant gives: kept as a custom ability. */
  | "legacyAbility"
  /** A hand-edited characteristic/resource/chance/armor value: kept as a modifier. */
  | "handEdit"
  /** A characteristic equipment/temporary value: kept as a modifier. */
  | "equipment"
  /** A v1 class resource maximum the engine now derives from the rules (Wojownik Triumf). */
  | "classResourceMaxReplaced"
  /** A hand-edited ability value equal to what the engine derives: dropped (never player prose). */
  | "abilityDerived"
  /** A hand-edited ability text/value the rules don't give: moved into the ability's note. */
  | "abilityOverride"
  /** Skill ranks above the grants: v1 can't tell PU purchases from typed-in ranks. */
  | "skillRanksAssumedBought"
  /** A v1 choice that could not be read as an id (kept in the v1 backup). */
  | "unresolvedChoice"
  /** An older open tab wrote a v1 save over a v2 one; it was migrated again. */
  | "staleTabWrite"
  /** A v1 ability id with no handbook entry (v2→v3): kept as a custom ability with its v1 text. */
  | "unmappedAbility"
  /** A v1 path or talent pick with no handbook entry (v3→v4): kept in `legacyDecisions`. */
  | "unmappedDecision"
  /** A v1 character identity ID with no handbook entry (v4→v5): kept in place. */
  | "unmappedIdentity"
  /** A v1 skill key with no handbook entry (v5→v6): kept in place. */
  | "unmappedSkill"
  /** A v1 alchemy ID with no handbook entry (v6→v7): kept in place. */
  | "unmappedAlchemyId";

/** What the migrator did with the value. */
export type MigrationAction =
  | "keptAsModifier"
  | "keptAsCustomGrant"
  | "keptAsCustomAbility"
  | "movedToNote"
  | "derived"
  | "assumedBought"
  | "keptAsLegacyAbility"
  | "keptAsLegacyDecision"
  | "flagged";

/** Named facts a report row shows (instead of reading old → new). */
export interface MigrationReportDetail {
  /** Skill rank, unchanged by the migration. */
  rank?: number;
  /** Skill levels the migrator assumed were bought with PU. */
  levelsBought?: number;
  /** The resource maximum after migration, modifiers included. */
  effectiveMax?: number;
  /** The rules source (handbook id) that now shows a dropped ability edit by itself. */
  coveredBy?: string;
}

export interface MigrationReportItem {
  kind: MigrationReportKind;
  /** Stable id of the target (skill key, characteristic, ability id, modifier id…). */
  id: string;
  /** The v1 value (number, or a short marker such as "edited"). */
  oldValue: number | string | null;
  /** The v2 value (modifier amount, derived value…). */
  newValue: number | string | null;
  action: MigrationAction;
  detail?: MigrationReportDetail;
}

export interface SaveMigrationInfo {
  /** 1: migrated from v1; 2–6: an older save whose next step had something to report. */
  from: 1 | 2 | 3 | 4 | 5 | 6;
  /** ISO time of the migration. */
  at: string;
  report: MigrationReportItem[];
  /** Legacy timestamp from saves written when the sheet showed a migration notice. */
  dismissedAt?: string;
  /** The original v1 save JSON, kept once so a GM ruling the report missed can be recovered (null from v2). */
  v1Backup: unknown;
  /** The v2 save an older tab's v1 write replaced, if that happened (recovery only). */
  replacedV2?: unknown;
}
