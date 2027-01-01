/** Classify handbook abilities once for the grant engine and the owned cards. */
import {
  ABILITY_TEXT_INDEX,
  HANDBOOK_ENTRIES,
  readAbilityUses,
} from "@wrpg/handbook";

const typeOf = (id: string) =>
  ABILITY_TEXT_INDEX.abilities[id]?.fields?.Typ ?? "";

/**
 * An ability, a path option or a talent of the type "stan", or one the prose calls so („Forma Cienia”). `owned`: the
 * character's entries, one of which may make a "stan" of it („Dzikie Odnowienie”).
 */
export const isStance = (id: string, owned?: ReadonlySet<string>) => {
  const entry = ABILITY_TEXT_INDEX.abilities[id];
  return Boolean(
    entry &&
      readAbilityUses(id, entry, undefined).some(
        ({ isStance, stays }) =>
          isStance ||
          stays?.improved?.some(({ by, stance }) => stance && owned?.has(by)),
      ),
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

/** What the handbook calls a "transformacja" (p. 249), by its "Typ" or, for a „Forma” without one, by its text. */
export const isTransformation = (id: string) =>
  /transformacj/i.test(typeOf(id)) || isForm(id);

/** Own interpretation: every shape but the tree's is an animal's ("forma zwierzęca"). */
export const isAnimalForm = (id: string) =>
  isTransformation(id) && id !== "pathOption:druid:mowca_lasu:1:forma_drzewca";

export const isStrike = (id: string) => /\buderzenie\b/i.test(typeOf(id));
