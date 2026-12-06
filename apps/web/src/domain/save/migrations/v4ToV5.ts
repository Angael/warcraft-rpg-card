/**
 * Upgrades character identities and class creation picks to handbook IDs.
 * Use in persist and migrateV1. Preserve and report unrecognized legacy IDs and labels.
 */
import type { MigrationReportItem } from "@/types/saveMigration";
import { SAVE_V5_VERSION, type SaveV4, type SaveV5 } from "../saveV2";
import { migrateClassChoiceLabels } from "../v1/classChoiceLabels";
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
  if (save.schemaVersion === SAVE_V5_VERSION) return { save, report: [] };
  const report: MigrationReportItem[] = [];
  const next: SaveV5 = { ...save, schemaVersion: SAVE_V5_VERSION };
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
  const { grantChoices, unresolved } = migrateClassChoiceLabels(
    next.classId,
    save.classCreationChoices,
    save.grantChoices,
  );
  next.grantChoices = grantChoices;
  for (const { field, value } of unresolved) {
    // A v1 save is checked before deriving the legacy grants as well.
    if (
      save.migration?.report.some(
        (item) =>
          item.kind === "unresolvedChoice" &&
          item.id === field &&
          item.oldValue === value,
      )
    )
      continue;
    report.push({
      kind: "unresolvedChoice",
      id: field,
      oldValue: value,
      newValue: null,
      action: "flagged",
    });
  }
  if (report.length > 0) {
    next.migration = save.migration
      ? { ...save.migration, report: [...save.migration.report, ...report] }
      : { from: 4, at: now, report, v1Backup: null };
  }
  return { save: next, report };
};
