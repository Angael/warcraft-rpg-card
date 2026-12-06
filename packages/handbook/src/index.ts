/**
 * Public entry of @wrpg/handbook. Exposes entry types and slug helper.
 * Data loading and the search index live in apps/web/src/wiki (lazy-loaded by the web app).
 * The sheet/engine catalog (grants, mechanics, ability text) is computed from content at import.
 */
export * from "./types.ts";
export * from "./grants.ts";
export type * from "./abilityText.ts";
export { slugify } from "./slug.ts";
export { LINK_MARKUP, linkTargets, stripLinks } from "./links.ts";
export { CIRCLE_DEFAULT_PU, abilityPuPrice } from "./abilityPrice.ts";
export { deriveMechanics, effectiveMechanics } from "./mechanics.ts";
export * from "./content.ts";
export {
  ABILITY_TEXT_INDEX,
  ENGINE_ABILITY_INDEX,
  HANDBOOK_GRANTS,
} from "./catalog.ts";
