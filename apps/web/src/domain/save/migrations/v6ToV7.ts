/**
 * Translates alchemy references before hydrating a v6 save.
 * Known recipes include the player's free recipe picks.
 */
import {
  ALCHEMY_INGREDIENTS_BY_ID,
  ALCHEMY_QUESTS_BY_ID,
  ALCHEMY_RECIPES_BY_ID,
} from "@/domain/alchemy/handbookAlchemy";
import { mapV1Id } from "@/domain/engine/idMap/idMap";
import { createDefaultCharacterAlchemyState } from "@/types/alchemy";
import type { MigrationReportItem } from "@/types/saveMigration";
import { SAVE_V7_VERSION, type SaveV6, type SaveV7 } from "../saveV2";
import { handbookAlchemyQuestIdFromV1 } from "../v1/alchemyQuestIds";

const CATALOGS = {
  recipes: ALCHEMY_RECIPES_BY_ID,
  ingredients: ALCHEMY_INGREDIENTS_BY_ID,
  quests: ALCHEMY_QUESTS_BY_ID,
};
type Category = keyof typeof CATALOGS;

export const migrateV6ToV7 = (
  save: SaveV6 | SaveV7,
  now: string = new Date().toISOString(),
): { save: SaveV7; report: MigrationReportItem[] } => {
  if (save.schemaVersion === SAVE_V7_VERSION) return { save, report: [] };

  const report: MigrationReportItem[] = [];
  const reported = new Set<string>();
  const handbookId = (category: Category, id: string): string => {
    if (CATALOGS[category][id]) return id;
    const mapped =
      category === "quests"
        ? handbookAlchemyQuestIdFromV1(id)
        : mapV1Id(category, id);
    if (mapped) return mapped;
    if (!reported.has(id)) {
      reported.add(id);
      report.push({
        kind: "unmappedAlchemyId",
        id,
        oldValue: id,
        newValue: id,
        action: "flagged",
      });
    }
    return id;
  };

  const mapStock = (
    category: "recipes" | "ingredients",
    stock: Record<string, number>,
  ): Record<string, number> => {
    const mapped = new Map<string, number>();
    for (const [id, quantity] of Object.entries(stock)) {
      const key = handbookId(category, id);
      mapped.set(key, (mapped.get(key) ?? 0) + quantity);
    }
    return Object.fromEntries(mapped);
  };

  const alchemy = {
    ...createDefaultCharacterAlchemyState(),
    ...save.alchemy,
  };
  const next: SaveV7 = {
    ...save,
    schemaVersion: SAVE_V7_VERSION,
    alchemy: {
      ...alchemy,
      knownRecipeIds: [
        ...new Set(
          alchemy.knownRecipeIds.map((id) => handbookId("recipes", id)),
        ),
      ],
      completedQuestIds: [
        ...new Set(
          (alchemy.completedQuestIds ?? []).map((id) =>
            handbookId("quests", id),
          ),
        ),
      ],
      ingredientStockById: mapStock("ingredients", alchemy.ingredientStockById),
      brewedPotionStockByRecipeId: mapStock(
        "recipes",
        alchemy.brewedPotionStockByRecipeId,
      ),
    },
  };

  if (save.equipment?.items) {
    next.equipment = {
      ...save.equipment,
      items: save.equipment.items.map((item) => {
        const oldId =
          /^Auto-sync alchemii \(((?:recipe|ingredient):[^)]+)\)$/.exec(
            item.description,
          )?.[1];
        if (!oldId) return item;
        const isRecipe = oldId.startsWith("recipe:");
        const category = isRecipe ? "recipes" : "ingredients";
        const id = handbookId(category, oldId);
        const entry = CATALOGS[category][id];
        if (!entry) return item;
        return {
          ...item,
          description: `Auto-sync alchemii (${id})`,
          name: `${isRecipe ? "Mikstura" : "Składnik"}: ${entry.name}`,
        };
      }),
    };
  }

  if (report.length > 0) {
    next.migration = save.migration
      ? { ...save.migration, report: [...save.migration.report, ...report] }
      : { from: 6, at: now, report, v1Backup: null };
  }
  return { save: next, report };
};
