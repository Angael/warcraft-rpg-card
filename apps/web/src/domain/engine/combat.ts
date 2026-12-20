/**
 * Collects owned handbook combat bonuses for sheet derivation and matches them to actions.
 * Use the breakdown and reminder helpers when presenting an action or a character's combat rules.
 * Amounts are numbers, handbook formulas ("2+1/20 SPT", read with the sheet's own formula
 * compiler) or dice ("1d4-1", never added to a number: shown beside it).
 */
import { roundDown } from "@/lib/calculations";
import { compileFormula } from "@/lib/handbookRules";
import { CHARACTERISTICS } from "@/types/enums";
import {
  type ActionFacts,
  type CombatBonus,
  type ConditionEnv,
  HANDBOOK_COMBAT,
  conditionsHold,
  isDiceAmount,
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
  /** Character level, for formula amounts ("poziom"). */
  level: number;
}

/** Whether an amount is dice ("1d4-1"): rolled at the table, never added to a number. */
export { isDiceAmount };

/**
 * A number or handbook formula amount for this character, rounded down like the sheet's
 * stats; `undefined` for dice.
 */
export const amountValue = (
  derived: Pick<DerivedCharacter, "characteristics" | "combat">,
  amount: string | number,
): number | undefined => {
  if (typeof amount === "number") return amount;
  if (isDiceAmount(amount)) return undefined;
  const input: Record<string, number> = {
    poziom: derived.combat.level,
    poziomu: derived.combat.level,
  };
  for (const stat of CHARACTERISTICS)
    input[stat] = derived.characteristics[stat].total;
  return roundDown(compileFormula(amount)(input));
};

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
  return { bonuses, active, reactionsPerTurn, level: inputs.level };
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
    const value = amountValue(derived, bonus.amount);
    if (value === undefined)
      result.dice.push({ sourceId, amount: String(bonus.amount) });
    else addPart(result, sourceId, value);
  }
  return result;
};

export const combatReminders = (
  derived: DerivedCharacter,
): { sourceId: string; note: string | undefined }[] =>
  derived.combat.bonuses.flatMap(({ sourceId, bonus, holds }) => {
    // A change to another ability is shown on that ability's card (`abilityNotes`).
    if (bonus.kind === "abilityNote") return [];
    if (bonus.kind === "reminder" && holds !== false)
      return [{ sourceId, note: bonus.note }];
    return holds === "judged" ? [{ sourceId, note: judgedNote(bonus) }] : [];
  });

/** Changes other owned entries make to one ability ("Zmienia: Mistrz Parady — kość rośnie do d8"). */
export const abilityNotes = (
  derived: DerivedCharacter,
  abilityId: string,
): { sourceId: string; note: string }[] =>
  derived.combat.bonuses.flatMap(({ sourceId, bonus, holds }) =>
    bonus.kind === "abilityNote" &&
    holds !== false &&
    bonus.abilityIds.includes(abilityId)
      ? [{ sourceId, note: bonus.note }]
      : [],
  );

export const isCombatSource = (
  derived: DerivedCharacter,
  sourceId: string,
): boolean =>
  derived.combat.bonuses.some(
    (entry) => entry.sourceId === sourceId && entry.holds === true,
  );
