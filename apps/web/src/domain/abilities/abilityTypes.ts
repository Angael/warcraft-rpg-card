/** Classify handbook abilities once for the grant engine and the owned cards. */
import { HANDBOOK_ENTRIES } from "@wrpg/handbook";

const types = new Map(
  HANDBOOK_ENTRIES.filter((e) => e.kind === "ability").map((e) => [
    e.id,
    e.fields?.Typ ?? "",
  ]),
);
export const isStance = (id: string) => /\bstan\b/i.test(types.get(id) ?? "");
export const isTransformation = (id: string) =>
  /\btransformacja\b/i.test(types.get(id) ?? "");
export const isStrike = (id: string) =>
  /\buderzenie\b/i.test(types.get(id) ?? "");
