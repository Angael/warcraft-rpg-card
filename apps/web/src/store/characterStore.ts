/**
 * Why: expose active character data and actions to the sheet.
 * Use in: components that read or update the active character.
 */
import { ALCHEMY_RECIPES_BY_ID } from "@/data/alchemy";
import {
  addAbility as addAbilityMutation,
  addAlchemyHerbalismPrepSpent as addAlchemyHerbalismPrepSpentMutation,
  addArmor as addArmorMutation,
  addItem as addItemMutation,
  addPermanentBonus as addPermanentBonusMutation,
  addWeapon as addWeaponMutation,
  brewAlchemyRecipe as brewAlchemyRecipeMutation,
  removeAbility as removeAbilityMutation,
  removeArmor as removeArmorMutation,
  removeItem as removeItemMutation,
  removePermanentBonus as removePermanentBonusMutation,
  removeWeapon as removeWeaponMutation,
  setAlchemyBrewedPotionStock as setAlchemyBrewedPotionStockMutation,
  setAlchemyHerbalismPrepSpentTotal as setAlchemyHerbalismPrepSpentTotalMutation,
  setAlchemyIngredientStock as setAlchemyIngredientStockMutation,
  setAlchemyRecipeKnown as setAlchemyRecipeKnownMutation,
  setSkillRank as setSkillRankMutation,
  updateAbility as updateAbilityMutation,
  updateAlchemyPreparationPoints as updateAlchemyPreparationPointsMutation,
  updateArmor as updateArmorMutation,
  updateBumBonusFromEquipment as updateBumBonusFromEquipmentMutation,
  updateCurrency as updateCurrencyMutation,
  updateDestinyPoints as updateDestinyPointsMutation,
  updateEnergyResourceName as updateEnergyResourceNameMutation,
  updateInventoryNotes as updateInventoryNotesMutation,
  updateItem as updateItemMutation,
  updateOtherResource as updateOtherResourceMutation,
  updatePermanentBonus as updatePermanentBonusMutation,
  updatePreparationPoints as updatePreparationPointsMutation,
  updateTrackedResource,
  updateWeapon as updateWeaponMutation,
} from "@/domain/character/mutations";
import {
  CHARACTER_STORAGE_KEY,
  applyDerivedFields,
  createDefaultLoadedCharacter,
  getMinGrantedSkillRank,
  normalizeAndReconcileCharacter,
  parseStoredCharacter,
  serializeCharacterForExport,
} from "@/domain/character/persistence";
import {
  type ZandalariLoaId,
  setZandalariLoa,
} from "@/domain/character/zandalariLoa";
import { validateBrewIngredients } from "@/lib/alchemy/engine";
import {
  calculateCharge,
  calculateMaxEnergy,
  calculateMaxHealth,
  calculateMaxStamina,
  calculateMovement,
  calculateRun,
  calculateSkillChance,
  calculateSpeed,
  calculateTotalArmor,
  getCharacteristicTotal,
} from "@/lib/calculations";
import {
  getSkillBonusForRank,
  getSkillRankByKey,
  getSkillReferenceByKey,
} from "@/lib/skillReferenceData";
import { toggleAlchemyQuestCompletion } from "@/store/characterStore.helpers";
import {
  characterStorePersistStorage,
  queueCharacterSync,
  syncCharacterImmediately,
} from "@/store/persistence/characterSync";
import type {
  Character,
  Experience,
  PhysicalAttributes,
} from "@/types/character";
import { createDefaultCharacter } from "@/types/character";
import type { PendingPathDecision } from "@/types/classProgression";
import type { Characteristic } from "@/types/enums";
import type {
  Ability,
  ArmorPiece,
  CharacteristicValue,
  CombatStats,
  Item,
  PermanentBonus,
  Resource,
  Weapon,
} from "@/types/schemas";
import { produce } from "immer";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { immer } from "zustand/middleware/immer";

const normalizeResourceValue = (value: number): number => {
  return Math.max(0, Math.floor(value));
};

const getEffectiveSkillRank = (character: Character, key: string): number =>
  Math.max(
    getSkillRankByKey(character.skills, key),
    getMinGrantedSkillRank(character.grantLedger, key),
  );

interface CharacterState {
  character: Character;

  // Basic updates
  updateBasicInfo: (
    updates: Partial<
      Pick<
        Character,
        | "name"
        | "characterImageUrl"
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
  getSpeed: () => number;
  getInitiative: () => number;

  // Skills
  setSkillRank: (key: string, rank: number) => void;
  getSkillChance: (key: string) => number;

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
  updateScratchNotes: (notes: string) => void;

  // Alchemy
  setAlchemyIngredientStock: (ingredientId: string, quantity: number) => void;
  setAlchemyBrewedPotionStock: (recipeId: string, quantity: number) => void;
  brewAlchemyRecipe: (
    recipeId: string,
    quantity: number,
  ) => { success: boolean; error?: string };
  setAlchemyQuestCompleted: (questId: string, completed: boolean) => void;
  setZandalariLoa: (loaId: ZandalariLoaId) => void;
  addAlchemyHerbalismPrepSpent: (amount: number) => void;
  setAlchemyHerbalismPrepSpentTotal: (amount: number) => void;
  updateAlchemyPreparationPoints: (points: number) => void;
  setAlchemyRecipeKnown: (recipeId: string, known: boolean) => void;

  // Abilities
  addAbility: (ability: Ability) => void;
  updateAbility: (index: number, ability: Ability) => void;
  removeAbility: (index: number) => void;
  updateBumBonusFromEquipment: (value: number) => void;
  addPermanentBonus: (bonus: PermanentBonus) => void;
  updatePermanentBonus: (index: number, bonus: PermanentBonus) => void;
  removePermanentBonus: (index: number) => void;

  // Data management
  setCharacterFromCreation: (character: Character) => void;
  replaceCharacter: (character: Character) => void;
  setPendingPathDecisions: (pending: PendingPathDecision[]) => void;
  exportJSON: () => string;
  importJSON: (json: string) => { success: boolean; error?: string };
  resetCharacter: () => void;
}

export const useCharacterStore = create<CharacterState>()(
  persist(
    immer((set, get) => {
      const setCharacterImmediately = (
        nextCharacter: Character,
        options?: { syncFirestore?: boolean },
      ) => {
        set((state) => {
          state.character = nextCharacter;
        });
        syncCharacterImmediately(nextCharacter, options);
      };
      const updateCharacter = (
        transform: (character: Character) => Character,
      ) =>
        set((state) => {
          const nextCharacter = transform(state.character);
          if (nextCharacter === state.character) return;
          queueCharacterSync(nextCharacter);
          state.character = nextCharacter;
        });
      const updateDerivedCharacter = (
        transform: (character: Character) => Character,
      ) =>
        updateCharacter((character) =>
          applyDerivedFields(transform(character)),
        );

      const basicInfoActions = {
        updateBasicInfo: (
          updates: Parameters<CharacterState["updateBasicInfo"]>[0],
        ) =>
          updateDerivedCharacter((character) => ({ ...character, ...updates })),

        updatePhysicalAttributes: (
          updates: Parameters<CharacterState["updatePhysicalAttributes"]>[0],
        ) =>
          updateDerivedCharacter((character) => ({
            ...character,
            physicalAttributes: {
              ...character.physicalAttributes,
              ...updates,
            },
          })),

        updateExperience: (
          updates: Parameters<CharacterState["updateExperience"]>[0],
        ) =>
          updateDerivedCharacter((character) =>
            produce(character, (draft) => {
              Object.assign(draft.experience, updates);
            }),
          ),

        updateCharacteristic: (
          char: Characteristic,
          updates: Partial<CharacteristicValue>,
        ) =>
          updateDerivedCharacter((character) =>
            produce(character, (draft) => {
              Object.assign(draft.characteristics[char], updates);
            }),
          ),
      };

      const resourceAndCombatActions = {
        getCharacteristicTotal: (char: Characteristic) => {
          const { character } = get();
          return getCharacteristicTotal(character.characteristics, char);
        },

        updateResource: (
          resource: "health" | "energy" | "stamina",
          updates: Partial<Resource>,
        ) =>
          updateCharacter((character) =>
            updateTrackedResource(character, resource, updates),
          ),

        updatePreparationPoints: (points: number) =>
          updateCharacter((character) =>
            updatePreparationPointsMutation(character, points),
          ),

        updateDestinyPoints: (points: number) =>
          updateCharacter((character) =>
            updateDestinyPointsMutation(character, points),
          ),

        updateOtherResource: (
          updates: Partial<{ name: string; current: number; max: number }>,
        ) =>
          updateCharacter((character) =>
            updateOtherResourceMutation(character, updates),
          ),

        updateEnergyResourceName: (name: string) =>
          updateCharacter((character) =>
            updateEnergyResourceNameMutation(character, name),
          ),

        recalculateResources: () =>
          updateCharacter((character) => {
            const sta = getCharacteristicTotal(
              character.characteristics,
              "STA",
            );
            const spt = getCharacteristicTotal(
              character.characteristics,
              "SPT",
            );
            const level = character.experience.level;
            const size = character.physicalAttributes.size as
              | "Mały"
              | "Średni"
              | "Duży";

            return {
              ...character,
              resources: {
                ...character.resources,
                health: {
                  ...character.resources.health,
                  max: normalizeResourceValue(
                    calculateMaxHealth(sta, level, size) +
                      (character.resources.maxHealthBonus ?? 0),
                  ),
                },
                energy: {
                  ...character.resources.energy,
                  max: normalizeResourceValue(
                    calculateMaxEnergy(spt, level) +
                      (character.resources.maxEnergyBonus ?? 0),
                  ),
                },
                stamina: {
                  ...character.resources.stamina,
                  max: normalizeResourceValue(
                    calculateMaxStamina(
                      sta,
                      getEffectiveSkillRank(character, "atletyka"),
                    ) + (character.resources.maxStaminaBonus ?? 0),
                  ),
                },
              },
            };
          }),

        updateCombatStats: (
          updates: Parameters<CharacterState["updateCombatStats"]>[0],
        ) =>
          updateCharacter((character) => {
            const nextCharacter = {
              ...character,
              combatStats: { ...character.combatStats, ...updates },
            };

            if (updates.movement === undefined) {
              const agy = getCharacteristicTotal(
                nextCharacter.characteristics,
                "AGY",
              );
              nextCharacter.combatStats.movement = calculateMovement(agy);
              nextCharacter.combatStats.charge = calculateCharge(agy);
              nextCharacter.combatStats.run = calculateRun(agy);
            }
            return nextCharacter;
          }),

        getTotalArmor: () => {
          const { character } = get();
          const equipmentArmor = character.equipment.armor.reduce(
            (sum, piece) => sum + (piece.armorValue || 0),
            0,
          );
          return calculateTotalArmor(
            equipmentArmor,
            character.combatStats.armorBonus,
            character.combatStats.armorBonusFromTalents,
            getEffectiveSkillRank(character, "wytrzymalosc"),
          );
        },

        getSpeed: () => {
          const { character } = get();
          const agy = getCharacteristicTotal(character.characteristics, "AGY");
          return calculateSpeed(
            agy,
            getEffectiveSkillRank(character, "spostrzegawczosc"),
          );
        },

        getInitiative: () =>
          get().getSpeed() + get().character.combatStats.initiative,
      };

      const skillActions = {
        setSkillRank: (key: string, rank: number) =>
          updateDerivedCharacter((character) =>
            setSkillRankMutation(character, key, rank),
          ),

        getSkillChance: (key: string) => {
          const { character } = get();
          const reference = getSkillReferenceByKey(key);
          if (!reference || reference.characteristics.length === 0) return 0;

          const charValue = getCharacteristicTotal(
            character.characteristics,
            reference.characteristics[0],
          );
          const bonus = getSkillBonusForRank(
            reference,
            getEffectiveSkillRank(character, key),
          );
          const hiddenBonus = character.skillChanceBonusesByKey[key] ?? 0;
          return calculateSkillChance(
            charValue,
            reference.category === "battle",
            bonus + hiddenBonus,
          );
        },
      };

      const equipmentAndAlchemyActions = {
        addWeapon: (weapon: Weapon) =>
          updateCharacter((character) => addWeaponMutation(character, weapon)),

        updateWeapon: (index: number, weapon: Weapon) =>
          updateCharacter((character) =>
            updateWeaponMutation(character, index, weapon),
          ),

        removeWeapon: (index: number) =>
          updateCharacter((character) =>
            removeWeaponMutation(character, index),
          ),

        addArmor: (armor: ArmorPiece) =>
          updateCharacter((character) => addArmorMutation(character, armor)),

        updateArmor: (index: number, armor: ArmorPiece) =>
          updateCharacter((character) =>
            updateArmorMutation(character, index, armor),
          ),

        removeArmor: (index: number) =>
          updateCharacter((character) => removeArmorMutation(character, index)),

        addItem: (item: Item) =>
          updateCharacter((character) => addItemMutation(character, item)),

        updateItem: (index: number, item: Item) =>
          updateCharacter((character) =>
            updateItemMutation(character, index, item),
          ),

        removeItem: (index: number) =>
          updateCharacter((character) => removeItemMutation(character, index)),

        updateCurrency: (
          currency: Partial<{ gold: number; silver: number; copper: number }>,
        ) =>
          updateCharacter((character) =>
            updateCurrencyMutation(character, currency),
          ),

        updateInventoryNotes: (notes: string) =>
          updateCharacter((character) =>
            updateInventoryNotesMutation(character, notes),
          ),

        updateScratchNotes: (notes: string) =>
          updateCharacter((character) => ({
            ...character,
            scratchNotes: notes,
          })),

        setAlchemyIngredientStock: (ingredientId: string, quantity: number) =>
          updateCharacter((character) =>
            setAlchemyIngredientStockMutation(
              character,
              ingredientId,
              quantity,
            ),
          ),

        setAlchemyBrewedPotionStock: (recipeId: string, quantity: number) =>
          updateCharacter((character) =>
            setAlchemyBrewedPotionStockMutation(character, recipeId, quantity),
          ),

        brewAlchemyRecipe: (recipeId: string, quantity: number) => {
          const recipe = ALCHEMY_RECIPES_BY_ID[recipeId];
          if (!recipe)
            return { success: false, error: "Nie znaleziono receptury." };

          const normalizedQuantity = Math.max(1, Math.floor(quantity));
          const validation = validateBrewIngredients(
            get().character.alchemy,
            recipeId,
            normalizedQuantity,
          );
          if (!validation.ok) {
            const firstMissing = validation.missing[0];
            return {
              success: false,
              error: `Brakuje składników (${firstMissing.ingredientId}: ${firstMissing.available}/${firstMissing.required}).`,
            };
          }

          updateCharacter((character) =>
            brewAlchemyRecipeMutation(character, recipeId, normalizedQuantity),
          );
          return { success: true };
        },

        setAlchemyQuestCompleted: (questId: string, completed: boolean) =>
          updateCharacter((character) =>
            toggleAlchemyQuestCompletion(character, questId, completed),
          ),

        setZandalariLoa: (loaId: ZandalariLoaId) =>
          updateCharacter((character) => setZandalariLoa(character, loaId)),

        addAlchemyHerbalismPrepSpent: (amount: number) =>
          updateCharacter((character) =>
            addAlchemyHerbalismPrepSpentMutation(character, amount),
          ),

        setAlchemyHerbalismPrepSpentTotal: (amount: number) =>
          updateCharacter((character) =>
            setAlchemyHerbalismPrepSpentTotalMutation(character, amount),
          ),

        updateAlchemyPreparationPoints: (points: number) =>
          updateCharacter((character) =>
            updateAlchemyPreparationPointsMutation(character, points),
          ),

        setAlchemyRecipeKnown: (recipeId: string, known: boolean) =>
          updateDerivedCharacter((character) =>
            setAlchemyRecipeKnownMutation(character, recipeId, known),
          ),
      };

      const abilityActions = {
        addAbility: (ability: Ability) =>
          updateCharacter((character) =>
            addAbilityMutation(character, ability),
          ),

        updateAbility: (index: number, ability: Ability) =>
          updateCharacter((character) =>
            updateAbilityMutation(character, index, ability),
          ),

        removeAbility: (index: number) =>
          updateCharacter((character) =>
            removeAbilityMutation(character, index),
          ),

        updateBumBonusFromEquipment: (value: number) =>
          updateCharacter((character) =>
            updateBumBonusFromEquipmentMutation(character, value),
          ),

        addPermanentBonus: (bonus: PermanentBonus) =>
          updateCharacter((character) =>
            addPermanentBonusMutation(character, bonus),
          ),

        updatePermanentBonus: (index: number, bonus: PermanentBonus) =>
          updateCharacter((character) =>
            updatePermanentBonusMutation(character, index, bonus),
          ),

        removePermanentBonus: (index: number) =>
          updateCharacter((character) =>
            removePermanentBonusMutation(character, index),
          ),
      };

      const dataManagementActions = {
        setCharacterFromCreation: (character: Character) => {
          const derivedCharacter = applyDerivedFields(character);
          const createdCharacter = {
            ...derivedCharacter,
            resources: {
              ...derivedCharacter.resources,
              health: {
                ...derivedCharacter.resources.health,
                current: derivedCharacter.resources.health.max,
              },
              energy: {
                ...derivedCharacter.resources.energy,
                current: derivedCharacter.resources.energy.max,
              },
              stamina: {
                ...derivedCharacter.resources.stamina,
                current: derivedCharacter.resources.stamina.max,
              },
              other: {
                ...derivedCharacter.resources.other,
                current: derivedCharacter.resources.other.max,
              },
            },
          };
          setCharacterImmediately(createdCharacter);
        },

        replaceCharacter: (character: Character) =>
          updateCharacter(() => normalizeAndReconcileCharacter(character)),

        setPendingPathDecisions: (pending: PendingPathDecision[]) =>
          updateDerivedCharacter((character) =>
            produce(character, (draft) => {
              draft.pendingPathDecisions = pending;
            }),
          ),

        exportJSON: () => {
          const { character } = get();
          return serializeCharacterForExport(character);
        },

        importJSON: (json: string) => {
          try {
            const importedCharacter = parseStoredCharacter(JSON.parse(json));
            if (!importedCharacter) {
              return { success: false, error: "Invalid character data" };
            }
            setCharacterImmediately(importedCharacter, { syncFirestore: true });
            return { success: true };
          } catch (error) {
            return { success: false, error: String(error) };
          }
        },

        resetCharacter: () => {
          const defaultChar = normalizeAndReconcileCharacter(
            createDefaultCharacter(),
          );
          setCharacterImmediately(defaultChar);
        },
      };

      return {
        character: createDefaultLoadedCharacter(),
        ...basicInfoActions,
        ...resourceAndCombatActions,
        ...skillActions,
        ...equipmentAndAlchemyActions,
        ...abilityActions,
        ...dataManagementActions,
      };
    }),
    {
      name: CHARACTER_STORAGE_KEY,
      storage: characterStorePersistStorage,
      partialize: (state) => ({ character: state.character }),
    },
  ),
);
