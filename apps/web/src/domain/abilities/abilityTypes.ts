/** Classify handbook abilities once for the grant engine and the owned cards. */
import {
  ABILITY_TEXT_INDEX,
  HANDBOOK_ENTRIES,
  readAbilityUses,
} from "@wrpg/handbook";

const typeOf = (id: string) =>
  ABILITY_TEXT_INDEX.abilities[id]?.fields?.Typ ?? "";

/** An ability, a path option or a talent of the type "stan", or one the prose calls so („Forma Cienia”). */
export const isStance = (id: string) => {
  const entry = ABILITY_TEXT_INDEX.abilities[id];
  return Boolean(
    entry && readAbilityUses(id, entry, undefined).some((use) => use.isStance),
  );
};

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
export const isStrike = (id: string) => /\buderzenie\b/i.test(typeOf(id));
