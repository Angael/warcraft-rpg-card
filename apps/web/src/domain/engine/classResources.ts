/**
 * Why: class resource maxima whose handbook text gives a formula (#35 audit). The class's own
 * resource ("Triumf", p.255) is not a sheet characteristic, so derive() needs its formula to
 * compute the maximum the resource strip, sidebar and battle view show and clamp to.
 * The resource belongs to the character while they own the ability that introduces it (the
 * handbook gives it through that ability, not the class page), so dropping the ability drops it.
 * Use in: derive.ts, extraPools.ts (names) and the save migration. Keep out: UI, save writes, bonuses (`resourceMax`
 * grants such as "Krzykacz" are added by derive on top of the base).
 * `key` is the resource's own field in the save, the sheet and the campaign, so a rule or an ability can name it.
 * Checked (2026-12-05): every class page and class book. Wojownik's "Triumf" and Rycerz
 * Śmierci's "Moc Runiczna" state a maximum of their own; Gniew (Furia) and the others are Energy
 * replacements or path resources with path-specific values.
 */
import type { Characteristic } from "@/types/enums";
import { RUNIC_ID } from "@wrpg/campaign";

/** Fields of the class resources the handbook gives a maximum. */
export type ClassResourceKey = "triumph" | "runicPower";

export interface ClassResourceRule {
  key: ClassResourceKey;
  /** Handbook ability that gives the resource. */
  abilityId: string;
  /** Display name (also what players of older saves typed into the one extra resource). */
  name: string;
  /** Handbook formula, verbatim, for the breakdown. */
  formula: string;
  /** Unfloored base value; derive floors base + bonuses once (whole-point convention). */
  base: (values: {
    stat: (stat: Characteristic) => number;
    level: number;
    owns: (abilityId: string) => boolean;
  }) => number;
}

export const CLASS_RESOURCE_RULES: readonly ClassResourceRule[] = [
  {
    // p.255 "Jego wartość to 1/5 CHA - 2 + 1/10 poziomu."
    key: "triumph",
    abilityId: "ability:orez:triumf",
    name: "Triumf",
    formula: "1/5 CHA - 2 + 1/10 poziomu",
    base: ({ stat, level }) => stat("CHA") / 5 - 2 + level / 10,
  },
  {
    // p.400 "Postać może mieć maksymalnie 6 punktów tego zasobu.", p.402 "o 4".
    key: "runicPower",
    abilityId: RUNIC_ID,
    name: "Moc Runiczna",
    formula: "6, z Runami Śmierci +4",
    base: ({ owns }) =>
      owns("ability:czarna_ksiega_smierci:runy_smierci") ? 10 : 6,
  },
];
