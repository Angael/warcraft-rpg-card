import { type } from "arktype";

// Single skill entry
export const skillSchema = type({
  name: "string",
  characteristic: "string", // Which characteristic it's based on (e.g., "SIŁ", "ZRE")
  rank: "number>=0", // Skill rank/level
  bonus: "number", // Additional bonuses
  isAdvanced: "boolean", // Advanced skill or basic
  effect: "string",
  description: "string",
  category: '"basic"|"battle"|"advanced"',
});

export type Skill = typeof skillSchema.infer;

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

// Arrays
export type SkillsArray = Skill[];
export type TalentsArray = Talent[];

// Validators for arrays
export const validateSkillsArray = (data: unknown): data is SkillsArray => {
  if (!Array.isArray(data)) return false;
  return data.every((item) => {
    const result = skillSchema(item);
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
