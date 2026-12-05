/**
 * Why: class resource maxima whose handbook text gives a formula (#35 audit). The class's own
 * resource ("Triumf", p.255) is not a sheet characteristic, so derive() needs its formula to
 * compute the maximum the resource strip, sidebar and battle view show and clamp to.
 * The resource belongs to the character while they own the ability that introduces it (the
 * handbook gives it through that ability, not the class page), so dropping the ability drops it.
 * Use in: derive.ts only. Keep out: UI, save writes, bonuses (`resourceMax` `classResource`
 * grants such as "Krzykacz" are added by derive on top of the base).
 * Checked (2026-12-05): every class page and class book. Only Wojownik's "Triumf" states a
 * formula for a class resource; Gniew (Furia) and the others are Energy replacements or path
 * resources with fixed or path-specific values.
 */
import type { Characteristic } from "@/types/enums";

export interface ClassResourceRule {
  /** Handbook ability that gives the resource. */
  abilityId: string;
  /** Display name (also what v1 saves typed into the "other" resource). */
  name: string;
  /** Handbook formula, verbatim, for the breakdown. */
  formula: string;
  /** Unfloored base value; derive floors base + bonuses once (whole-point convention). */
  base: (values: {
    stat: (stat: Characteristic) => number;
    level: number;
  }) => number;
}

export const CLASS_RESOURCE_RULES: readonly ClassResourceRule[] = [
  {
    // p.255 "Jego wartość to 1/5 CHA - 2 + 1/10 poziomu."
    abilityId: "ability:orez:triumf",
    name: "Triumf",
    formula: "1/5 CHA - 2 + 1/10 poziomu",
    base: ({ stat, level }) => stat("CHA") / 5 - 2 + level / 10,
  },
];
