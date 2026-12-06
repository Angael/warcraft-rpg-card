/**
 * Frozen v1 data for the save migrator only. Never regenerate; never import
 * from sheet code.
 * Every v1 ability edit in the players' saves (3 users, the 12.2026 exports), reviewed by hand. Each listed edit is something the v2 rules now show by themselves, so the v1→v2 migrator drops it instead of moving it into the ability's note, whatever its wording, when the character has the covering rule. Edits not listed here still go to the note. Delete with the migrator.
 */

export interface KnownV1AbilityEdit {
  abilityId: string;
  field: string;
  coveredBy: string;
  coveredByName: string;
  why: string;
}

export const KNOWN_V1_ABILITY_EDITS: readonly KnownV1AbilityEdit[] = [
  {
    abilityId: "school:dzikosc:forma_kota",
    field: "description",
    coveredBy: "pathOption:druid:druid_kla:1:wezowe_formy",
    coveredByName: "Wężowe Formy",
    why: "Sali (Druid Kła): Forma Kota with the Wężowe Formy text pasted in (every copy of her save, incl. an older cut-off one). The card now shows Forma Kobry's own text.",
  },
  {
    abilityId: "school:odnowienie:orzezwienie",
    field: "description",
    coveredBy: "talent:druid:5:symbioza",
    coveredByName: "Symbioza",
    why: "Sali: Symbioza applied by hand (energy for the caster too, no cost); the cooldown was left at 4 turns by mistake. The card now shows Symbioza's cost and cooldown.",
  },
];
