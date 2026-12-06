/**
 * Upgrades the four character identity fields to handbook IDs.
 * Use in persist and migrateV1. Preserve and report unrecognized legacy IDs.
 */
import type { MigrationReportItem } from "@/types/saveMigration";
import { SAVE_VERSION, type SaveV4, type SaveV5 } from "../saveV2";
import { storedIdentityId } from "./identityId";

const IDENTITY_FIELDS = {
  raceId: "races",
  originId: "origins",
  classId: "classes",
  pathId: "classPaths",
} as const;

export const migrateV4ToV5 = (
  save: SaveV4 | SaveV5,
  now: string = new Date().toISOString(),
): { save: SaveV5; report: MigrationReportItem[] } => {
  if (save.schemaVersion === SAVE_VERSION) return { save, report: [] };
  const report: MigrationReportItem[] = [];
  const next: SaveV5 = { ...save, schemaVersion: SAVE_VERSION };
  for (const field of Object.keys(
    IDENTITY_FIELDS,
  ) as (keyof typeof IDENTITY_FIELDS)[]) {
    const id = save[field];
    const mapped = storedIdentityId(IDENTITY_FIELDS[field], id);
    next[field] = mapped;
    if (id && !id.includes(":") && id === mapped) {
      report.push({
        kind: "unmappedIdentity",
        id: field,
        oldValue: id,
        newValue: id,
        action: "flagged",
      });
    }
  }
  if (report.length > 0) {
    next.migration = save.migration
      ? { ...save.migration, report: [...save.migration.report, ...report] }
      : { from: 4, at: now, report, v1Backup: null };
  }
  return { save: next, report };
};
