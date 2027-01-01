/**
 * Public entry of @wrpg/handbook. Exposes entry types and slug helper.
 * The catalog (entries, grants, mechanics, ability text) is computed from content at import and
 * loaded eagerly; the wiki index and search live in apps/web/src/wiki.
 */
export * from "./types.ts";
export * from "./grants.ts";
export type * from "./abilityText.ts";
export type { RequirementRule } from "./requirements.ts";
export { slugify } from "./slug.ts";
export { LINK_MARKUP, linkTargets, stripLinks } from "./links.ts";
export { CIRCLE_DEFAULT_PU, abilityPuPrice } from "./abilityPrice.ts";
export { deriveMechanics, effectiveMechanics } from "./mechanics.ts";
export * from "./content.ts";
export { SEARCH_ALIASES } from "../content/searchAliases.ts";
export {
  ABILITY_TEXT_INDEX,
  HANDBOOK_ENTRIES,
  ENGINE_ABILITY_INDEX,
  HANDBOOK_GRANTS,
} from "./catalog.ts";
export { sameName, wordsOf } from "./words.ts";
export * from "./costChoices.ts";
export * from "./abilityUses.ts";
export * from "./charges.ts";
export * from "./things.ts";
export * from "./situations.ts";
export * from "./standing.ts";
export * from "./creatureVariants.ts";
