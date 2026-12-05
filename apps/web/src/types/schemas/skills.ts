import { type } from "arktype";

// Persisted skill entry (metadata comes from skillReferenceData, not save file)
export const skillProgressSchema = type({
  rank: "number>=0",
  // Rank levels bought with PU (#35 decision 2); absent in older saves, which
  // the engine reads as the levels above the highest ledger grant.
  "boughtLevels?": "number[]",
});

export type SkillProgress = typeof skillProgressSchema.infer;
export type SkillsByKey = Record<string, SkillProgress>;

// Talent entry
export const talentSchema = type({
  name: "string",
  tier: "5|10|15|20|25", // Talent tier (Roman numerals V, X, XV, XX, XXV)
  description: "string",
  acquired: "boolean",
  puCost: "number>=1", // PU cost for this talent
  isFree: "boolean", // Free from race/class/spec; does not consume PU
  isPassive: "boolean", // Passive talent marker
});

export type Talent = typeof talentSchema.infer;

export type TalentsArray = Talent[];

// Validators
export const validateSkillsByKey = (data: unknown): data is SkillsByKey => {
  if (typeof data !== "object" || data === null || Array.isArray(data)) {
    return false;
  }
  return Object.values(data).every((item) => {
    const result = skillProgressSchema(item);
    return !(result instanceof type.errors);
  });
};

export const validateTalentsArray = (data: unknown): data is TalentsArray => {
  if (!Array.isArray(data)) return false;
  return data.every((item) => {
    const result = talentSchema(item);
    return !(result instanceof type.errors);
  });
};
