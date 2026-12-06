// Why: creation picks stored on the character (ids only; labels are derived at runtime).
// Path and talent picks are handbook ids on the character (`pathOptionIds`, `talentIds`).

/** Race ability picks made at creation (or later on the sheet), by id. */
export interface RaceCreationChoices {
  /** Zandalari "Kraina Bogów" Loa (see domain/character/zandalariLoa.ts). */
  zandalariLoa?: import("@/domain/character/zandalariLoaIds").ZandalariLoaId;
}

export interface ClassCreationChoices {
  chosenStat: string;
  chosenAbility: string;
  advancedSkillPackage: string;
  freePUBasic: number;
}
