/**
 * Why: the sheet already ships icons for alchemy ingredients (`/ingredients/*.webp`) and potions
 * (`/potions/*.webp`); the wiki maps handbook ingredient/recipe entries to them by normalized name.
 * Use in: wiki renderers (entry pages, school pages, tables, kind lists). Unknown names return undefined;
 * the <img> also hides itself if a file is missing.
 * Keep out: sheet alchemy logic (only the two small data catalogs are imported, inside the lazy wiki chunk).
 */
import { ALCHEMY_INGREDIENTS } from "@/data/alchemy/ingredients";
import { ALCHEMY_RECIPES } from "@/data/alchemy/recipes";
import type { HandbookEntry } from "@wrpg/handbook";
import { normalizeName } from "./handbook";

/** "Mikstura Płonącej Bramy (T)" / "Dziki Żelazno-kwiat" → "miksturaplonacejbramy" / "dzikizelaznokwiat". */
export function alchemyKey(name: string): string {
  return normalizeName(name)
    .replace(/\(t\)/g, "")
    .replace(/[^a-z0-9]/g, "");
}

let ingredientImages: Map<string, string> | undefined;
let recipeImages: Map<string, string> | undefined;

function maps() {
  if (!ingredientImages || !recipeImages) {
    ingredientImages = new Map();
    recipeImages = new Map();
    for (const i of Object.values(ALCHEMY_INGREDIENTS))
      ingredientImages.set(alchemyKey(i.name), i.imageSrc);
    for (const r of Object.values(ALCHEMY_RECIPES) as Array<{
      id: string;
      name: string;
      imageSrc?: string;
    }>) {
      const suffix = r.id.split(":")[2];
      const src = r.imageSrc ?? (suffix ? `/potions/${suffix}.webp` : "");
      if (src) recipeImages.set(alchemyKey(r.name), src);
    }
  }
  return { ingredientImages, recipeImages };
}

export function ingredientImage(name: string): string | undefined {
  return maps().ingredientImages.get(alchemyKey(name));
}

export function recipeImage(name: string): string | undefined {
  return maps().recipeImages.get(alchemyKey(name));
}

/** Icon for an ingredient or recipe entry (other kinds: undefined). */
export function entryImage(e: HandbookEntry): string | undefined {
  if (e.kind === "ingredient") return ingredientImage(e.name);
  if (e.kind === "recipe") return recipeImage(e.name);
  return undefined;
}

/** Kinds whose handbook illustration doubles as a list avatar (a portrait of the subject). */
const PORTRAIT_KINDS = new Set<HandbookEntry["kind"]>([
  "race",
  "origin",
  "class",
  "classPath",
  "creature",
  "abilitySchool",
]);

/** List/link thumbnail: the alchemy icon, else the first handbook portrait for subject kinds. */
export function entryThumbSrc(e: HandbookEntry): string | undefined {
  return (
    entryImage(e) ??
    (PORTRAIT_KINDS.has(e.kind) ? e.images?.[0]?.src : undefined)
  );
}

/** Reads whole and fractional ingredient quantities from the handbook. */
export function parseIngredient(raw: string): { qty?: string; name: string } {
  const m = /^(?:(\d+)\s*[x×]\s*|(\d+\/\d+)\s+)(.+)$/i.exec(raw.trim());
  return m ? { qty: m[1] ?? m[2], name: m[3]! } : { name: raw.trim() };
}

/** Any image by a free-text name (table cells): ingredient first, then recipe. */
export function imageForName(name: string): string | undefined {
  return ingredientImage(name) ?? recipeImage(name);
}
