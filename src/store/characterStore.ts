import {
  calculateCharge,
  calculateInitiative,
  calculateMaxEnergy,
  calculateMaxHealth,
  calculateMaxStamina,
  calculateMovement,
  calculateRun,
  calculateSkillChance,
  calculateTotalArmor,
  getCharacteristicTotal,
} from "@/lib/calculations";
import { getSkillReferenceByName } from "@/lib/skillReferenceData";
import { getDefaultEnergyResourceNameForClass } from "@/lib/wowReferenceData";
import type {
  Character,
  Experience,
  PhysicalAttributes,
} from "@/types/character";
import { createDefaultCharacter, validateCharacter } from "@/types/character";
import type { Characteristic } from "@/types/enums";
import { SIZES, type Size } from "@/types/enums";
import type {
  Ability,
  ArmorPiece,
  CharacteristicValue,
  CombatStats,
  Item,
  PermanentBonus,
  Resource,
  Skill,
  Talent,
  Weapon,
} from "@/types/schemas";
import { create } from "zustand";

const STORAGE_KEY = "wow-rpg-character";
const FIXED_ARMOR_SLOTS = ["Głowa", "Tułów", "Ręce", "Nogi"] as const;

const normalizeSize = (size: string): Size => {
  if (SIZES.includes(size as Size)) {
    return size as Size;
  }
  return "Średni";
};

const normalizeResourceValue = (value: number): number => {
  return Math.max(0, Math.floor(value));
};

const normalizeWeaponValue = (weapon: Record<string, unknown>): Weapon => {
  const round1 = (value: number) => Math.round(value * 10) / 10;
  return {
    name: typeof weapon.name === "string" ? weapon.name : "",
    type:
      weapon.type === "melee" ||
      weapon.type === "ranged" ||
      weapon.type === "thrown" ||
      weapon.type === "other"
        ? weapon.type
        : "melee",
    damage: typeof weapon.damage === "string" ? weapon.damage : "",
    hitModifier:
      typeof weapon.hitModifier === "number" &&
      Number.isFinite(weapon.hitModifier)
        ? weapon.hitModifier
        : typeof weapon.hitBonus === "number" &&
            Number.isFinite(weapon.hitBonus)
          ? weapon.hitBonus
          : 0,
    count:
      typeof weapon.count === "number" && Number.isFinite(weapon.count)
        ? Math.max(0, Math.floor(weapon.count))
        : 1,
    weight:
      typeof weapon.weight === "number" && Number.isFinite(weapon.weight)
        ? Math.max(0, round1(weapon.weight))
        : 1,
    notes: typeof weapon.notes === "string" ? weapon.notes : "",
  };
};

const applyDerivedFields = (character: Character): Character => {
  const sta = getCharacteristicTotal(character.characteristics, "STA");
  const spt = getCharacteristicTotal(character.characteristics, "SPT");
  const agy = getCharacteristicTotal(character.characteristics, "AGY");
  const level = character.experience.level;
  const size = normalizeSize(character.physicalAttributes.size);

  return {
    ...character,
    resources: {
      ...character.resources,
      health: {
        ...character.resources.health,
        current: normalizeResourceValue(character.resources.health.current),
        max: normalizeResourceValue(calculateMaxHealth(sta, level, size)),
      },
      energy: {
        ...character.resources.energy,
        current: normalizeResourceValue(character.resources.energy.current),
        max: normalizeResourceValue(calculateMaxEnergy(spt, level)),
      },
      stamina: {
        ...character.resources.stamina,
        current: normalizeResourceValue(character.resources.stamina.current),
        max: normalizeResourceValue(calculateMaxStamina(sta)),
      },
      energyName:
        character.resources.energyName?.trim() ||
        getDefaultEnergyResourceNameForClass(character.class),
      other: character.resources.other ?? { name: "", current: 10, max: 10 },
    },
    combatStats: {
      ...character.combatStats,
      movement: calculateMovement(agy),
      charge: calculateCharge(agy),
      run: calculateRun(agy),
    },
  };
};

const toPersistedCharacter = (character: Character) => {
  const { movement, charge, run, ...combatStats } = character.combatStats;

  return {
    ...character,
    resources: {
      ...character.resources,
      health: { current: character.resources.health.current },
      energy: { current: character.resources.energy.current },
      stamina: { current: character.resources.stamina.current },
    },
    combatStats,
  };
};

// Load from localStorage
const loadFromStorage = (): Character => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      if (parsed && typeof parsed === "object") {
        // Migrate: add missing basic info and lore fields
        if (parsed.path === undefined) {
          parsed.path = "";
        }
        if (parsed.origin === undefined) {
          parsed.origin = "";
        }
        if (parsed.faithOrPatron === undefined) {
          parsed.faithOrPatron = "";
        }
        if (parsed.affiliation === undefined) {
          parsed.affiliation = "";
        }
        if (parsed.profession === undefined) {
          parsed.profession = "";
        }
        if (parsed.madness === undefined) {
          parsed.madness = "";
        }
        if (parsed.phobias === undefined) {
          parsed.phobias = "";
        }
        if (parsed.manias === undefined) {
          parsed.manias = "";
        }
        if (parsed.resources && parsed.resources.other === undefined) {
          parsed.resources.other = { name: "", current: 10, max: 10 };
        }
        if (
          parsed.resources &&
          (typeof parsed.resources.preparationPoints !== "number" ||
            !Number.isFinite(parsed.resources.preparationPoints))
        ) {
          parsed.resources.preparationPoints = 1.5;
        }
        if (
          parsed.resources &&
          (typeof parsed.resources.destinyPoints !== "number" ||
            !Number.isFinite(parsed.resources.destinyPoints))
        ) {
          parsed.resources.destinyPoints = 3;
        }
        if (
          parsed.resources &&
          (typeof parsed.resources.energyName !== "string" ||
            parsed.resources.energyName.trim() === "")
        ) {
          parsed.resources.energyName = getDefaultEnergyResourceNameForClass(
            typeof parsed.class === "string" ? parsed.class : "",
          );
        }
        if (parsed.equipment && parsed.equipment.inventoryNotes === undefined) {
          parsed.equipment.inventoryNotes = "";
        }
        if (parsed.equipment && Array.isArray(parsed.equipment.armor)) {
          const bySlot = new Map<string, Record<string, unknown>>();
          for (const piece of parsed.equipment.armor as Array<
            Record<string, unknown>
          >) {
            if (
              piece &&
              typeof piece.slot === "string" &&
              !bySlot.has(piece.slot)
            ) {
              bySlot.set(piece.slot, piece);
            }
          }
          parsed.equipment.armor = FIXED_ARMOR_SLOTS.map((slot) => {
            const piece = bySlot.get(slot);
            return {
              slot,
              name: typeof piece?.name === "string" ? piece.name : "",
              armorValue:
                typeof piece?.armorValue === "number" &&
                Number.isFinite(piece.armorValue)
                  ? Math.max(0, piece.armorValue)
                  : 0,
              weight:
                typeof piece?.weight === "number" &&
                Number.isFinite(piece.weight)
                  ? Math.max(0, piece.weight)
                  : 0,
              notes: typeof piece?.notes === "string" ? piece.notes : "",
            };
          });
        }
        if (
          parsed.abilities &&
          typeof parsed.abilities === "object" &&
          Array.isArray(parsed.abilities.abilities)
        ) {
          parsed.abilities.abilities = parsed.abilities.abilities.map(
            (ability: Record<string, unknown>) => ({
              name: typeof ability.name === "string" ? ability.name : "",
              description:
                typeof ability.description === "string"
                  ? ability.description
                  : "",
              isPassive: Boolean(ability.isPassive),
              puCost:
                typeof ability.puCost === "number" &&
                Number.isFinite(ability.puCost)
                  ? Math.max(0, Math.floor(ability.puCost))
                  : 0,
              hasHelperNote: Boolean(ability.hasHelperNote),
              helperNote:
                typeof ability.helperNote === "string"
                  ? ability.helperNote
                  : "",
            }),
          );
        }
        if (Array.isArray(parsed.talents)) {
          parsed.talents = parsed.talents.map(
            (talent: Record<string, unknown>) => ({
              ...talent,
              puCost:
                typeof talent.puCost === "number" &&
                Number.isFinite(talent.puCost)
                  ? Math.max(1, Math.floor(talent.puCost))
                  : Math.max(
                      1,
                      Math.floor(
                        typeof talent.tier === "number" ? talent.tier / 5 : 1,
                      ),
                    ),
              isFree: Boolean(talent.isFree),
              isPassive: Boolean(talent.isPassive),
            }),
          );
        }
        if (Array.isArray(parsed.weapons)) {
          parsed.weapons = parsed.weapons.map(
            (weapon: Record<string, unknown>) => normalizeWeaponValue(weapon),
          );
        }
        if (Array.isArray(parsed.skills)) {
          parsed.skills = parsed.skills.map(
            (skill: Record<string, unknown>) => {
              const name = typeof skill.name === "string" ? skill.name : "";
              const reference = getSkillReferenceByName(name);
              const category =
                typeof skill.category === "string" &&
                (skill.category === "basic" ||
                  skill.category === "battle" ||
                  skill.category === "advanced")
                  ? skill.category
                  : (reference?.category ?? "basic");
              return {
                name,
                characteristic:
                  typeof skill.characteristic === "string"
                    ? skill.characteristic
                    : (reference?.characteristics.join("/") ?? ""),
                rank:
                  typeof skill.rank === "number" && Number.isFinite(skill.rank)
                    ? Math.max(0, Math.floor(skill.rank))
                    : 0,
                bonus:
                  typeof skill.bonus === "number" &&
                  Number.isFinite(skill.bonus)
                    ? skill.bonus
                    : 0,
                isAdvanced:
                  typeof skill.isAdvanced === "boolean"
                    ? skill.isAdvanced
                    : category === "battle",
                effect: typeof skill.effect === "string" ? skill.effect : "",
                description:
                  typeof skill.description === "string"
                    ? skill.description
                    : (reference?.description ?? ""),
                category,
              };
            },
          );
        }
      }
      // Check if characteristics have the new keys (migration from old format)
      if (parsed?.characteristics && !parsed.characteristics.WS) {
        console.warn("Old characteristic format detected, resetting character");
        return createDefaultCharacter();
      }
      if (validateCharacter(parsed)) {
        // Migrate: add missing experience fields
        if (parsed.experience && parsed.experience.sessionRawXP === undefined) {
          parsed.experience.sessionRawXP = 0;
        }
        if (parsed.experience && parsed.experience.spentPU === undefined) {
          parsed.experience.spentPU = 0;
        }
        if (parsed.experience && parsed.experience.spentBasicPU === undefined) {
          parsed.experience.spentBasicPU = 0;
        }
        return applyDerivedFields(parsed as Character);
      } else {
        console.warn("Invalid stored character, using default");
        return createDefaultCharacter();
      }
    }
  } catch (error) {
    console.error("Error loading character from storage:", error);
  }
  return createDefaultCharacter();
};

// Save to localStorage (synchronous, for export/reset)
const saveToStorage = (character: Character) => {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(toPersistedCharacter(character)),
    );
  } catch (error) {
    console.error("Error saving character to storage:", error);
  }
};

// Debounced save to localStorage (for auto-save during edits)
let saveTimeout: number | null = null;
let savedTimeout: number | null = null;

// Will be set by the store after creation
let setSaveStatus: ((status: "idle" | "saving" | "saved") => void) | null =
  null;

const debouncedSaveToStorage = (character: Character) => {
  setSaveStatus?.("saving");
  if (saveTimeout) {
    clearTimeout(saveTimeout);
  }
  if (savedTimeout) {
    clearTimeout(savedTimeout);
  }
  saveTimeout = setTimeout(() => {
    saveToStorage(character);
    setSaveStatus?.("saved");
    savedTimeout = setTimeout(() => {
      setSaveStatus?.("idle");
    }, 1500);
  }, 500);
};

interface CharacterState {
  character: Character;
  saveStatus: "idle" | "saving" | "saved";

  // Basic updates
  updateBasicInfo: (
    updates: Partial<
      Pick<
        Character,
        | "name"
        | "race"
        | "origin"
        | "class"
        | "path"
        | "background"
        | "faithOrPatron"
        | "affiliation"
        | "profession"
        | "madness"
        | "phobias"
        | "manias"
        | "notes"
      >
    >,
  ) => void;
  updatePhysicalAttributes: (updates: Partial<PhysicalAttributes>) => void;
  updateExperience: (updates: Partial<Experience>) => void;

  // Characteristics
  updateCharacteristic: (
    char: Characteristic,
    updates: Partial<CharacteristicValue>,
  ) => void;
  getCharacteristicTotal: (char: Characteristic) => number;

  // Resources
  updateResource: (
    resource: "health" | "energy" | "stamina",
    updates: Partial<Resource>,
  ) => void;
  updatePreparationPoints: (points: number) => void;
  updateDestinyPoints: (points: number) => void;
  updateOtherResource: (
    updates: Partial<{ name: string; current: number; max: number }>,
  ) => void;
  updateEnergyResourceName: (name: string) => void;
  recalculateResources: () => void; // Recalculate max health, energy based on stats

  // Combat
  updateCombatStats: (updates: Partial<CombatStats>) => void;
  addWeapon: (weapon: Weapon) => void;
  updateWeapon: (index: number, weapon: Weapon) => void;
  removeWeapon: (index: number) => void;
  getTotalArmor: () => number;
  getInitiative: () => number;

  // Skills
  addSkill: (skill: Skill) => void;
  updateSkill: (index: number, skill: Skill) => void;
  removeSkill: (index: number) => void;
  getSkillChance: (index: number) => number;

  // Talents
  addTalent: (talent: Talent) => void;
  updateTalent: (index: number, talent: Talent) => void;
  removeTalent: (index: number) => void;

  // Equipment
  addArmor: (armor: ArmorPiece) => void;
  updateArmor: (index: number, armor: ArmorPiece) => void;
  removeArmor: (index: number) => void;
  addItem: (item: Item) => void;
  updateItem: (index: number, item: Item) => void;
  removeItem: (index: number) => void;
  updateCurrency: (
    currency: Partial<{ gold: number; silver: number; copper: number }>,
  ) => void;
  updateInventoryNotes: (notes: string) => void;

  // Abilities
  addAbility: (ability: Ability) => void;
  updateAbility: (index: number, ability: Ability) => void;
  removeAbility: (index: number) => void;
  addPermanentBonus: (bonus: PermanentBonus) => void;
  updatePermanentBonus: (index: number, bonus: PermanentBonus) => void;
  removePermanentBonus: (index: number) => void;

  // Data management
  exportJSON: () => string;
  importJSON: (json: string) => { success: boolean; error?: string };
  resetCharacter: () => void;
}

export const useCharacterStore = create<CharacterState>((set, get) => {
  // Wire up the save status setter
  setSaveStatus = (status) => set({ saveStatus: status });

  return {
    character: loadFromStorage(),
    saveStatus: "idle" as const,

    // Basic info
    updateBasicInfo: (updates) =>
      set((state) => {
        const newCharacter = { ...state.character, ...updates };

        if (updates.class !== undefined) {
          const nextEnergyName = getDefaultEnergyResourceNameForClass(
            updates.class,
          );
          const wasGniew =
            state.character.resources.energyName.toLocaleLowerCase("pl-PL") ===
            "gniew";
          const willBeGniew =
            nextEnergyName.toLocaleLowerCase("pl-PL") === "gniew";

          newCharacter.resources = {
            ...newCharacter.resources,
            energyName: nextEnergyName,
            energy: {
              ...newCharacter.resources.energy,
              current: willBeGniew
                ? 0
                : wasGniew
                  ? newCharacter.resources.energy.max
                  : newCharacter.resources.energy.current,
            },
          };
        }

        debouncedSaveToStorage(newCharacter);
        return { character: newCharacter };
      }),

    updatePhysicalAttributes: (updates) =>
      set((state) => {
        const newCharacter = {
          ...state.character,
          physicalAttributes: {
            ...state.character.physicalAttributes,
            ...updates,
          },
        };

        // Recalculate health if size changed
        if (updates.size !== undefined) {
          const sta = getCharacteristicTotal(
            newCharacter.characteristics,
            "STA",
          );
          const level = newCharacter.experience.level;
          const size = newCharacter.physicalAttributes.size as
            | "Mały"
            | "Średni"
            | "Duży";
          newCharacter.resources.health.max = normalizeResourceValue(
            calculateMaxHealth(sta, level, size),
          );
        }

        debouncedSaveToStorage(newCharacter);
        return { character: newCharacter };
      }),

    updateExperience: (updates) =>
      set((state) => {
        const newCharacter = {
          ...state.character,
          experience: { ...state.character.experience, ...updates },
        };

        // Recalculate resources if level changed
        if (updates.level !== undefined) {
          const sta = getCharacteristicTotal(
            newCharacter.characteristics,
            "STA",
          );
          const spt = getCharacteristicTotal(
            newCharacter.characteristics,
            "SPT",
          );
          const level = newCharacter.experience.level;
          const size = newCharacter.physicalAttributes.size as
            | "Mały"
            | "Średni"
            | "Duży";

          newCharacter.resources.health.max = normalizeResourceValue(
            calculateMaxHealth(sta, level, size),
          );
          newCharacter.resources.energy.max = normalizeResourceValue(
            calculateMaxEnergy(spt, level),
          );
        }

        debouncedSaveToStorage(newCharacter);
        return { character: newCharacter };
      }),

    // Characteristics
    updateCharacteristic: (char, updates) =>
      set((state) => {
        const newCharacter = {
          ...state.character,
          characteristics: {
            ...state.character.characteristics,
            [char]: { ...state.character.characteristics[char], ...updates },
          },
        };

        // Recalculate resources if STA or SPT changed
        if (char === "STA" || char === "SPT") {
          const sta = getCharacteristicTotal(
            newCharacter.characteristics,
            "STA",
          );
          const spt = getCharacteristicTotal(
            newCharacter.characteristics,
            "SPT",
          );
          const level = newCharacter.experience.level;
          const size = newCharacter.physicalAttributes.size as
            | "Mały"
            | "Średni"
            | "Duży";

          if (char === "STA") {
            newCharacter.resources.health.max = normalizeResourceValue(
              calculateMaxHealth(sta, level, size),
            );
            newCharacter.resources.stamina.max = normalizeResourceValue(
              calculateMaxStamina(sta),
            );
          }
          if (char === "SPT") {
            newCharacter.resources.energy.max = normalizeResourceValue(
              calculateMaxEnergy(spt, level),
            );
          }
        }

        // Recalculate movement if AGY changed
        if (char === "AGY") {
          const agy = getCharacteristicTotal(
            newCharacter.characteristics,
            "AGY",
          );
          newCharacter.combatStats.movement = calculateMovement(agy);
          newCharacter.combatStats.charge = calculateCharge(agy);
          newCharacter.combatStats.run = calculateRun(agy);
        }

        debouncedSaveToStorage(newCharacter);
        return { character: newCharacter };
      }),

    getCharacteristicTotal: (char) => {
      const { character } = get();
      return getCharacteristicTotal(character.characteristics, char);
    },

    // Resources
    updateResource: (resource, updates) =>
      set((state) => {
        const normalizedUpdates: Partial<Resource> = { ...updates };
        if (updates.current !== undefined) {
          normalizedUpdates.current = normalizeResourceValue(updates.current);
        }
        if (updates.max !== undefined) {
          normalizedUpdates.max = normalizeResourceValue(updates.max);
        }
        const newCharacter = {
          ...state.character,
          resources: {
            ...state.character.resources,
            [resource]: {
              ...state.character.resources[resource],
              ...normalizedUpdates,
            },
          },
        };
        debouncedSaveToStorage(newCharacter);
        return { character: newCharacter };
      }),

    updatePreparationPoints: (points) =>
      set((state) => {
        const newCharacter = {
          ...state.character,
          resources: {
            ...state.character.resources,
            preparationPoints: points,
          },
        };
        debouncedSaveToStorage(newCharacter);
        return { character: newCharacter };
      }),

    updateDestinyPoints: (points) =>
      set((state) => {
        const newCharacter = {
          ...state.character,
          resources: { ...state.character.resources, destinyPoints: points },
        };
        debouncedSaveToStorage(newCharacter);
        return { character: newCharacter };
      }),

    updateOtherResource: (updates) =>
      set((state) => {
        const newCharacter = {
          ...state.character,
          resources: {
            ...state.character.resources,
            other: { ...state.character.resources.other, ...updates },
          },
        };
        debouncedSaveToStorage(newCharacter);
        return { character: newCharacter };
      }),

    updateEnergyResourceName: (name) =>
      set((state) => {
        const trimmedName = name.trim();
        const nextName = trimmedName.length > 0 ? trimmedName : "Energia";
        const shouldResetCurrentToZero =
          nextName.toLocaleLowerCase("pl-PL") === "gniew";
        const newCharacter = {
          ...state.character,
          resources: {
            ...state.character.resources,
            energyName: nextName,
            energy: {
              ...state.character.resources.energy,
              current: shouldResetCurrentToZero
                ? 0
                : state.character.resources.energy.current,
            },
          },
        };
        debouncedSaveToStorage(newCharacter);
        return { character: newCharacter };
      }),

    recalculateResources: () =>
      set((state) => {
        const { character } = state;
        const sta = getCharacteristicTotal(character.characteristics, "STA");
        const spt = getCharacteristicTotal(character.characteristics, "SPT");
        const level = character.experience.level;
        const size = character.physicalAttributes.size as
          | "Mały"
          | "Średni"
          | "Duży";

        const newCharacter = {
          ...character,
          resources: {
            ...character.resources,
            health: {
              ...character.resources.health,
              max: normalizeResourceValue(calculateMaxHealth(sta, level, size)),
            },
            energy: {
              ...character.resources.energy,
              max: normalizeResourceValue(calculateMaxEnergy(spt, level)),
            },
            stamina: {
              ...character.resources.stamina,
              max: normalizeResourceValue(calculateMaxStamina(sta)),
            },
          },
        };

        debouncedSaveToStorage(newCharacter);
        return { character: newCharacter };
      }),

    // Combat
    updateCombatStats: (updates) =>
      set((state) => {
        const newCharacter = {
          ...state.character,
          combatStats: { ...state.character.combatStats, ...updates },
        };

        // Auto-calculate movement ranges if AGY changed
        if (updates.movement === undefined) {
          const agy = getCharacteristicTotal(
            newCharacter.characteristics,
            "AGY",
          );
          newCharacter.combatStats.movement = calculateMovement(agy);
          newCharacter.combatStats.charge = calculateCharge(agy);
          newCharacter.combatStats.run = calculateRun(agy);
        }

        debouncedSaveToStorage(newCharacter);
        return { character: newCharacter };
      }),

    addWeapon: (weapon) =>
      set((state) => {
        const newCharacter = {
          ...state.character,
          weapons: [...state.character.weapons, weapon],
        };
        debouncedSaveToStorage(newCharacter);
        return { character: newCharacter };
      }),

    updateWeapon: (index, weapon) =>
      set((state) => {
        const newWeapons = [...state.character.weapons];
        newWeapons[index] = weapon;
        const newCharacter = { ...state.character, weapons: newWeapons };
        debouncedSaveToStorage(newCharacter);
        return { character: newCharacter };
      }),

    removeWeapon: (index) =>
      set((state) => {
        const newCharacter = {
          ...state.character,
          weapons: state.character.weapons.filter(
            (_: Weapon, i: number) => i !== index,
          ),
        };
        debouncedSaveToStorage(newCharacter);
        return { character: newCharacter };
      }),

    getTotalArmor: () => {
      const { character } = get();
      return calculateTotalArmor(
        character.combatStats.baseArmor,
        character.combatStats.armorBonus,
        character.combatStats.shieldBonus,
      );
    },

    getInitiative: () => {
      const { character } = get();
      const agy = getCharacteristicTotal(character.characteristics, "AGY");
      return calculateInitiative(agy, character.combatStats.initiative);
    },

    // Skills
    addSkill: (skill) =>
      set((state) => {
        const newCharacter = {
          ...state.character,
          skills: [...state.character.skills, skill],
        };
        debouncedSaveToStorage(newCharacter);
        return { character: newCharacter };
      }),

    updateSkill: (index, skill) =>
      set((state) => {
        const newSkills = [...state.character.skills];
        newSkills[index] = skill;
        const newCharacter = { ...state.character, skills: newSkills };
        debouncedSaveToStorage(newCharacter);
        return { character: newCharacter };
      }),

    removeSkill: (index) =>
      set((state) => {
        const newCharacter = {
          ...state.character,
          skills: state.character.skills.filter(
            (_: Skill, i: number) => i !== index,
          ),
        };
        debouncedSaveToStorage(newCharacter);
        return { character: newCharacter };
      }),

    getSkillChance: (index) => {
      const { character } = get();
      const skill = character.skills[index];
      if (!skill) return 0;

      const charValue = getCharacteristicTotal(
        character.characteristics,
        skill.characteristic as Characteristic,
      );
      return calculateSkillChance(
        charValue,
        skill.category === "battle",
        skill.rank + skill.bonus,
      );
    },

    // Talents
    addTalent: (talent) =>
      set((state) => {
        const newCharacter = {
          ...state.character,
          talents: [...state.character.talents, talent],
        };
        debouncedSaveToStorage(newCharacter);
        return { character: newCharacter };
      }),

    updateTalent: (index, talent) =>
      set((state) => {
        const newTalents = [...state.character.talents];
        newTalents[index] = talent;
        const newCharacter = { ...state.character, talents: newTalents };
        debouncedSaveToStorage(newCharacter);
        return { character: newCharacter };
      }),

    removeTalent: (index) =>
      set((state) => {
        const newCharacter = {
          ...state.character,
          talents: state.character.talents.filter(
            (_: Talent, i: number) => i !== index,
          ),
        };
        debouncedSaveToStorage(newCharacter);
        return { character: newCharacter };
      }),

    // Equipment
    addArmor: (armor) =>
      set((state) => {
        const newCharacter = {
          ...state.character,
          equipment: {
            ...state.character.equipment,
            armor: [...state.character.equipment.armor, armor],
          },
        };
        debouncedSaveToStorage(newCharacter);
        return { character: newCharacter };
      }),

    updateArmor: (index, armor) =>
      set((state) => {
        const newArmor = [...state.character.equipment.armor];
        newArmor[index] = armor;
        const newCharacter = {
          ...state.character,
          equipment: { ...state.character.equipment, armor: newArmor },
        };
        debouncedSaveToStorage(newCharacter);
        return { character: newCharacter };
      }),

    removeArmor: (index) =>
      set((state) => {
        const newCharacter = {
          ...state.character,
          equipment: {
            ...state.character.equipment,
            armor: state.character.equipment.armor.filter(
              (_: ArmorPiece, i: number) => i !== index,
            ),
          },
        };
        debouncedSaveToStorage(newCharacter);
        return { character: newCharacter };
      }),

    addItem: (item) =>
      set((state) => {
        const newCharacter = {
          ...state.character,
          equipment: {
            ...state.character.equipment,
            items: [...state.character.equipment.items, item],
          },
        };
        debouncedSaveToStorage(newCharacter);
        return { character: newCharacter };
      }),

    updateItem: (index, item) =>
      set((state) => {
        const newItems = [...state.character.equipment.items];
        newItems[index] = item;
        const newCharacter = {
          ...state.character,
          equipment: { ...state.character.equipment, items: newItems },
        };
        debouncedSaveToStorage(newCharacter);
        return { character: newCharacter };
      }),

    removeItem: (index) =>
      set((state) => {
        const newCharacter = {
          ...state.character,
          equipment: {
            ...state.character.equipment,
            items: state.character.equipment.items.filter(
              (_: Item, i: number) => i !== index,
            ),
          },
        };
        debouncedSaveToStorage(newCharacter);
        return { character: newCharacter };
      }),

    updateCurrency: (currency) =>
      set((state) => {
        const newCharacter = {
          ...state.character,
          equipment: {
            ...state.character.equipment,
            currency: { ...state.character.equipment.currency, ...currency },
          },
        };
        debouncedSaveToStorage(newCharacter);
        return { character: newCharacter };
      }),

    updateInventoryNotes: (notes) =>
      set((state) => {
        const newCharacter = {
          ...state.character,
          equipment: { ...state.character.equipment, inventoryNotes: notes },
        };
        debouncedSaveToStorage(newCharacter);
        return { character: newCharacter };
      }),

    // Abilities
    addAbility: (ability) =>
      set((state) => {
        const newCharacter = {
          ...state.character,
          abilities: {
            ...state.character.abilities,
            abilities: [...state.character.abilities.abilities, ability],
          },
        };
        debouncedSaveToStorage(newCharacter);
        return { character: newCharacter };
      }),

    updateAbility: (index, ability) =>
      set((state) => {
        const newAbilities = [...state.character.abilities.abilities];
        newAbilities[index] = ability;
        const newCharacter = {
          ...state.character,
          abilities: { ...state.character.abilities, abilities: newAbilities },
        };
        debouncedSaveToStorage(newCharacter);
        return { character: newCharacter };
      }),

    removeAbility: (index) =>
      set((state) => {
        const newCharacter = {
          ...state.character,
          abilities: {
            ...state.character.abilities,
            abilities: state.character.abilities.abilities.filter(
              (_: Ability, i: number) => i !== index,
            ),
          },
        };
        debouncedSaveToStorage(newCharacter);
        return { character: newCharacter };
      }),

    addPermanentBonus: (bonus) =>
      set((state) => {
        const newCharacter = {
          ...state.character,
          abilities: {
            ...state.character.abilities,
            permanentBonuses: [
              ...state.character.abilities.permanentBonuses,
              bonus,
            ],
          },
        };
        debouncedSaveToStorage(newCharacter);
        return { character: newCharacter };
      }),

    updatePermanentBonus: (index, bonus) =>
      set((state) => {
        const newBonuses = [...state.character.abilities.permanentBonuses];
        newBonuses[index] = bonus;
        const newCharacter = {
          ...state.character,
          abilities: {
            ...state.character.abilities,
            permanentBonuses: newBonuses,
          },
        };
        debouncedSaveToStorage(newCharacter);
        return { character: newCharacter };
      }),

    removePermanentBonus: (index) =>
      set((state) => {
        const newCharacter = {
          ...state.character,
          abilities: {
            ...state.character.abilities,
            permanentBonuses: state.character.abilities.permanentBonuses.filter(
              (_: PermanentBonus, i: number) => i !== index,
            ),
          },
        };
        debouncedSaveToStorage(newCharacter);
        return { character: newCharacter };
      }),

    // Data management
    exportJSON: () => {
      const { character } = get();
      return JSON.stringify(toPersistedCharacter(character), null, 2);
    },

    importJSON: (json) => {
      try {
        const parsed = JSON.parse(json);
        if (
          parsed &&
          typeof parsed === "object" &&
          parsed.origin === undefined
        ) {
          parsed.origin = "";
        }
        if (parsed && typeof parsed === "object" && parsed.equipment) {
          if (
            typeof parsed.equipment === "object" &&
            parsed.equipment.inventoryNotes === undefined
          ) {
            parsed.equipment.inventoryNotes = "";
          }
          if (
            typeof parsed.equipment === "object" &&
            Array.isArray(parsed.equipment.armor)
          ) {
            const bySlot = new Map<string, Record<string, unknown>>();
            for (const piece of parsed.equipment.armor as Array<
              Record<string, unknown>
            >) {
              if (
                piece &&
                typeof piece.slot === "string" &&
                !bySlot.has(piece.slot)
              ) {
                bySlot.set(piece.slot, piece);
              }
            }
            parsed.equipment.armor = FIXED_ARMOR_SLOTS.map((slot) => {
              const piece = bySlot.get(slot);
              return {
                slot,
                name: typeof piece?.name === "string" ? piece.name : "",
                armorValue:
                  typeof piece?.armorValue === "number" &&
                  Number.isFinite(piece.armorValue)
                    ? Math.max(0, piece.armorValue)
                    : 0,
                weight:
                  typeof piece?.weight === "number" &&
                  Number.isFinite(piece.weight)
                    ? Math.max(0, piece.weight)
                    : 0,
                notes: typeof piece?.notes === "string" ? piece.notes : "",
              };
            });
          }
        }
        if (
          parsed &&
          typeof parsed === "object" &&
          parsed.abilities &&
          typeof parsed.abilities === "object" &&
          Array.isArray(parsed.abilities.abilities)
        ) {
          parsed.abilities.abilities = parsed.abilities.abilities.map(
            (ability: Record<string, unknown>) => ({
              name: typeof ability.name === "string" ? ability.name : "",
              description:
                typeof ability.description === "string"
                  ? ability.description
                  : "",
              isPassive: Boolean(ability.isPassive),
              puCost:
                typeof ability.puCost === "number" &&
                Number.isFinite(ability.puCost)
                  ? Math.max(0, Math.floor(ability.puCost))
                  : 0,
              hasHelperNote: Boolean(ability.hasHelperNote),
              helperNote:
                typeof ability.helperNote === "string"
                  ? ability.helperNote
                  : "",
            }),
          );
        }
        if (
          parsed &&
          typeof parsed === "object" &&
          Array.isArray(parsed.talents)
        ) {
          parsed.talents = parsed.talents.map(
            (talent: Record<string, unknown>) => ({
              ...talent,
              puCost:
                typeof talent.puCost === "number" &&
                Number.isFinite(talent.puCost)
                  ? Math.max(1, Math.floor(talent.puCost))
                  : Math.max(
                      1,
                      Math.floor(
                        typeof talent.tier === "number" ? talent.tier / 5 : 1,
                      ),
                    ),
              isFree: Boolean(talent.isFree),
              isPassive: Boolean(talent.isPassive),
            }),
          );
        }
        if (
          parsed &&
          typeof parsed === "object" &&
          Array.isArray(parsed.weapons)
        ) {
          parsed.weapons = parsed.weapons.map(
            (weapon: Record<string, unknown>) => normalizeWeaponValue(weapon),
          );
        }
        if (
          parsed &&
          typeof parsed === "object" &&
          parsed.resources &&
          typeof parsed.resources === "object"
        ) {
          if (
            typeof parsed.resources.preparationPoints !== "number" ||
            !Number.isFinite(parsed.resources.preparationPoints)
          ) {
            parsed.resources.preparationPoints = 1.5;
          }
          if (
            typeof parsed.resources.destinyPoints !== "number" ||
            !Number.isFinite(parsed.resources.destinyPoints)
          ) {
            parsed.resources.destinyPoints = 3;
          }
        }
        if (
          parsed &&
          typeof parsed === "object" &&
          Array.isArray(parsed.skills)
        ) {
          parsed.skills = parsed.skills.map(
            (skill: Record<string, unknown>) => {
              const name = typeof skill.name === "string" ? skill.name : "";
              const reference = getSkillReferenceByName(name);
              const category =
                typeof skill.category === "string" &&
                (skill.category === "basic" ||
                  skill.category === "battle" ||
                  skill.category === "advanced")
                  ? skill.category
                  : (reference?.category ?? "basic");
              return {
                name,
                characteristic:
                  typeof skill.characteristic === "string"
                    ? skill.characteristic
                    : (reference?.characteristics.join("/") ?? ""),
                rank:
                  typeof skill.rank === "number" && Number.isFinite(skill.rank)
                    ? Math.max(0, Math.floor(skill.rank))
                    : 0,
                bonus:
                  typeof skill.bonus === "number" &&
                  Number.isFinite(skill.bonus)
                    ? skill.bonus
                    : 0,
                isAdvanced:
                  typeof skill.isAdvanced === "boolean"
                    ? skill.isAdvanced
                    : category === "battle",
                effect: typeof skill.effect === "string" ? skill.effect : "",
                description:
                  typeof skill.description === "string"
                    ? skill.description
                    : (reference?.description ?? ""),
                category,
              };
            },
          );
        }

        if (!validateCharacter(parsed)) {
          return { success: false, error: "Invalid character data" };
        }

        const importedCharacter = applyDerivedFields(parsed as Character);
        set({ character: importedCharacter });
        saveToStorage(importedCharacter);
        return { success: true };
      } catch (error) {
        return { success: false, error: String(error) };
      }
    },

    resetCharacter: () => {
      const defaultChar = createDefaultCharacter();
      set({ character: defaultChar });
      saveToStorage(defaultChar);
    },
  };
});
