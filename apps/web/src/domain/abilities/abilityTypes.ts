/** Classify handbook abilities once for the grant engine and the owned cards. */
import { HANDBOOK_ENTRIES } from "@wrpg/handbook";

const types = new Map(
  HANDBOOK_ENTRIES.filter((e) => e.kind === "ability").map((e) => [
    e.id,
    e.fields?.Typ ?? "",
  ]),
);
export const isStance = (id: string) => /\bstan\b/i.test(types.get(id) ?? "");

const forms = new Set(
  HANDBOOK_ENTRIES.filter(
    (e) =>
      e.kind === "ability" &&
      e.name.startsWith("Forma ") &&
      /transformacj/i.test(`${e.fields?.Typ ?? ""} ${e.text}`),
  ).map((e) => e.id),
);
/**
 * A „Forma” of Bliskość Natury. Own interpretation: the handbook does not list them, so it is every ability named
 * "Forma …" that transforms the character, whatever gives it (a book, the path, the worgen's race). Duch Wilka has
 * another name; Forma Cienia is a stance and Forma z kamienia only armour.
 */
export const isForm = (id: string) => forms.has(id);
export const isStrike = (id: string) =>
  /\buderzenie\b/i.test(types.get(id) ?? "");
