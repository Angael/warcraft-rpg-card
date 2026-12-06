/**
 * Why: save v3 names abilities by handbook id (`ability:…`, `talent:…`,
 * `pathOption:…`); v2 saves (and the v1 migrator's output) still use v1 ids
 * (`school:…`, `race:…`, `class:talent:…`, `path:…`). This pure step maps
 * every saved ability id and `abilityOrder` key with the frozen id map.
 * - Two v1 ids for one handbook entry merge into one entry (bought if either
 *   was, notes joined).
 * - A v1 id with no handbook entry becomes a custom ability (no `abilityId`)
 *   carrying its v1 name/description/type/cost (./unmappedV1Abilities.json),
 *   with the player's note and purchase kept, and a report item.
 * Use in: domain/save/persist.ts (a stored v2 save) and migrateV1 (after it
 *   builds the v2 form). Keep out: storage, UI, engine calls.
 */
import { mapV1Id } from "@/domain/engine/idMap/idMap";
import type { MigrationReportItem } from "@/types/saveMigration";
import type { Ability } from "@/types/schemas";
import {
  SAVE_V3_VERSION,
  type SaveV2,
  type SaveV3,
  abilityOrderKeys,
} from "../saveV2";
import UNMAPPED from "./unmappedV1Abilities.json";

const UNMAPPED_ABILITIES: Readonly<
  Record<
    string,
    { name: string; description: string; isPassive: boolean; puCost?: number }
  >
> = UNMAPPED.abilities;

const joinNotes = (a?: string, b?: string) =>
  [a, b].filter((note) => note?.trim()).join("\n\n") || undefined;

const customFromV1 = (ability: Ability, v1Id: string): Ability => {
  const frozen = UNMAPPED_ABILITIES[v1Id];
  const custom: Ability = {
    name: ability.name ?? frozen?.name ?? v1Id,
    description: ability.description ?? frozen?.description ?? "",
    isPassive: ability.isPassive ?? frozen?.isPassive ?? false,
    bought: Boolean(ability.bought),
  };
  const puCost = ability.puCost ?? frozen?.puCost;
  if (puCost !== undefined) custom.puCost = puCost;
  if (ability.helperNote) custom.helperNote = ability.helperNote;
  return custom;
};

export interface V2ToV3Result {
  save: SaveV3;
  report: MigrationReportItem[];
}

/** Maps a v2 save's ability ids to handbook ids (pure; `now` stamps a new report). */
export const migrateV2ToV3 = (
  save: SaveV2,
  now: string = new Date().toISOString(),
): V2ToV3Result => {
  const report: MigrationReportItem[] = [];
  const oldKeys = abilityOrderKeys(save.abilities ?? []);
  const abilities: Ability[] = [];
  const byHandbookId = new Map<string, Ability>();
  // Old order key → new order key (undefined: merged into another entry).
  const keyFor = new Map<string, string | undefined>();
  const savedCustomKeys: string[] = [];
  (save.abilities ?? []).forEach((ability, index) => {
    const oldKey = oldKeys[index];
    const v1Id = ability.abilityId;
    if (!v1Id) {
      abilities.push({ ...ability });
      savedCustomKeys.push(oldKey);
      return;
    }
    const handbookId = mapV1Id("abilities", v1Id);
    if (!handbookId) {
      abilities.push(customFromV1(ability, v1Id));
      savedCustomKeys.push(oldKey);
      report.push({
        kind: "unmappedAbility",
        id: v1Id,
        oldValue: v1Id,
        newValue: null,
        action: "keptAsCustomAbility",
      });
      return;
    }
    const existing = byHandbookId.get(handbookId);
    if (existing) {
      existing.bought = Boolean(existing.bought || ability.bought);
      const note = joinNotes(existing.helperNote, ability.helperNote);
      if (note) existing.helperNote = note;
      if (!keyFor.has(oldKey)) keyFor.set(oldKey, undefined);
      return;
    }
    const next: Ability = { ...ability, abilityId: handbookId };
    byHandbookId.set(handbookId, next);
    abilities.push(next);
    keyFor.set(oldKey, handbookId);
  });

  // Order keys: ids map like the entries; a granted (unsaved) ability's key
  // maps by id too. Custom keys (`custom:<n>`) count entries without an id in
  // list order, so they are renumbered with the unmapped ids in sequence.
  let abilityOrder: string[] | undefined;
  if (save.abilityOrder) {
    abilityOrder = [];
    const seen = new Set<string>();
    let custom = 0;
    for (const key of save.abilityOrder) {
      let next: string | undefined;
      if (key.startsWith("custom:") || savedCustomKeys.includes(key))
        next = `custom:${custom++}`;
      else if (keyFor.has(key)) next = keyFor.get(key);
      // A granted (unsaved) ability's key; dropped when it has no handbook entry.
      else next = mapV1Id("abilities", key);
      if (next && !seen.has(next)) {
        seen.add(next);
        abilityOrder.push(next);
      }
    }
  }

  const migration = save.migration
    ? {
        ...save.migration,
        report: [...save.migration.report, ...report],
      }
    : report.length > 0
      ? { from: 2 as const, at: now, report, v1Backup: null }
      : undefined;
  const { migration: _old, abilityOrder: _order, ...rest } = save;
  const next: SaveV3 = {
    ...rest,
    schemaVersion: SAVE_V3_VERSION,
    abilities,
    ...(abilityOrder ? { abilityOrder } : {}),
    ...(migration ? { migration } : {}),
  };
  return { save: next, report };
};
