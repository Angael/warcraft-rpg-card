/**
 * Why: expose active character data and actions to the sheet.
 * Every change re-derives the cached fields (domain/save › refreshDerivedFields):
 * the character holds the v2 save inputs, and stored totals are refilled from
 * derive(), so a v1 rule write or a stale total can't stick or double-count.
 * Use in: components that read or update the active character.
 */
import { ALCHEMY_RECIPES_BY_ID } from "@/domain/alchemy/handbookAlchemy";
import {
  addAbility as addAbilityMutation,
  addAlchemyHerbalismPrepSpent as addAlchemyHerbalismPrepSpentMutation,
  addArmor as addArmorMutation,
  addItem as addItemMutation,
  addPermanentBonus as addPermanentBonusMutation,
  addWeapon as addWeaponMutation,
  brewAlchemyRecipe as brewAlchemyRecipeMutation,
  refillRaisedDestiny,
  removeAbility as removeAbilityMutation,
  removeArmor as removeArmorMutation,
  removeItem as removeItemMutation,
  removePermanentBonus as removePermanentBonusMutation,
  removeWeapon as removeWeaponMutation,
  setAbilityNote as setAbilityNoteMutation,
  setAlchemyBrewedPotionStock as setAlchemyBrewedPotionStockMutation,
  setAlchemyHerbalismPrepSpentTotal as setAlchemyHerbalismPrepSpentTotalMutation,
  setAlchemyIngredientStock as setAlchemyIngredientStockMutation,
  setAlchemyRecipeKnown as setAlchemyRecipeKnownMutation,
  setCharacteristicColumn,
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
  type ZandalariLoaId,
  setZandalariLoa,
} from "@/domain/character/zandalariLoa";
import { deriveCharacter } from "@/domain/engine/characterDerived";
import {
  handbookGrantsFor,
  talentAlternativeFor,
} from "@/domain/engine/handbookGrants";
import {
  grantedPathOptionIds,
  pathLevelEntry,
  pathLevelsOf,
  talentLevelsOf,
} from "@/domain/engine/progression";
import { trackSaveMigration } from "@/domain/save/migrationAnalytics";
import {
  CHARACTER_STORAGE_KEY,
  createDefaultLoadedCharacter,
  parseStoredCharacterAsync,
  serializeCharacterForExport,
} from "@/domain/save/persist";
import { refreshDerivedFields } from "@/domain/save/saveV2";
import { validateBrewIngredients } from "@/lib/alchemy/engine";
import { calculateSpeed, calculateTotalArmor } from "@/lib/calculations";
import type { CharacterOwner } from "@/store/characterOwnerStore";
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
import type { Characteristic } from "@/types/enums";
import type { SkillKey } from "@/types/grants/unified";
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
import { choiceKey } from "@wrpg/handbook";
import { produce } from "immer";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { immer } from "zustand/middleware/immer";

// The rank the sheet shows (engine, handbook grants, #35).
const getEngineSkillRank = (character: Character, key: SkillKey): number =>
  deriveCharacter(character).skills[key]?.rank ?? 0;

export interface ImportOptions {
  /** Where the JSON came from (analytics of a v1 migration). */
  source?: "file" | "cloud";
  /** v2 mirror of the cloud document, to detect an older tab's v1 write. */
  mirror?: unknown;
  /** Owner of a cloud save opened by an admin. */
  owner?: CharacterOwner | null;
}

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
  getSkillChance: (key: SkillKey) => number;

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
  /** Note on an ability; index < 0 = granted but not listed yet (see setAbilityNote). */
  setAbilityNote: (
    index: number,
    abilityId: string | undefined,
    note: string,
  ) => void;
  updateBumBonusFromEquipment: (value: number) => void;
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
  exportJSON: () => string;
  importJSON: (
    json: string,
    options?: ImportOptions,
  ) => Promise<{ success: boolean; error?: string }>;
  resetCharacter: () => void;
}

/** Talent picks an option contributes, independent of when its path level is reached. */
const offeredTalentIds = (optionId: string): string[] =>
  handbookGrantsFor(optionId).flatMap((grant) => {
    if (grant.kind === "talentOption") return grant.talentIds;
    if (grant.kind === "talentAlternative") return [optionId];
    return [];
  });

const alternativeChoiceKeys = (entryId: string): string[] =>
  talentAlternativeFor(entryId)?.grants.flatMap((grant) =>
    grant.kind === "characteristicChoice" ? [choiceKey(entryId, grant.id)] : [],
  ) ?? [];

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
          updates: Partial<CharacteristicValue>,
        ) =>
          updateDerivedCharacter((character) => {
            // Base and development are inputs; the equipment and temporary
            // columns are modifiers; the bonus column is derived.
            const { equipment, temporary, bonus: _bonus, ...inputs } = updates;
            let next = produce(character, (draft) => {
              Object.assign(draft.characteristics[char], inputs);
            });
            if (equipment !== undefined)
              next = setCharacteristicColumn(
                next,
                char,
                "equipment",
                equipment,
              );
            if (temporary !== undefined)
              next = setCharacteristicColumn(
                next,
                char,
                "temporary",
                temporary,
              );
            return next;
          }),
      };

      const resourceAndCombatActions = {
        // Engine values (#35): grants come from the handbook, not the stored bonus.
        getCharacteristicTotal: (char: Characteristic) =>
          deriveCharacter(get().character).characteristics[char].total,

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

        getTotalArmor: () => {
          const { character } = get();
          const equipmentArmor = character.equipment.armor.reduce(
            (sum, piece) => sum + (piece.armorValue || 0),
            0,
          );
          // The engine's armor bonus holds grants, the typed-in bonus and hand edits.
          return calculateTotalArmor(
            equipmentArmor,
            deriveCharacter(character).armorBonus.total,
            0,
            getEngineSkillRank(character, "skill:wytrzymalosc"),
          );
        },

        getSpeed: () => {
          const { character } = get();
          const derived = deriveCharacter(character);
          return (
            calculateSpeed(
              derived.characteristics.AGY.total,
              getEngineSkillRank(character, "skill:spostrzegawczosc"),
            ) + derived.speed.total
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

        // First tested characteristic, as the sheet's chance column (engine).
        getSkillChance: (key: SkillKey) =>
          deriveCharacter(get().character).skills[key]?.chances[0] ?? 0,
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

        setAbilityNote: (
          index: number,
          abilityId: string | undefined,
          note: string,
        ) =>
          updateCharacter((character) =>
            setAbilityNoteMutation(character, index, abilityId, note),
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
          const derivedCharacter = refreshDerivedFields(character);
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
          setCharacterImmediately(refreshDerivedFields(createdCharacter));
        },

        replaceCharacter: (character: Character) =>
          updateCharacter(() => ({ ...character })),

        setPathLevelPicks: (
          pathLevelId: string,
          optionIds: string[],
          grantChoices: Record<string, string> = {},
        ) =>
          updateDerivedCharacter((character) => {
            const level = pathLevelEntry(pathLevelId);
            if (!level) return character;
            const levelOptions = new Set(level.options);
            const nextPathIds =
              level.choose === undefined
                ? character.pathOptionIds
                : [
                    ...character.pathOptionIds.filter(
                      (id) => !levelOptions.has(id),
                    ),
                    ...optionIds,
                  ];
            const automaticIds = pathLevelsOf(character.pathId)
              .filter(({ choose }) => choose === undefined)
              .flatMap(({ options }) => options);
            const remainingOptions = new Set([...automaticIds, ...nextPathIds]);
            const removedOffers = new Set(
              character.pathOptionIds
                .filter(
                  (id) => levelOptions.has(id) && !remainingOptions.has(id),
                )
                .flatMap(offeredTalentIds),
            );
            const remainingOffers = new Set([
              ...talentLevelsOf(
                character.classId,
                character.pathId,
                [],
              ).flatMap(({ talentIds }) => talentIds),
              ...[...remainingOptions].flatMap(offeredTalentIds),
            ]);
            const removedTalents = new Set(
              character.talentIds.filter(
                (id) => removedOffers.has(id) && !remainingOffers.has(id),
              ),
            );
            const retainedAlternativeChoices = new Set(
              level.options
                .filter((id) => remainingOptions.has(id))
                .flatMap(alternativeChoiceKeys),
            );
            const nextChoices = { ...character.grantChoices };
            for (const key of Object.keys(nextChoices)) {
              const entryId = key.split("/")[0]!;
              if (
                removedTalents.has(entryId) ||
                (levelOptions.has(entryId) &&
                  !retainedAlternativeChoices.has(key))
              )
                delete nextChoices[key];
            }
            return {
              ...character,
              pathOptionIds: nextPathIds,
              talentIds: character.talentIds.filter(
                (id) => !removedTalents.has(id),
              ),
              grantChoices: { ...nextChoices, ...grantChoices },
            };
          }),

        setTalentPick: (
          level: number,
          talentId: string | null,
          grantChoices: Record<string, string> = {},
        ) =>
          updateDerivedCharacter((character) => {
            const pathOptions = grantedPathOptionIds(character);
            const offering = talentLevelsOf(
              character.classId,
              character.pathId,
              pathOptions,
            ).find((entry) => entry.level === level);
            if (
              !offering ||
              (talentId && !offering.talentIds.includes(talentId))
            )
              return character;
            const levelTalents = new Set(offering.talentIds);
            const pathIds = new Set(pathOptions);
            const alternativeChoices = new Set(
              offering.talentIds.flatMap(alternativeChoiceKeys),
            );
            const nextChoices = { ...character.grantChoices };
            for (const key of Object.keys(nextChoices)) {
              const entryId = key.split("/")[0]!;
              if (
                alternativeChoices.has(key) ||
                (levelTalents.has(entryId) && !pathIds.has(entryId))
              )
                delete nextChoices[key];
            }
            return {
              ...character,
              talentIds: [
                ...character.talentIds.filter((id) => !levelTalents.has(id)),
                ...(talentId ? [talentId] : []),
              ],
              grantChoices: { ...nextChoices, ...grantChoices },
            };
          }),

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
            // A migrated cloud save is written back as v7 once its load ends.
            setCharacterImmediately(importedCharacter, {
              syncCloud: true,
              migrated: migratedV1,
              owner: options.owner,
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
