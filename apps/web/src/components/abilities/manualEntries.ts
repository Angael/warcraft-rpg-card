/**
 * Why: the few handbook entries whose points or bonuses the player would expect on the sheet although the app does not
 * count them (campaign renewal asks about the rest), with what is left for the player to do. Keyed by handbook entry id.
 * Use in: ManualMark. Keep out: rule texts (the handbook has them) and anything the app does count.
 */
export interface ManualEntry {
  /** The part that is the player's, when the app counts the rest of the entry. */
  part?: string;
  hint: string;
}

const DETERMINATION: ManualEntry = {
  hint: "Aplikacja nie zna wyniku testu. Licznik ładunków dodasz w Zasobach: ołówek „Bonusy od MG i własne zasoby”, maksimum 7.",
};

export const MANUAL_ENTRIES: Readonly<Record<string, ManualEntry>> = {
  "ability:ludzie:determinacja": DETERMINATION,
  "ability:krolestwo_gilneas_ludzie_z_gilneas:determinacja": DETERMINATION,
  "ability:nieumarli_porzuceni_mieszkancy_lordaeronu:determinacja":
    DETERMINATION,
  "pathOption:wojownik:gladiator:7:specjalizacja_tarcze": {
    hint: "Karta nie liczy szansy na blok i nie wie, kiedy używasz tarczy. Do bloku dolicz 5, do Pancerza 1.",
  },
  "ability:protekcja:blok_tarcza": {
    hint: "Karta nie liczy szansy na blok. Do początku następnej tury dolicz do niej 10.",
  },
  "ability:protekcja:plomienna_obrona": {
    hint: "Aplikacja nie wie, czy blok lub Parada się udały. Punkt Gniewu dodaj na pasku.",
  },
  "ability:orez:prawdziwa_szarza": {
    part: "Gniew",
    hint: "Obrażenia szarży są już doliczone. Punkt Gniewu za trafienie z szarży dodaj na pasku.",
  },
  "ability:furia:kulturystyka": {
    part: "Atletyka i przeszkody",
    hint: "Obciążenie od 40 STR jest już doliczone. O drugim rzucie i podwójnych obrażeniach pamiętasz samodzielnie.",
  },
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
