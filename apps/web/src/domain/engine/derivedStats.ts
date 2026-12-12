/**
 * Why: names and formula evaluation for the grant amounts derive() computes (`derivedStat` bonuses
 * and formula amounts like "3+1/5 poziomu"), shared by the engine and the sheet labels.
 * Use in: derive.ts (evaluation), grant summaries and stat tooltips (labels).
 * Keep out: the base formulas of the stats themselves (lib/calculations.ts).
 */
import { roundDown } from "@/lib/calculations";
import { compileFormula } from "@/lib/handbookRules";
import type { GrantDerivedStat } from "@wrpg/handbook";

export const DERIVED_STAT_LABEL: Record<GrantDerivedStat, string> = {
  magicResistance: "Odporność na Magię",
  insanityThreshold: "Próg Obłędu",
  courage: "Odwaga",
  carryCapacity: "Obciążenie",
  longJump: "Skok w dal",
  highJump: "Skok wzwyż",
  experienceRate: "Współczynnik Doświadczenia",
};

/**
 * A grant formula for this character, not rounded (the stat rounds once, after adding up).
 * "poziomu" reads as the level; characteristics by token.
 */
export const grantFormulaValue = (
  formula: string,
  input: Readonly<Record<string, number>>,
): number => compileFormula(formula.replace(/poziomu/g, "poziom"))(input);

/** Like grantFormulaValue, rounded down (for a single shown amount). */
export const grantFormulaShown = (
  formula: string,
  input: Readonly<Record<string, number>>,
): number => roundDown(grantFormulaValue(formula, input));
