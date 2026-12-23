/**
 * Why: the few handbook entries whose resources the app does not count (campaign renewal asks about the rest), with
 * what is left for the player to do. Keyed by handbook entry id.
 * Use in: ManualMark. Keep out: rule texts (the handbook has them) and anything the app does count.
 */
export interface ManualEntry {
  /** The part that is the player's, when the app counts the rest of the entry. */
  part?: string;
  hint: string;
}

export const MANUAL_ENTRIES: Readonly<Record<string, ManualEntry>> = {
  "pathOption:wojownik:berserker:23:niepohamowany_szal": {
    hint: "Aplikacja nie podwaja Gniewu w szale. Dodaj go na pasku.",
  },
  "ability:cien:forma_cienia": {
    part: "Forma Pustki",
    hint: "Aplikacja nie odejmuje punktu Energii (lub Życia) za turę w Formie Pustki. Odejmij go na pasku.",
  },
  "ability:zakazana_ksiega_nekromancji:udreczone_fragmenty": {
    hint: "Aplikacja nie liczy Fragmentów Duszy. Punkt Życia lub Energii na koniec tury dodaj na pasku.",
  },
  "pathOption:mag:akolita_kultu_potepionych:22:nekrolord": {
    hint: "Aplikacja nie liczy Fragmentów Duszy. Życie i Energię na koniec tury dodaj na pasku.",
  },
  "ability:zakazana_ksiega_nekromancji:kolekcjoner_dusz": {
    hint: "Aplikacja nie liczy Fragmentów Duszy. Gdy zatrzymasz Dusze po walce, cofnij na pasku powrót Kondycji i Przygotowania.",
  },
  "pathOption:majster:inzynieria_plagi:12:duma_konstruktora": {
    part: "Fragment Dusz, Osłona i Szaleństwo",
    hint: "Aplikacja pyta i dodaje tylko Życie, Energię i Kondycję. Resztę dolicz samodzielnie.",
  },
};
