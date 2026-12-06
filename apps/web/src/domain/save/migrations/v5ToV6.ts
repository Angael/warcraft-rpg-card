/**
 * Migrates persisted skill references to handbook IDs.
 * Use when loading a v5 save, before hydrating the character.
 */
import type { MigrationReportItem } from "@/types/saveMigration";
import { SAVE_V6_VERSION, type SaveV5, type SaveV6 } from "../saveV2";
import { resolveV1SkillChoice } from "../v1/skillChoiceOptions";
import { handbookSkillIdFromV1 } from "../v1/skillKeys";
import { V1_SKILL_KEYS as SKILL_KEYS } from "../v1/skillKeysData";

const HANDBOOK_SKILL_IDS = new Set<string>(Object.values(SKILL_KEYS));

export const migrateV5ToV6 = (
  save: SaveV5 | SaveV6,
  now: string = new Date().toISOString(),
): { save: SaveV6; report: MigrationReportItem[] } => {
  if (save.schemaVersion === SAVE_V6_VERSION) return { save, report: [] };

  const report: MigrationReportItem[] = [];
  const reported = new Set<string>();
  const skillId = (key: string) => {
    const mapped = handbookSkillIdFromV1(key);
    if (mapped) return mapped;
    if (!HANDBOOK_SKILL_IDS.has(key) && !reported.has(key)) {
      reported.add(key);
      report.push({
        kind: "unmappedSkill",
        id: key,
        oldValue: key,
        newValue: key,
        action: "flagged",
      });
    }
    return key;
  };
  const skills = new Map<string, SaveV6["skills"][string]>();
  for (const [key, progress] of Object.entries(save.skills ?? {})) {
    const id = skillId(key);
    const previous = skills.get(id);
    skills.set(
      id,
      previous
        ? {
            boughtLevels: [
              ...new Set([...previous.boughtLevels, ...progress.boughtLevels]),
            ].sort((a, b) => a - b),
          }
        : progress,
    );
  }
  const customSkillRanks = new Map<string, number>();
  for (const [key, rank] of Object.entries(save.customSkillRanks ?? {})) {
    const id = skillId(key);
    customSkillRanks.set(id, Math.max(rank, customSkillRanks.get(id) ?? rank));
  }
  const next: SaveV6 = {
    ...save,
    schemaVersion: SAVE_V6_VERSION,
    skills: Object.fromEntries(skills),
    customSkillRanks: Object.fromEntries(customSkillRanks),
    modifiers: (save.modifiers ?? []).map((modifier) =>
      modifier.target.kind === "skill"
        ? {
            ...modifier,
            target: {
              ...modifier.target,
              skillKey: skillId(modifier.target.skillKey),
            },
          }
        : modifier,
    ),
    grantChoices: Object.fromEntries(
      Object.entries(save.grantChoices ?? {}).map(([choice, value]) => {
        const resolved = resolveV1SkillChoice(choice, value);
        if (resolved.unknownSkillKey) skillId(resolved.unknownSkillKey);
        return [choice, resolved.value];
      }),
    ),
  };
  if (report.length > 0) {
    next.migration = save.migration
      ? { ...save.migration, report: [...save.migration.report, ...report] }
      : { from: 5, at: now, report, v1Backup: null };
  }
  return { save: next, report };
};
