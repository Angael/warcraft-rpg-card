import type { UseRecords } from "@/domain/abilities/use/useStatus";
import { createId } from "@/lib/createId";
import { createDefaultSkillsByKey } from "@/lib/skillReferenceData";
import {
  type CharacterAlchemyState,
  createDefaultCharacterAlchemyState,
} from "@/types/alchemy";
import type {
  ClassCreationChoices,
  RaceCreationChoices,
} from "@/types/classProgression";
import type { Companion } from "@/types/companions";
import type { EngineModifier } from "@/types/modifiers";
import type { SaveMigrationInfo } from "@/types/saveMigration";
import {
  createDefaultAbilities,
  createDefaultCharacteristic,
  createDefaultCombatStats,
  createDefaultEquipment,
  createDefaultResources,
} from "@/types/schemas";
import type {
  Abilities,
  Characteristics,
  CombatStats,
  Equipment,
  GearItem,
  Resources,
  SkillsByKey,
} from "@/types/schemas";
import type {
  V1PathDecisionRecord,
  V1TalentDecisionRecord,
} from "@/types/v1Decisions";
import type { ExtraPu } from "@wrpg/campaign";

// Experience tracking
export interface Experience {
  level: number;
  currentXP: number; // XP accumulated toward next level
  sessionRawXP: number; // Raw XP from current session (before coefficient)
}

// Physical attributes
export interface PhysicalAttributes {
  age: number;
  height: string;
  weight: string;
  size: string; // Size category
  gender: string;
  appearance: string;
}

export interface CharacterNote {
  id: string;
  title: string;
  content: string;
  createdAt: string;
}

const isValidDateString = (value: string): boolean => {
  return !Number.isNaN(Date.parse(value));
};

export const createCharacterNote = (
  partial: Partial<CharacterNote>,
): CharacterNote => {
  const nowIso = new Date().toISOString();
  return {
    id:
      typeof partial.id === "string" && partial.id.trim().length > 0
        ? partial.id
        : createId(),
    title: typeof partial.title === "string" ? partial.title : "",
    content: typeof partial.content === "string" ? partial.content : "",
    createdAt:
      typeof partial.createdAt === "string" &&
      isValidDateString(partial.createdAt)
        ? partial.createdAt
        : nowIso,
  };
};

export const normalizeCharacterNotes = (value: unknown): CharacterNote[] => {
  if (typeof value === "string") {
    if (!value.trim()) return [];
    return [
      createCharacterNote({
        title: "Notatka",
        content: value,
      }),
    ];
  }

  if (!Array.isArray(value)) return [];

  const normalized = value
    .map((entry) => {
      if (!entry || typeof entry !== "object") return null;
      return createCharacterNote(entry as Partial<CharacterNote>);
    })
    .filter((entry): entry is CharacterNote => {
      if (!entry) return false;
      return Boolean(entry.title.trim() || entry.content.trim());
    });

  return normalized.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );
};

// Main character type
/**
 * Save format version (#35). v1: the whole character (saves before
 * versioning count as 1). v2: player inputs only (domain/save/saveV2.ts).
 * An in-memory character hydrated from a v2 save carries 2.
 */
export const CHARACTER_SCHEMA_VERSION = 2;
export const V1_SCHEMA_VERSION = 1;

export interface Character {
  schemaVersion: number;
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
  /** Punkty Szaleństwa (podręcznik s. 495): liczba ≥ 0, bez górnego limitu. */
  madness: number;
  phobias: string;
  manias: string;

  // Physical attributes
  physicalAttributes: PhysicalAttributes;

  // Experience & progression
  experience: Experience;
  /** PU from play: a potion, the GM's award, the player's own entries (domain/character/extraPu). */
  extraPu: ExtraPu[];

  // Core stats
  characteristics: Characteristics;

  // Resources (health, energy, etc.)
  resources: Resources;

  // Combat
  combatStats: CombatStats;

  /** Mounts, summoned creatures and pets. */
  companions: Companion[];
  /** The companion the character sits on. */
  riddenCompanionId: string | null;

  // Skills & talents
  skills: SkillsByKey;
  skillChanceBonusesByKey: Record<string, number>;
  talentPointBonuses: {
    triumfBaseline: number;
    freeBasicPu: number;
  };

  // Equipment
  /** Everything carried or worn, in the player's order. */
  gear: GearItem[];
  equipment: Equipment;

  // Abilities
  abilities: Abilities;
  /**
   * v1 bookkeeping for in-session undo of path/talent picks. Never saved
   * (save v2): after a load it is empty, and nothing derived reads it.
   */

  /** Manual edits as additive modifiers (#35 decision 1). Saved. */
  modifiers: EngineModifier[];
  /** Explicit custom skill grants kept from a v1 save (`v1:legacy-grant`). Saved. */
  customSkillRanks: Record<string, number>;
  /** Set once a v1 save was migrated: the report and the original v1 JSON. Saved. */
  migration?: SaveMigrationInfo;

  // Notes
  notes: CharacterNote[];
  scratchNotes: string;

  // Alchemy
  alchemy: CharacterAlchemyState;

  // Creation state — false until character creation wizard is completed
  isCreated: boolean;

  // Read-only summary of class picks made during creation
  classCreationChoices: ClassCreationChoices;

  // Legacy race picks, retained to read earlier saves.
  raceCreationChoices: RaceCreationChoices;

  /**
   * Handbook path options picked at path levels with a choice (`pathOption:…`). Levels without
   * a choice give all their options; open decisions are derived (domain/engine/progression.ts).
   */
  pathOptionIds: string[];
  /** Handbook talents picked, one per talent level (`talent:…`). */
  talentIds: string[];
  /** The one stance the player has activated, by handbook ability id. */
  activeStanceId?: string;
  /** When abilities were used and what is on now (domain/abilities/use/useStatus), by `OwnUse.key`. */
  uses?: UseRecords;
  /** What was done this turn, for the charges (domain/abilities/charges). Saved. */
  tally?: import("@/domain/abilities/charges/charges").TurnTally;
  /**
   * Creation, path and talent grant picks, stored by `choiceKey(entryId, choiceId)`.
   * Older saves can supply creation picks through the legacy summary fields.
   */
  grantChoices: Record<string, string>;
  /** Quest abilities: the player's counters and marks (domain/quests). Saved. */
  quests?: import("@/domain/quests/quests").QuestRecords;
  /** v1 decisions with no handbook counterpart, kept from the v3→v4 migration. Saved. */
  legacyDecisions?: import("@/domain/save/v1Decisions").UnmappedV1Decision[];

  /**
   * v1 records only (and saves v2/v3): decisions by v1 option id. The migrators map them to
   * `pathOptionIds`/`talentIds` (domain/save/v1Decisions.ts); nothing else reads them.
   */
  pathDecisionHistory?: V1PathDecisionRecord[];
  talentDecisionHistory?: V1TalentDecisionRecord[];
  pendingPathDecisions?: unknown[];
  pendingTalentDecisions?: unknown[];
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
      typeof char.madness === "number" &&
      typeof char.phobias === "string" &&
      typeof char.manias === "string" &&
      typeof char.scratchNotes === "string" &&
      Array.isArray(char.notes) &&
      char.notes.every(
        (note) =>
          note &&
          typeof note === "object" &&
          typeof (note as CharacterNote).id === "string" &&
          typeof (note as CharacterNote).title === "string" &&
          typeof (note as CharacterNote).content === "string" &&
          typeof (note as CharacterNote).createdAt === "string" &&
          isValidDateString((note as CharacterNote).createdAt),
      )
    );
  } catch {
    return false;
  }
};

// Helper to create a default character
export const createDefaultCharacter = (): Character => ({
  schemaVersion: CHARACTER_SCHEMA_VERSION,
  name: "Nowy Bohater",
  raceId: "race:ludzie",
  originId: "",
  classId: "class:wojownik",
  classPathId: "",
  pathId: "",
  characterImageUrl: "",
  background: "",
  faithOrPatron: "",
  affiliation: "",
  profession: "",
  madness: 0,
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
  extraPu: [],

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

  resources: createDefaultResources(),

  combatStats: createDefaultCombatStats(),

  companions: [],
  riddenCompanionId: null,

  skills: createDefaultSkillsByKey(),
  skillChanceBonusesByKey: {},
  talentPointBonuses: {
    triumfBaseline: 0,
    freeBasicPu: 0,
  },

  gear: [],
  equipment: createDefaultEquipment(),

  abilities: createDefaultAbilities(),
  modifiers: [],
  customSkillRanks: {},

  notes: [],
  scratchNotes: "",
  alchemy: createDefaultCharacterAlchemyState(),

  isCreated: false,

  raceCreationChoices: {},

  classCreationChoices: {
    chosenStat: "",
    chosenAbility: "",
    advancedSkillPackage: "",
    freePUBasic: 0,
  },

  pathOptionIds: [],

  talentIds: [],

  grantChoices: {},
});
