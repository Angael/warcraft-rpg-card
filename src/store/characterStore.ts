import { ALCHEMY_QUESTS_BY_ID, ALCHEMY_RECIPES_BY_ID } from "@/data/alchemy";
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
  loadCharacterFromStorage,
  normalizeAndReconcileCharacter,
  parseStoredCharacter,
  saveCharacterToStorage,
  serializeCharacterForExport,
  toPersistedCharacter,
} from "@/domain/character/persistence";
import { validateBrewIngredients } from "@/lib/alchemy/engine";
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
import { auth, isFirebaseConfigured } from "@/lib/firebase";
import { applyUnifiedGrantEffectsToCharacter } from "@/lib/grants/applyUnifiedEffects";
import { applyGrantBundle, rollbackSource } from "@/lib/grants/engine";
import {
  getSkillRankByKey,
  getSkillReferenceByKey,
} from "@/lib/skillReferenceData";
import {
  nameToSlug,
  saveCharacter,
} from "@/store/firestoreCharacterRepository";
import { setUiSaveStatus } from "@/store/uiStore";
import type {
  Character,
  Experience,
  PhysicalAttributes,
} from "@/types/character";
import { createDefaultCharacter } from "@/types/character";
import type { PendingPathDecision } from "@/types/classProgression";
import type { Characteristic } from "@/types/enums";
import type { UnifiedGrantEffects } from "@/types/grants/unified";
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
import { notifications } from "@mantine/notifications";
import debounce from "debounce";
import { create } from "zustand";
import {
  type PersistStorage,
  type StorageValue,
  persist,
} from "zustand/middleware";
import { immer } from "zustand/middleware/immer";

const IS_DEV_MODE = import.meta.env.DEV;

const normalizeResourceValue = (value: number): number => {
  return Math.max(0, Math.floor(value));
};

const rollbackCharacterGrantSource = (
  character: Character,
  sourceId: string,
): Character => {
  const previousLedger = character.grantLedger;
  const rolledBackLedger = rollbackSource(previousLedger, sourceId);
  const characteristics = { ...character.characteristics };
  const resources = { ...character.resources };
  const combatStats = { ...character.combatStats };
  const talentPointBonuses = { ...character.talentPointBonuses };
  const skillChanceBonusesByKey = { ...character.skillChanceBonusesByKey };

  for (const [key, sourceMap] of Object.entries(previousLedger.statBonuses)) {
    const sourceAmount = sourceMap?.[sourceId] ?? 0;
    if (!sourceAmount) continue;
    const currentCharacteristic = characteristics[key as Characteristic];
    if (!currentCharacteristic) continue;
    characteristics[key as Characteristic] = {
      ...currentCharacteristic,
      bonus: currentCharacteristic.bonus - sourceAmount,
    };
  }

  const healthSourceBonus =
    previousLedger.resourceMaxBonuses.health?.[sourceId] ?? 0;
  const energySourceBonus =
    previousLedger.resourceMaxBonuses.energy?.[sourceId] ?? 0;
  const staminaSourceBonus =
    previousLedger.resourceMaxBonuses.stamina?.[sourceId] ?? 0;
  const prepSourceBonus =
    previousLedger.resourceMaxBonuses.preparationPoints?.[sourceId] ?? 0;
  const destinySourceBonus =
    previousLedger.resourceMaxBonuses.destinyPoints?.[sourceId] ?? 0;
  if (healthSourceBonus) resources.maxHealthBonus -= healthSourceBonus;
  if (energySourceBonus) resources.maxEnergyBonus -= energySourceBonus;
  if (staminaSourceBonus) resources.maxStaminaBonus -= staminaSourceBonus;
  if (prepSourceBonus) {
    resources.preparationPoints = Math.max(
      0,
      resources.preparationPoints - prepSourceBonus,
    );
  }
  if (destinySourceBonus) {
    resources.destinyPoints = Math.max(
      0,
      resources.destinyPoints - destinySourceBonus,
    );
  }

  const armorSourceBonus = previousLedger.armorBonuses[sourceId] ?? 0;
  if (armorSourceBonus) {
    combatStats.armorBonusFromTalents -= armorSourceBonus;
  }

  const triumfBonus =
    previousLedger.pointsBonuses.triumfBaseline?.[sourceId] ?? 0;
  const freeBasicPuBonus =
    previousLedger.pointsBonuses.freeBasicPu?.[sourceId] ?? 0;
  const pointsPrepBonus =
    previousLedger.pointsBonuses.preparationPoints?.[sourceId] ?? 0;
  if (triumfBonus) talentPointBonuses.triumfBaseline -= triumfBonus;
  if (freeBasicPuBonus) talentPointBonuses.freeBasicPu -= freeBasicPuBonus;
  if (pointsPrepBonus) {
    resources.preparationPoints = Math.max(
      0,
      resources.preparationPoints - pointsPrepBonus,
    );
  }

  for (const [skillKey, sourceMap] of Object.entries(
    previousLedger.skillChanceBonusesByKey,
  )) {
    const sourceAmount = sourceMap?.[sourceId] ?? 0;
    if (!sourceAmount) continue;
    const nextValue = (skillChanceBonusesByKey[skillKey] ?? 0) - sourceAmount;
    if (!nextValue) {
      delete skillChanceBonusesByKey[skillKey];
      continue;
    }
    skillChanceBonusesByKey[skillKey] = nextValue;
  }

  return {
    ...character,
    characteristics,
    resources,
    combatStats,
    talentPointBonuses,
    skillChanceBonusesByKey,
    grantLedger: rolledBackLedger,
  };
};

const toggleAlchemyQuestCompletion = (
  character: Character,
  questId: string,
  completed: boolean,
): Character => {
  const quest = ALCHEMY_QUESTS_BY_ID[questId];
  if (!quest) return character;

  const alreadyCompleted =
    character.alchemy.completedQuestIds.includes(questId);
  if (completed === alreadyCompleted) return character;

  let nextCharacter = { ...character };
  const completedQuestIds = completed
    ? [...nextCharacter.alchemy.completedQuestIds, questId]
    : nextCharacter.alchemy.completedQuestIds.filter((id) => id !== questId);
  const unlockedPerkIds = completed
    ? quest.reward?.perkId &&
      !nextCharacter.alchemy.unlockedPerkIds.includes(quest.reward.perkId)
      ? [...nextCharacter.alchemy.unlockedPerkIds, quest.reward.perkId]
      : [...nextCharacter.alchemy.unlockedPerkIds]
    : quest.reward?.perkId
      ? nextCharacter.alchemy.unlockedPerkIds.filter(
          (perkId) => perkId !== quest.reward?.perkId,
        )
      : [...nextCharacter.alchemy.unlockedPerkIds];

  if (completed) {
    const effects: UnifiedGrantEffects = quest.reward?.grantEffects ?? {};
    if (Object.keys(effects).length > 0) {
      nextCharacter = applyUnifiedGrantEffectsToCharacter(
        nextCharacter,
        effects,
        questId,
      );
      nextCharacter = {
        ...nextCharacter,
        grantLedger: applyGrantBundle(nextCharacter.grantLedger, {
          sourceId: questId,
          effects,
        }),
      };
    }
  } else {
    nextCharacter = rollbackCharacterGrantSource(nextCharacter, questId);
  }

  return applyDerivedFields({
    ...nextCharacter,
    alchemy: {
      ...nextCharacter.alchemy,
      completedQuestIds,
      unlockedPerkIds,
    },
  });
};

const saveToStorage = (character: Character) => {
  if (IS_DEV_MODE) {
    console.log(
      "[characterStore] Persist payload",
      toPersistedCharacter(character).character,
    );
  }
  saveCharacterToStorage(character);
};

/**
 * Set to true while a Firestore load is in progress to prevent a debounced
 * save from clobbering the user's cloud save before it has been loaded.
 */
let firestoreLoadInProgress = false;

/** Called by useFirebaseCharacterSync to gate Firestore writes during load. */
export const setFirestoreLoadInProgress = (value: boolean) => {
  firestoreLoadInProgress = value;
};

/** Single entry-point for Firestore saves. No-ops when Firebase is not configured or no user. */
const saveToFirestore = (character: Character): void => {
  if (!isFirebaseConfigured || firestoreLoadInProgress) return;
  const uid = auth?.currentUser?.uid;
  if (!uid) return;
  const slug = nameToSlug(character.name || "unnamed");
  void saveCharacter(
    uid,
    slug,
    toPersistedCharacter(character) as unknown as Record<string, unknown>,
  ).then((ok) => {
    if (ok) {
      setUiSaveStatus("saved");
      setTimeout(() => setUiSaveStatus("idle"), 1500);
    } else {
      setUiSaveStatus("idle");
      notifications.show({
        color: "red",
        title: "Błąd zapisu w chmurze",
        message: "Nie udało się zapisać postaci w chmurze. Sprawdź połączenie.",
        autoClose: 5000,
      });
    }
  });
};

const settleSaveStatus = () => {
  setUiSaveStatus("saved");
  setTimeout(() => setUiSaveStatus("idle"), 1500);
};

const debouncedSaveToFirestore = debounce((character: Character) => {
  saveToFirestore(character);
}, 6_000);

const queueCharacterSync = (character: Character) => {
  setUiSaveStatus("saving");
  if (
    !isFirebaseConfigured ||
    !auth?.currentUser?.uid ||
    firestoreLoadInProgress
  ) {
    settleSaveStatus();
    return;
  }
  debouncedSaveToFirestore(character);
};

type PersistedCharacterSlice = Pick<CharacterState, "character">;

const characterStorePersistStorage: PersistStorage<PersistedCharacterSlice> = {
  getItem: (_name): StorageValue<PersistedCharacterSlice> => ({
    state: { character: loadCharacterFromStorage() },
    version: 0,
  }),
  setItem: (_name, value) => {
    saveToStorage(value.state.character);
  },
  removeItem: (_name) => {
    globalThis.localStorage?.removeItem(CHARACTER_STORAGE_KEY);
  },
};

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

  // Alchemy
  setAlchemyIngredientStock: (ingredientId: string, quantity: number) => void;
  setAlchemyBrewedPotionStock: (recipeId: string, quantity: number) => void;
  brewAlchemyRecipe: (
    recipeId: string,
    quantity: number,
  ) => { success: boolean; error?: string };
  setAlchemyQuestCompleted: (questId: string, completed: boolean) => void;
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
        setUiSaveStatus("saving");
        if (options?.syncFirestore) {
          saveToFirestore(nextCharacter);
          return;
        }
        settleSaveStatus();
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

      return {
        character: createDefaultLoadedCharacter(),

        // Basic info
        updateBasicInfo: (updates) =>
          updateDerivedCharacter((character) => ({ ...character, ...updates })),

        updatePhysicalAttributes: (updates) =>
          updateDerivedCharacter((character) => ({
            ...character,
            physicalAttributes: {
              ...character.physicalAttributes,
              ...updates,
            },
          })),

        updateExperience: (updates) =>
          updateDerivedCharacter((character) => ({
            ...character,
            experience: { ...character.experience, ...updates },
          })),

        // Characteristics
        updateCharacteristic: (char, updates) =>
          updateDerivedCharacter((character) => ({
            ...character,
            characteristics: {
              ...character.characteristics,
              [char]: { ...character.characteristics[char], ...updates },
            },
          })),

        getCharacteristicTotal: (char) => {
          const { character } = get();
          return getCharacteristicTotal(character.characteristics, char);
        },

        // Resources
        updateResource: (resource, updates) =>
          updateCharacter((character) =>
            updateTrackedResource(character, resource, updates),
          ),

        updatePreparationPoints: (points) =>
          updateCharacter((character) =>
            updatePreparationPointsMutation(character, points),
          ),

        updateDestinyPoints: (points) =>
          updateCharacter((character) =>
            updateDestinyPointsMutation(character, points),
          ),

        updateOtherResource: (updates) =>
          updateCharacter((character) =>
            updateOtherResourceMutation(character, updates),
          ),

        updateEnergyResourceName: (name) =>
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

            const newCharacter = {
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
                    calculateMaxStamina(sta) +
                      (character.resources.maxStaminaBonus ?? 0),
                  ),
                },
              },
            };
            return newCharacter;
          }),

        // Combat
        updateCombatStats: (updates) =>
          updateCharacter((character) => {
            const newCharacter = {
              ...character,
              combatStats: { ...character.combatStats, ...updates },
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
            return newCharacter;
          }),

        addWeapon: (weapon) =>
          updateCharacter((character) => addWeaponMutation(character, weapon)),

        updateWeapon: (index, weapon) =>
          updateCharacter((character) =>
            updateWeaponMutation(character, index, weapon),
          ),

        removeWeapon: (index) =>
          updateCharacter((character) =>
            removeWeaponMutation(character, index),
          ),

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
          );
        },

        getInitiative: () => {
          const { character } = get();
          const agy = getCharacteristicTotal(character.characteristics, "AGY");
          return calculateInitiative(agy, character.combatStats.initiative);
        },

        // Skills
        setSkillRank: (key, rank) =>
          updateCharacter((character) =>
            setSkillRankMutation(character, key, rank),
          ),

        getSkillChance: (key) => {
          const { character } = get();
          const reference = getSkillReferenceByKey(key);
          if (!reference || reference.characteristics.length === 0) return 0;

          const charValue = getCharacteristicTotal(
            character.characteristics,
            reference.characteristics[0],
          );
          const rank = getSkillRankByKey(character.skills, key);
          const bonus = reference.bonusByRank[rank] ?? 0;
          const hiddenBonus = character.skillChanceBonusesByKey[key] ?? 0;
          return calculateSkillChance(
            charValue,
            reference.category === "battle",
            bonus + hiddenBonus,
          );
        },

        // Equipment
        addArmor: (armor) =>
          updateCharacter((character) => addArmorMutation(character, armor)),

        updateArmor: (index, armor) =>
          updateCharacter((character) =>
            updateArmorMutation(character, index, armor),
          ),

        removeArmor: (index) =>
          updateCharacter((character) => removeArmorMutation(character, index)),

        addItem: (item) =>
          updateCharacter((character) => addItemMutation(character, item)),

        updateItem: (index, item) =>
          updateCharacter((character) =>
            updateItemMutation(character, index, item),
          ),

        removeItem: (index) =>
          updateCharacter((character) => removeItemMutation(character, index)),

        updateCurrency: (currency) =>
          updateCharacter((character) =>
            updateCurrencyMutation(character, currency),
          ),

        updateInventoryNotes: (notes) =>
          updateCharacter((character) =>
            updateInventoryNotesMutation(character, notes),
          ),

        setAlchemyIngredientStock: (ingredientId, quantity) =>
          updateCharacter((character) =>
            setAlchemyIngredientStockMutation(
              character,
              ingredientId,
              quantity,
            ),
          ),

        setAlchemyBrewedPotionStock: (recipeId, quantity) =>
          updateCharacter((character) =>
            setAlchemyBrewedPotionStockMutation(character, recipeId, quantity),
          ),

        brewAlchemyRecipe: (recipeId, quantity) => {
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

        setAlchemyQuestCompleted: (questId, completed) =>
          updateCharacter((character) =>
            toggleAlchemyQuestCompletion(character, questId, completed),
          ),

        addAlchemyHerbalismPrepSpent: (amount) =>
          updateCharacter((character) =>
            addAlchemyHerbalismPrepSpentMutation(character, amount),
          ),

        setAlchemyHerbalismPrepSpentTotal: (amount) =>
          updateCharacter((character) =>
            setAlchemyHerbalismPrepSpentTotalMutation(character, amount),
          ),

        updateAlchemyPreparationPoints: (points) =>
          updateCharacter((character) =>
            updateAlchemyPreparationPointsMutation(character, points),
          ),

        setAlchemyRecipeKnown: (recipeId, known) =>
          updateDerivedCharacter((character) =>
            setAlchemyRecipeKnownMutation(character, recipeId, known),
          ),

        // Abilities
        addAbility: (ability) =>
          updateCharacter((character) =>
            addAbilityMutation(character, ability),
          ),

        updateAbility: (index, ability) =>
          updateCharacter((character) =>
            updateAbilityMutation(character, index, ability),
          ),

        removeAbility: (index) =>
          updateCharacter((character) =>
            removeAbilityMutation(character, index),
          ),

        updateBumBonusFromEquipment: (value) =>
          updateCharacter((character) =>
            updateBumBonusFromEquipmentMutation(character, value),
          ),

        addPermanentBonus: (bonus) =>
          updateCharacter((character) =>
            addPermanentBonusMutation(character, bonus),
          ),

        updatePermanentBonus: (index, bonus) =>
          updateCharacter((character) =>
            updatePermanentBonusMutation(character, index, bonus),
          ),

        removePermanentBonus: (index) =>
          updateCharacter((character) =>
            removePermanentBonusMutation(character, index),
          ),

        // Data management
        setCharacterFromCreation: (character) => {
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

        replaceCharacter: (character) =>
          updateCharacter(() => normalizeAndReconcileCharacter(character)),

        setPendingPathDecisions: (pending) =>
          updateDerivedCharacter((character) => ({
            ...character,
            pendingPathDecisions: pending,
          })),

        exportJSON: () => {
          const { character } = get();
          const payload = serializeCharacterForExport(character);
          if (IS_DEV_MODE) {
            console.debug(
              "[characterStore] Export payload",
              JSON.parse(payload),
            );
          }
          return payload;
        },

        importJSON: (json) => {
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
    }),
    {
      name: "wow-rpg-character",
      storage: characterStorePersistStorage,
      partialize: (state) => ({ character: state.character }),
    },
  ),
);
