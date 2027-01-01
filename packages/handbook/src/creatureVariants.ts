/**
 * Why: creatures the book describes only by another one ("Węże o tych samych statystykach, których zasięg ruchu wynosi
 * 4/7/-"): no stat block of their own, just what is different.
 * Use in: the sheet (apps/web › domain/companions/creatureCatalog.ts), called through `summons` of a `modifyAbility`
 * grant. Keyed by the entry that describes them; that id is also saved as the companion's `creatureId`, so never rename
 * one.
 * Keep out: things with only Życie (standing.ts) and creatures with a stat block (content/creatures.ts).
 * scripts/creature-variants.test.ts checks the numbers against the text.
 */
export interface CreatureVariant {
  /** The creature whose stat block it has. */
  of: string;
  name: string;
  move: string;
  charge: string;
  /** What it can do beside the abilities of `of`. */
  ability: { name: string; text: string };
}

export const CREATURE_VARIANTS: Readonly<Record<string, CreatureVariant>> = {
  "pathOption:druid:druid_kla:12:weze_to_musza_byc_weze": {
    of: "creature:sadzonka",
    name: "Wąż",
    move: "4",
    charge: "7",
    ability: {
      name: "Jad Węża",
      // No dice here: „Gruczoły Jadowe” change them, and „Wężowe Formy” always has the right ones.
      text: "Po zadaniu obrażeń nakłada Jad Węża (opis w „Wężowych Formach”).",
    },
  },
};
