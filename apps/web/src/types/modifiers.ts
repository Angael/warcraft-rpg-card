import type { Characteristic } from "@/types/enums";

/** PU pools a modifier can add to (same keys as derive's POINTS_BONUS_KEYS). */
export type ModifierPointsPool =
  | "generalPu"
  | "freeBasicPu"
  | "battleSkillPu"
  | "advancedSkillPu"
  | "abilityPu"
  | "alchemyRecipePu";

/** What a modifier changes. Only additive amounts; nothing is overridden. */
export type ModifierTarget =
  // Saves also retain unrecognized skill keys for recovery.
  | { kind: "skill"; skillKey: string; aspect: "rank" | "chance" }
  | { kind: "characteristic"; stat: Characteristic }
  | {
      kind: "resourceMax";
      resource:
        | "health"
        | "energy"
        | "stamina"
        | "preparationPoints"
        | "destinyPoints"
        /** Class resource maximum (Triumf baseline…). */
        | "classResource";
    }
  | { kind: "points"; pool: ModifierPointsPool }
  | { kind: "movement" | "charge" | "run" | "resistance" }
  | { kind: "speed" }
  | { kind: "criticalChance" }
  | { kind: "armor" }
  | { kind: "damage" }
  | { kind: "um" };

/**
 * A manual edit (#35 decision 1): an additive amount on one target, with
 * where it came from. Temporary ones are cleared by the player (buffs).
 */
export interface EngineModifier {
  id: string;
  target: ModifierTarget;
  amount: number;
  /** Where it comes from ("equipment", "gm", "v1:hand-edit", "v1:legacy-grant"…). */
  source: string;
  /** What the sheet shows next to the amount. */
  label: string;
  temporary: boolean;
  /** Given by the GM for free (no PU, no item). */
  freeFromGm: boolean;
}
