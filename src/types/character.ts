import { createDefaultSkillsByKey } from "@/lib/skillReferenceData";
import type {
  ClassCreationChoices,
  PathDecisionRecord,
  PendingPathDecision,
} from "@/types/classProgression";
import {
  type GrantLedger,
  createEmptyGrantLedger,
} from "@/types/grants/unified";
import {
  characteristicsSchema,
  combatStatsSchema,
  createDefaultAbilities,
  createDefaultCharacteristic,
  createDefaultCombatStats,
  createDefaultEquipment,
  createDefaultResources,
  resourcesSchema,
} from "@/types/schemas";
import type {
  Abilities,
  Equipment,
  SkillsByKey,
  Weapon,
} from "@/types/schemas";
import type {
  PendingTalentDecision,
  TalentDecisionRecord,
} from "@/types/talentProgression";
import { type } from "arktype";

// Experience tracking
export const experienceSchema = type({
  level: "number>=1",
  currentXP: "number>=0", // XP accumulated toward next level
  sessionRawXP: "number>=0", // Raw XP from current session (before coefficient)
});

export type Experience = typeof experienceSchema.infer;

// Physical attributes
export const physicalAttributesSchema = type({
  age: "number>=0",
  height: "string",
  weight: "string",
  size: "string", // Size category
  gender: "string",
  appearance: "string",
});

export type PhysicalAttributes = typeof physicalAttributesSchema.infer;

// Main character type
export interface Character {
  // Basic info
  name: string;
  raceId: string;
  originId: string;
  classId: string;
  classPathId: string;
  pathId: string;
  characterImageUrl: string;
  background: string;
  faithOrPatron: string;
  affiliation: string;
  profession: string;
  madness: string;
  phobias: string;
  manias: string;

  // Physical attributes
  physicalAttributes: PhysicalAttributes;

  // Experience & progression
  experience: Experience;

  // Core stats
  characteristics: typeof characteristicsSchema.infer;

  // Resources (health, energy, etc.)
  resources: typeof resourcesSchema.infer;

  // Combat
  combatStats: typeof combatStatsSchema.infer;
  weapons: Weapon[];

  // Skills & talents
  skills: SkillsByKey;
  skillChanceBonusesByKey: Record<string, number>;
  talentPointBonuses: {
    triumfBaseline: number;
    freeBasicPu: number;
  };

  // Equipment
  equipment: Equipment;

  // Abilities
  abilities: Abilities;
  // Why: canonical ownership ledger used for overlap-safe grants/rollback.
  grantLedger: GrantLedger;

  // Notes
  notes: string;

  // Creation state — false until character creation wizard is completed
  isCreated: boolean;

  // Read-only summary of class picks made during creation
  classCreationChoices: ClassCreationChoices;

  // Read-only history of resolved class-path decisions
  pathDecisionHistory: PathDecisionRecord[];

  // Pending unresolved path decisions (used by level-up flow)
  pendingPathDecisions: PendingPathDecision[];

  // Read-only history of resolved class talent decisions
  talentDecisionHistory: TalentDecisionRecord[];

  // Pending unresolved talent decisions (tier 5/10/15/20/25)
  pendingTalentDecisions: PendingTalentDecision[];
}

// Validation function for character
export const validateCharacter = (data: unknown): data is Character => {
  try {
    if (typeof data !== "object" || data === null) return false;
    const char = data as Record<string, unknown>;

    return (
      typeof char.name === "string" &&
      typeof char.raceId === "string" &&
      typeof char.originId === "string" &&
      typeof char.classId === "string" &&
      typeof char.classPathId === "string" &&
      typeof char.pathId === "string" &&
      typeof char.background === "string" &&
      typeof char.faithOrPatron === "string" &&
      typeof char.affiliation === "string" &&
      typeof char.profession === "string" &&
      typeof char.madness === "string" &&
      typeof char.phobias === "string" &&
      typeof char.manias === "string" &&
      typeof char.notes === "string"
    );
  } catch {
    return false;
  }
};

// For backward compatibility - just returns data or throws
export const characterSchema = (data: unknown): Character => {
  if (validateCharacter(data)) {
    return data as Character;
  }
  throw new Error("Invalid character data");
};

// Helper to create a default character
export const createDefaultCharacter = (): Character => ({
  name: "Nowy Bohater",
  raceId: "ludzie",
  originId: "",
  classId: "wojownik",
  classPathId: "",
  pathId: "",
  characterImageUrl: "",
  background: "",
  faithOrPatron: "",
  affiliation: "",
  profession: "",
  madness: "",
  phobias: "",
  manias: "",

  physicalAttributes: {
    age: 25,
    height: "180 cm",
    weight: "80 kg",
    size: "Średni",
    gender: "Mężczyzna",
    appearance: "",
  },

  experience: {
    level: 1,
    currentXP: 0,
    sessionRawXP: 0,
  },

  characteristics: {
    WS: createDefaultCharacteristic(),
    BS: createDefaultCharacteristic(),
    STR: createDefaultCharacteristic(),
    AGY: createDefaultCharacteristic(),
    STA: createDefaultCharacteristic(),
    INT: createDefaultCharacteristic(),
    SPT: createDefaultCharacteristic(),
    PER: createDefaultCharacteristic(),
    CHA: createDefaultCharacteristic(),
  },

  resources: {
    ...createDefaultResources(),
    energyName: "Gniew",
    energy: { current: 0, max: 10 },
  },

  combatStats: createDefaultCombatStats(),

  weapons: [],

  skills: createDefaultSkillsByKey(),
  skillChanceBonusesByKey: {},
  talentPointBonuses: {
    triumfBaseline: 0,
    freeBasicPu: 0,
  },

  equipment: createDefaultEquipment(),

  abilities: createDefaultAbilities(),
  grantLedger: createEmptyGrantLedger(),

  notes: "",

  isCreated: false,

  classCreationChoices: {
    chosenStat: "",
    chosenAbility: "",
    advancedSkillPackage: "",
    freePUBasic: 0,
  },

  pathDecisionHistory: [],

  pendingPathDecisions: [],

  talentDecisionHistory: [],

  pendingTalentDecisions: [],
});
