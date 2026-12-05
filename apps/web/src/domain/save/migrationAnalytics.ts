/**
 * Why: tell the owner's analytics that a v1 save was migrated (#35), with
 * the number of report items per kind, so missed GM rulings or unexpected
 * legacy data show up across real saves.
 * Use in: the load paths in domain/save/persist.ts callers (store, sync).
 * Keep out: save text. Only counts, schema versions, level, class and path
 * (known ids only, through ../engine/analyticsSafe.ts) are sent.
 */
import { analytics } from "@/analytics";
import { toKnownId, toSafeCount } from "@/domain/engine/analyticsSafe";
import type { Character } from "@/types/character";
import { countReportKinds } from "./migrateV1";

type Track = typeof analytics.track;

export const trackSaveMigration = (
  character: Character,
  source: "local" | "cloud" | "file",
  track: Track = analytics.track,
) => {
  const counts = countReportKinds(character.migration?.report ?? []);
  track("save_migrated", {
    from_version: 1,
    to_version: 2,
    source,
    class: toKnownId(character.classId),
    path: toKnownId(character.pathId),
    level: toSafeCount(character.experience.level),
    legacy_grant: counts.legacyGrant ?? 0,
    legacy_ability: counts.legacyAbility ?? 0,
    hand_edit: counts.handEdit ?? 0,
    equipment: counts.equipment ?? 0,
    ability_derived: counts.abilityDerived ?? 0,
    ability_override: counts.abilityOverride ?? 0,
    skill_ranks_assumed_bought: counts.skillRanksAssumedBought ?? 0,
    unresolved_choice: counts.unresolvedChoice ?? 0,
    stale_tab_write: counts.staleTabWrite ?? 0,
  });
};
