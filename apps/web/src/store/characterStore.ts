/**
 * Why: expose active character data and actions to the sheet.
 * Every change re-derives the cached fields (domain/save › refreshDerivedFields):
 * the character holds the v2 save inputs, and stored totals are refilled from
 * derive(), so a v1 rule write or a stale total can't stick or double-count.
 * Use in: components that read or update the active character.
 */
import { withResourceValues } from "@/campaign/resourceValues";
import { ALCHEMY_RECIPES_BY_ID } from "@/domain/alchemy/handbookAlchemy";
import {
  characterArmor,
  characterSpeed,
} from "@/domain/character/combatSummary";
import {
  setPathLevelPicks,
  setStartingChoice,
  setTalentPick,
} from "@/domain/character/grantPicks";
import {
  addAbility as addAbilityMutation,
  addAlchemyHerbalismPrepSpent as addAlchemyHerbalismPrepSpentMutation,
  addCompanion as addCompanionMutation,
  addGear as addGearMutation,
  addPermanentBonus as addPermanentBonusMutation,
  brewAlchemyRecipe as brewAlchemyRecipeMutation,
  duplicateCompanion as duplicateCompanionMutation,
  moveGear as moveGearMutation,
  refillRaisedDestiny,
  removeAbility as removeAbilityMutation,
  removeCompanionBonus as removeCompanionBonusMutation,
  removeCompanion as removeCompanionMutation,
  removeGear as removeGearMutation,
  removePermanentBonus as removePermanentBonusMutation,
  rideCompanion as rideCompanionMutation,
  saveCompanionBonus as saveCompanionBonusMutation,
  setAbilityNote as setAbilityNoteMutation,
  setAlchemyBrewedPotionStock as setAlchemyBrewedPotionStockMutation,
  setAlchemyHerbalismPrepSpentTotal as setAlchemyHerbalismPrepSpentTotalMutation,
  setAlchemyIngredientStock as setAlchemyIngredientStockMutation,
  setAlchemyRecipeKnown as setAlchemyRecipeKnownMutation,
  setGearBonus as setGearBonusMutation,
  setSkillRank as setSkillRankMutation,
  setTemporaryCharacteristic,
  updateAbility as updateAbilityMutation,
  updateAlchemyPreparationPoints as updateAlchemyPreparationPointsMutation,
  updateCompanion as updateCompanionMutation,
  updateCurrency as updateCurrencyMutation,
  updateCustomResource as updateCustomResourceMutation,
  updateDestinyPoints as updateDestinyPointsMutation,
  updateGear as updateGearMutation,
  updatePermanentBonus as updatePermanentBonusMutation,
  updatePreparationPoints as updatePreparationPointsMutation,
  updateTrackedResource,
} from "@/domain/character/mutations";
import type { TrackedResourceKey } from "@/domain/character/mutations/resources";
import {
  type ZandalariLoaId,
  setZandalariLoa,
} from "@/domain/character/zandalariLoa";
import { deriveCharacter } from "@/domain/engine/characterDerived";
import { restingPools } from "@/domain/engine/pools";
import { setQuestCount, setQuestDone } from "@/domain/quests/quests";
import { trackSaveMigration } from "@/domain/save/migrationAnalytics";
import {
  CHARACTER_STORAGE_KEY,
  createDefaultLoadedCharacter,
  needsRenewalIds,
  parseStoredCharacterAsync,
  serializeCharacterForExport,
} from "@/domain/save/persist";
import { refreshDerivedFields } from "@/domain/save/saveV2";
import { validateBrewIngredients } from "@/lib/alchemy/engine";
import type { CharacterOwner } from "@/store/characterOwnerStore";
import {
  characterStorePersistStorage,
  getGmRevision,
  isCloudLoadInProgress,
  queueCharacterSync,
  setGmRevision,
  syncCharacterImmediately,
} from "@/store/persistence/characterSync";
import type {
  Character,
  Experience,
  PhysicalAttributes,
} from "@/types/character";
import { createDefaultCharacter } from "@/types/character";
import type { Companion, CompanionBonus } from "@/types/companions";
import type { Characteristic } from "@/types/enums";
import type { SkillKey } from "@/types/grants/unified";
import type {
  Ability,
  CharacteristicValue,
  CombatStats,
  GearItem,
  PermanentBonus,
  Resource,
} from "@/types/schemas";
import type { ResourceEdit, ResourceValues } from "@wrpg/campaign";
import { produce } from "immer";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { immer } from "zustand/middleware/immer";

// The rank the sheet shows (engine, handbook grants, #35).
export interface ImportOptions {
  /** Where the JSON came from (analytics of a v1 migration). */
  source?: "file" | "cloud";
  /** v2 mirror of the cloud document, to detect an older tab's v1 write. */
  mirror?: unknown;
  /** Owner of a cloud save opened by an admin. */
  owner?: CharacterOwner | null;
  /** The cloud save it comes from: renaming the character keeps saving there. None = a new character. */
  slug?: string;
  gmRev?: number;
}

interface CharacterState {
  character: Character;
  applyGmResourceEdits: (edits: ResourceEdit[]) => void;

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
    updates: Partial<
      Pick<CharacteristicValue, "base" | "development" | "temporary">
    >,
  ) => void;
  getCharacteristicTotal: (char: Characteristic) => number;

  // Resources
  updateResource: (
    resource: TrackedResourceKey,
    updates: Partial<Resource>,
  ) => void;
  updatePreparationPoints: (points: number) => void;
  updateDestinyPoints: (points: number) => void;
  updateCustomResource: (id: string, current: number) => void;
  recalculateResources: () => void; // Recalculate max health, energy based on stats

  // Combat
  updateCombatStats: (updates: Partial<CombatStats>) => void;
  addCompanion: (companion: Companion) => void;
  duplicateCompanion: (id: string) => void;
  updateCompanion: (
    id: string,
    change: Partial<Omit<Companion, "id" | "kind">>,
  ) => void;
  /** What it carried goes back to the backpack. */
  removeCompanion: (id: string) => void;
  /** Adds a bonus to companions, or replaces the one with its id. */
  saveCompanionBonus: (bonus: CompanionBonus) => void;
  removeCompanionBonus: (id: string) => void;
  /** Gets on a companion, or off with null. */
  rideCompanion: (id: string | null) => void;
  getTotalArmor: () => number;
  getSpeed: () => number;
  getInitiative: () => number;

  // Skills
  setSkillRank: (key: string, rank: number) => void;
  getSkillChance: (key: SkillKey) => number;

  // Equipment
  /** Adds an item at `index`, or at the end. */
  addGear: (item: GearItem, index?: number) => void;
  /** `caret`: the position in a changed description, see the mutation. */
  updateGear: (
    id: string,
    change: Parameters<typeof updateGearMutation>[2],
    caret?: number,
  ) => void;
  removeGear: (id: string) => void;
  /** Puts items in a companion's bags, or in the backpack with null; `count` moves only some of a stack. */
  moveGear: (ids: readonly string[], to: string | null, count?: number) => void;
  setGearBonus: (id: string, start: number, enabled: boolean) => void;
  updateCurrency: (
    currency: Partial<{ gold: number; silver: number; copper: number }>,
  ) => void;
  updateScratchNotes: (notes: string) => void;

  // Alchemy
  setAlchemyIngredientStock: (ingredientId: string, quantity: number) => void;
  setAlchemyBrewedPotionStock: (recipeId: string, quantity: number) => void;
  brewAlchemyRecipe: (
    recipeId: string,
    quantity: number,
  ) => { success: boolean; error?: string };
  setZandalariLoa: (loaId: ZandalariLoaId) => void;
  addAlchemyHerbalismPrepSpent: (amount: number) => void;
  setAlchemyHerbalismPrepSpentTotal: (amount: number) => void;
  updateAlchemyPreparationPoints: (points: number) => void;
  setAlchemyRecipeKnown: (recipeId: string, known: boolean) => void;

  // Abilities
  addAbility: (ability: Ability) => void;
  updateAbility: (index: number, ability: Ability) => void;
  removeAbility: (index: number) => void;
  setQuestCount: (questId: string, index: number, value: number) => void;
  setQuestDone: (questId: string, done: boolean) => void;
  /** Note on an ability; index < 0 = granted but not listed yet (see setAbilityNote). */
  setAbilityNote: (
    index: number,
    abilityId: string | undefined,
    note: string,
  ) => void;
  addPermanentBonus: (bonus: PermanentBonus) => void;
  updatePermanentBonus: (index: number, bonus: PermanentBonus) => void;
  removePermanentBonus: (index: number) => void;

  // Data management
  setCharacterFromCreation: (character: Character) => void;
  replaceCharacter: (character: Character) => void;
  /**
   * Sets the picks of one path level (handbook pathOption ids) and their grant choice picks
   * (`grantChoices[choiceKey(entryId, choiceId)]`); an empty list reopens the level.
   */
  setPathLevelPicks: (
    pathLevelId: string,
    optionIds: string[],
    grantChoices?: Record<string, string>,
  ) => void;
  /** Sets the talent picked at a talent level (null reopens it). */
  setTalentPick: (
    level: number,
    talentId: string | null,
    grantChoices?: Record<string, string>,
  ) => void;
  /** Saves a race, origin or class pick that waits on the sheet (later-level ones can change). */
  setStartingChoice: (key: string, optionId: string) => void;
  exportJSON: () => string;
  importJSON: (
    json: string,
    options?: ImportOptions,
  ) => Promise<{ success: boolean; error?: string }>;
  resetCharacter: () => void;
}

export const useCharacterStore = create<CharacterState>()(
  persist(
    immer((set, get) => {
      const setCharacterImmediately = (
        nextCharacter: Character,
        options?: Parameters<typeof syncCharacterImmediately>[1],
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
          // Mutations return a new character, and the save round trip cannot
          // structured-clone nested Immer drafts.
          const character = get().character;
          const changed = transform(character);
          if (changed === character) return;
          const nextCharacter = refillRaisedDestiny(
            character,
            refreshDerivedFields(changed),
          );
          queueCharacterSync(nextCharacter);
          state.character = nextCharacter;
        });
      // Every update re-derives; kept as a name for the call sites.
      const updateDerivedCharacter = updateCharacter;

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
          updates: Partial<
            Pick<CharacteristicValue, "base" | "development" | "temporary">
          >,
        ) =>
          updateDerivedCharacter((character) => {
            const { temporary, ...inputs } = updates;
            const next = produce(character, (draft) => {
              Object.assign(draft.characteristics[char], inputs);
            });
            if (temporary !== undefined)
              return setTemporaryCharacteristic(next, char, temporary);
            return next;
          }),
      };

      const resourceAndCombatActions = {
        applyGmResourceEdits: (edits: ResourceEdit[]) => {
          if (isCloudLoadInProgress()) return;
          const seen = getGmRevision();
          const values: ResourceValues = {};
          let newest = seen;
          for (const { field, value, rev } of edits) {
            if (rev <= seen) continue;
            values[field] = value;
            newest = Math.max(newest, rev);
          }
          if (newest === seen) return;
          set((state) => {
            const character = get().character;
            const updated = withResourceValues(character, values);
            const next =
              values.destinyPoints === undefined
                ? refillRaisedDestiny(character, updated)
                : updated;
            setGmRevision(newest);
            queueCharacterSync(next);
            state.character = next;
          });
        },

        // Engine values (#35): grants come from the handbook, not the stored bonus.
        getCharacteristicTotal: (char: Characteristic) =>
          deriveCharacter(get().character).characteristics[char].total,

        updateResource: (
          resource: TrackedResourceKey,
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

        updateCustomResource: (id: string, current: number) =>
          updateCharacter((character) =>
            updateCustomResourceMutation(character, id, current),
          ),

        // Maxima are derived on every update; kept for callers.
        recalculateResources: () =>
          updateCharacter((character) => ({ ...character })),

        updateCombatStats: (
          updates: Parameters<CharacterState["updateCombatStats"]>[0],
        ) =>
          updateCharacter((character) => ({
            ...character,
            combatStats: { ...character.combatStats, ...updates },
          })),

        getTotalArmor: () => characterArmor(get().character),

        getSpeed: () => characterSpeed(get().character),

        getInitiative: () =>
          get().getSpeed() + get().character.combatStats.initiative,
      };

      const skillActions = {
        setSkillRank: (key: string, rank: number) =>
          updateDerivedCharacter((character) =>
            setSkillRankMutation(character, key, rank),
          ),

        // First tested characteristic, as the sheet's chance column (engine).
        getSkillChance: (key: SkillKey) =>
          deriveCharacter(get().character).skills[key]?.chances[0] ?? 0,
      };

      const equipmentAndAlchemyActions = {
        addGear: (item: GearItem, index?: number) =>
          updateCharacter((character) =>
            addGearMutation(character, item, index),
          ),

        updateGear: (
          id: string,
          change: Parameters<CharacterState["updateGear"]>[1],
          caret?: number,
        ) =>
          updateCharacter((character) =>
            updateGearMutation(character, id, change, caret),
          ),

        removeGear: (id: string) =>
          updateCharacter((character) => removeGearMutation(character, id)),

        moveGear: (ids: readonly string[], to: string | null, count?: number) =>
          updateCharacter((character) =>
            moveGearMutation(character, ids, to, count),
          ),

        addCompanion: (companion: Companion) =>
          updateCharacter((character) =>
            addCompanionMutation(character, companion),
          ),

        updateCompanion: (
          id: string,
          change: Partial<Omit<Companion, "id" | "kind">>,
        ) =>
          updateCharacter((character) =>
            updateCompanionMutation(character, id, change),
          ),

        duplicateCompanion: (id: string) =>
          updateCharacter((character) =>
            duplicateCompanionMutation(character, id),
          ),

        saveCompanionBonus: (bonus: CompanionBonus) =>
          updateCharacter((character) =>
            saveCompanionBonusMutation(character, bonus),
          ),

        removeCompanionBonus: (id: string) =>
          updateCharacter((character) =>
            removeCompanionBonusMutation(character, id),
          ),

        removeCompanion: (id: string) =>
          updateCharacter((character) =>
            removeCompanionMutation(character, id),
          ),

        rideCompanion: (id: string | null) =>
          updateCharacter((character) => rideCompanionMutation(character, id)),

        setGearBonus: (id: string, start: number, enabled: boolean) =>
          updateCharacter((character) =>
            setGearBonusMutation(character, id, start, enabled),
          ),

        updateCurrency: (
          currency: Partial<{ gold: number; silver: number; copper: number }>,
        ) =>
          updateCharacter((character) =>
            updateCurrencyMutation(character, currency),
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

        setQuestCount: (questId: string, index: number, value: number) =>
          updateDerivedCharacter((character) =>
            setQuestCount(character, questId, index, value),
          ),

        setQuestDone: (questId: string, done: boolean) =>
          updateDerivedCharacter((character) =>
            setQuestDone(character, questId, done),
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

        setAbilityNote: (
          index: number,
          abilityId: string | undefined,
          note: string,
        ) =>
          updateCharacter((character) =>
            setAbilityNoteMutation(character, index, abilityId, note),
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
          const derivedCharacter = refreshDerivedFields(character);
          const createdCharacter = {
            ...derivedCharacter,
            resources: {
              ...derivedCharacter.resources,
              health: {
                ...derivedCharacter.resources.health,
                current: derivedCharacter.resources.health.max,
              },
              ...restingPools(derivedCharacter.resources),
              stamina: {
                ...derivedCharacter.resources.stamina,
                current: derivedCharacter.resources.stamina.max,
              },
            },
          };
          setCharacterImmediately(refreshDerivedFields(createdCharacter));
        },

        replaceCharacter: (character: Character) =>
          updateCharacter(() => ({ ...character })),

        setPathLevelPicks: (
          pathLevelId: string,
          optionIds: string[],
          grantChoices: Record<string, string> = {},
        ) =>
          updateDerivedCharacter((character) =>
            setPathLevelPicks(character, pathLevelId, optionIds, grantChoices),
          ),

        setTalentPick: (
          level: number,
          talentId: string | null,
          grantChoices: Record<string, string> = {},
        ) =>
          updateDerivedCharacter((character) =>
            setTalentPick(character, level, talentId, grantChoices),
          ),

        setStartingChoice: (key: string, optionId: string) =>
          updateDerivedCharacter((character) =>
            setStartingChoice(character, key, optionId),
          ),

        exportJSON: () => {
          const { character } = get();
          return serializeCharacterForExport(character);
        },

        importJSON: async (json: string, options: ImportOptions = {}) => {
          try {
            const previous = get().character;
            const source = options.source ?? "file";
            const value: unknown = JSON.parse(json);
            let migratedV1 = false;
            const importedCharacter = await parseStoredCharacterAsync(value, {
              mirror: options.mirror,
              onMigrated: () => {
                migratedV1 = true;
              },
            });
            if (!importedCharacter) {
              return { success: false, error: "Invalid character data" };
            }
            if (get().character !== previous) {
              return {
                success: false,
                error: "Postać zmieniła się podczas wczytywania.",
              };
            }
            if (migratedV1) {
              void trackSaveMigration(importedCharacter, source).catch(
                console.error,
              );
            }
            // A migrated cloud save is written back as v8 once its load ends, and so is one the campaign
            // could not count renewal for.
            setCharacterImmediately(importedCharacter, {
              syncCloud: true,
              migrated:
                migratedV1 ||
                (source === "cloud" &&
                  !options.owner &&
                  needsRenewalIds(value)),
              owner: options.owner,
              slug: options.slug,
              gmRev: options.gmRev,
            });
            return { success: true };
          } catch (error) {
            return { success: false, error: String(error) };
          }
        },

        resetCharacter: () => {
          const defaultChar = refreshDerivedFields(createDefaultCharacter());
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

/** Waits for initial local hydration before switching to a cloud character. */
export const waitForCharacterHydration = (): Promise<void> => {
  const { hasHydrated, onFinishHydration } = useCharacterStore.persist;
  if (hasHydrated()) return Promise.resolve();
  return new Promise((resolve) => {
    const unsubscribe = onFinishHydration(() => {
      unsubscribe();
      resolve();
    });
  });
};
