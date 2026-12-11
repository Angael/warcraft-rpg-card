/**
 * Collects owned handbook combat bonuses for sheet derivation and matches them to actions.
 * Use the breakdown and reminder helpers when presenting an action or a character's combat rules.
 */
import {
  type ActionFacts,
  type CombatBonus,
  type ConditionEnv,
  HANDBOOK_COMBAT,
  conditionsHold,
  scopeMatches,
} from "@wrpg/handbook";
import { type Breakdown, addPart, emptyBreakdown } from "./breakdowns";
import type { DerivedCharacter } from "./derive";
import type { EngineInputs } from "./inputs";

interface SourcedCombatBonus {
  sourceId: string;
  bonus: CombatBonus;
  from: "passive" | "effect";
  holds: boolean | "judged";
}

export interface DerivedCombat {
  bonuses: SourcedCombatBonus[];
  active: string[];
  reactionsPerTurn: Breakdown;
}

export const deriveCombat = (
  inputs: EngineInputs,
  ownedIds: ReadonlySet<string>,
): DerivedCombat => {
  const data = inputs.combatData ?? HANDBOOK_COMBAT;
  const active = [...new Set(inputs.activeEffects)].filter(
    (id) => ownedIds.has(id) && data[id]?.effect,
  );
  const env: ConditionEnv = {
    activeEffects: new Set(active),
    inFight: inputs.inFight ?? false,
    poolValue: () => undefined,
  };
  const bonuses: SourcedCombatBonus[] = [];
  const reactionsPerTurn = emptyBreakdown();
  const collect = (
    sourceId: string,
    from: SourcedCombatBonus["from"],
    entries: readonly CombatBonus[] = [],
  ) => {
    for (const bonus of entries) {
      const holds = conditionsHold(bonus.when, env, sourceId);
      bonuses.push({ sourceId, bonus, from, holds });
      if (holds === true && bonus.kind === "reactionsPerTurn")
        addPart(reactionsPerTurn, sourceId, bonus.amount);
    }
  };
  for (const id of ownedIds) collect(id, "passive", data[id]?.passive);
  for (const id of active) collect(id, "effect", data[id]?.effect?.bonuses);
  return { bonuses, active, reactionsPerTurn };
};

const judgedNote = (bonus: CombatBonus): string | undefined =>
  bonus.when
    ?.flatMap((condition) =>
      condition.kind === "judged" ? [condition.note] : [],
    )
    .join("\n") || undefined;

export const combatBreakdown = (
  derived: DerivedCharacter,
  kind: "chance" | "critRange" | "damageFlat",
  facts: ActionFacts,
): Breakdown & {
  judged: { sourceId: string; note?: string }[];
  dice: { sourceId: string; amount: string }[];
} => {
  const result: ReturnType<typeof combatBreakdown> = {
    ...emptyBreakdown(),
    judged: [],
    dice: [],
  };
  const bonusKind = kind === "damageFlat" ? "damage" : kind;
  for (const { sourceId, bonus, holds } of derived.combat.bonuses) {
    if (bonus.kind !== bonusKind || !scopeMatches(bonus.scope, facts)) continue;
    const note = judgedNote(bonus);
    if (holds === "judged" || note !== undefined)
      result.judged.push(
        note === undefined ? { sourceId } : { sourceId, note },
      );
    if (holds !== true) continue;
    if (typeof bonus.amount === "string")
      result.dice.push({ sourceId, amount: bonus.amount });
    else addPart(result, sourceId, bonus.amount);
  }
  return result;
};

export const combatReminders = (
  derived: DerivedCharacter,
): { sourceId: string; note: string | undefined }[] =>
  derived.combat.bonuses.flatMap(({ sourceId, bonus, holds }) => {
    if (bonus.kind === "reminder" && holds !== false)
      return [{ sourceId, note: bonus.note }];
    return holds === "judged" ? [{ sourceId, note: judgedNote(bonus) }] : [];
  });

export const isCombatSource = (
  derived: DerivedCharacter,
  sourceId: string,
): boolean =>
  derived.combat.bonuses.some(
    (entry) => entry.sourceId === sourceId && entry.holds === true,
  );
