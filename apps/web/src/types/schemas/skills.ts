// Persisted skill entry (metadata comes from skillReferenceData, not save file)
export interface SkillProgress {
  rank: number;
  // Rank levels bought with PU (#35 decision 2); absent in older saves, which
  // the engine reads as the levels above the highest ledger grant.
  boughtLevels?: number[];
}
export type SkillsByKey = Record<string, SkillProgress>;
