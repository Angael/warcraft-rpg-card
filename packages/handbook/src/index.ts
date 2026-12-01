/**
 * Public entry of @wrpg/handbook. Exposes entry types and slug helper.
 * Data loading and the search index live in apps/web/src/wiki (lazy-loaded by the web app).
 */
export * from "./types.ts";
export { slugify } from "./slug.ts";
export { LINK_MARKUP, linkTargets, stripLinks } from "./links.ts";
export { deriveMechanics, effectiveMechanics } from "./mechanics.ts";
