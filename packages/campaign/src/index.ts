/**
 * Why: the shared language of a campaign between the API and the web app: the stored state (turn order,
 * round, statuses, enemies), the actions that change it and the shapes the API answers with.
 * Use in: apps/api (validates and applies actions) and apps/web (types, helpers for the turn order).
 * Keep out: storage, HTTP, React, and anything computed from a character (the web app derives that from the save).
 */
export * from "./actions.ts";
export * from "./drawing.ts";
export * from "./notes.ts";
export * from "./renewal.ts";
export * from "./renewalRules.ts";
export * from "./resources.ts";
export * from "./state.ts";
export * from "./turnRenewals.ts";
export * from "./views.ts";
export * from "./world.ts";
