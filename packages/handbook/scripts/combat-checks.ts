/**
 * Validate references and authoring rules for inline combat data. The handbook
 * validator supplies the flattened entries and their combat index.
 */
import type {
  ActionScope,
  CombatPool,
  HandbookCombat,
  Trigger,
} from "../src/combat.ts";
import { isCombatEntry } from "../src/content.ts";
import { stripLinks } from "../src/links.ts";
import type { HandbookEntry } from "../src/types.ts";

export function combatIssues(
  combat: HandbookCombat,
  byId: ReadonlyMap<string, HandbookEntry>,
): { errors: string[]; warnings: string[] } {
  const errors: string[] = [];
  const warnings: string[] = [];

  for (const [id, data] of Object.entries(combat)) {
    const entry = byId.get(id);
    const error = (message: string) => errors.push(`${id}: ${message}`);

    function checkCombatReference(field: string, targetId: string) {
      const target = byId.get(targetId);
      if (!target || !isCombatEntry(target))
        error(
          `${field} must reference an ability, talent or path option: ${targetId}`,
        );
    }

    function checkScope(scope: ActionScope) {
      if (scope.kind === "ability")
        checkCombatReference("ability.abilityId", scope.abilityId);
      if (
        scope.kind === "school" &&
        byId.get(scope.schoolId)?.kind !== "abilitySchool"
      )
        error(
          `school.schoolId must reference an ability school: ${scope.schoolId}`,
        );
    }

    function checkPool(pool: CombatPool) {
      if ("counter" in pool) {
        const ownerId = pool.entryId ?? id;
        if (!combat[ownerId]?.counters?.some(({ id }) => id === pool.counter))
          error(`unknown counter ${pool.counter} on ${ownerId}`);
      }
    }

    function checkConditions(conditions: Trigger["when"] = []) {
      for (const condition of conditions) {
        if (condition.kind === "effectActive")
          checkCombatReference("effectActive.entryId", condition.entryId);
        if (condition.kind === "poolAtLeast") checkPool(condition.pool);
      }
    }

    function checkUniqueIds(items: readonly { id: string }[], label: string) {
      const seen = new Set<string>();
      for (const { id } of items) {
        if (seen.has(id)) error(`duplicate ${label} id ${id}`);
        seen.add(id);
      }
    }

    checkUniqueIds(data.counters ?? [], "counter");
    checkUniqueIds(data.ways ?? [], "way");
    if (data.ways && data.ways.length < 2)
      error("ways must have at least two items");

    if (data.effect?.kind === "stance" && entry && isCombatEntry(entry)) {
      const type = stripLinks(entry.fields?.Typ ?? "").toLowerCase();
      if (!type.includes("stan"))
        warnings.push(`${id}: stance effect without "stan" in fields.Typ`);
    }

    for (const { need, note } of data.pending ?? []) {
      if (!note.trim()) error(`pending ${need} needs a non-empty note`);
    }

    const bonuses = [
      ...(data.passive ?? []),
      ...(data.effect?.bonuses ?? []),
      ...(data.ways ?? []).flatMap((way) => way.bonuses ?? []),
    ];
    for (const bonus of bonuses) {
      if ("scope" in bonus) checkScope(bonus.scope);
      checkConditions(bonus.when);
    }
    for (const trigger of [
      ...(data.triggers ?? []),
      ...(data.effect?.triggers ?? []),
    ]) {
      if (trigger.scope) checkScope(trigger.scope);
      checkConditions(trigger.when);
      for (const { pool } of trigger.gain ?? []) checkPool(pool);
    }
    for (const way of data.ways ?? []) {
      for (const { counter } of way.counterCost ?? []) checkPool({ counter });
    }
  }

  return { errors, warnings };
}
