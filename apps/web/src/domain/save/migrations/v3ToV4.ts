/**
 * Why: save v4 stores path and talent picks by handbook id (`pathOptionIds`, `talentIds`, grant
 * choice picks in `grantChoices`); v3 saves (and v2 saves after v2→v3, and the v1 migrator's
 * output) still hold v1 decision records. This pure step maps them with ../v1Decisions.ts (frozen
 * id map only) and drops the stored open decisions: v4 derives them from the level.
 * A decision with no handbook counterpart is kept in `legacyDecisions` and reported, never
 * dropped. Picks of path levels without a choice are not stored (the level gives them).
 * Use in: domain/save/persist.ts (stored v2/v3 saves) and migrateV1. Keep out: storage, UI,
 * engine calls.
 */
import type { MigrationReportItem } from "@/types/saveMigration";
import { SAVE_VERSION, type SaveV3, type SaveV4 } from "../saveV2";
import { mapV1Decisions } from "../v1Decisions";

export interface V3ToV4Result {
  save: SaveV4;
  report: MigrationReportItem[];
}

/** Maps a v3 save's path and talent decisions to handbook ids (pure; `now` stamps a new report). */
export const migrateV3ToV4 = (
  save: SaveV3,
  now: string = new Date().toISOString(),
): V3ToV4Result => {
  const mapped = mapV1Decisions(
    save.pathDecisionHistory ?? [],
    save.talentDecisionHistory ?? [],
  );
  const report: MigrationReportItem[] = mapped.unmapped.map((item) => ({
    kind: "unmappedDecision",
    id: item.v1Id,
    oldValue: item.value ?? item.v1Id,
    newValue: null,
    action: "keptAsLegacyDecision",
  }));
  const migration = save.migration
    ? { ...save.migration, report: [...save.migration.report, ...report] }
    : report.length > 0
      ? { from: 3 as const, at: now, report, v1Backup: null }
      : undefined;
  const {
    migration: _old,
    pathDecisionHistory: _paths,
    talentDecisionHistory: _talents,
    pendingPathDecisions: _pendingPaths,
    pendingTalentDecisions: _pendingTalents,
    ...rest
  } = save;
  const next: SaveV4 = {
    ...rest,
    schemaVersion: SAVE_VERSION,
    pathOptionIds: mapped.pathOptionIds,
    talentIds: mapped.talentIds,
    grantChoices: mapped.grantChoices,
    ...(mapped.unmapped.length > 0
      ? { legacyDecisions: mapped.unmapped }
      : {}),
    ...(migration ? { migration } : {}),
  };
  return { save: next, report };
};
