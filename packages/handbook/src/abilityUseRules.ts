/**
 * How abilities are used where the printed lines do not say it (abilityUses.ts reads the rest). Keyed by entry id.
 * Every value comes from the entry's own text; `at` repeats its heading or list item word for word.
 */
import type { UseEntry } from "./abilityUses.ts";

export const ABILITY_USES: Readonly<Record<string, UseEntry>> = {
  // Races and origins
  "ability:ludzie:determinacja": { byHand: ["wszystkie ładunki Determinacji"] },
  "ability:gnomy:mistrzowie_ucieczki": {
    options: [
      {
        id: "energy",
        label: "Energia",
        cost: [
          { resource: "energy", amount: 2 },
          { resource: "stamina", amount: 1 },
        ],
      },
      {
        id: "rage",
        label: "Gniew",
        cost: [
          { resource: "rage", amount: 2 },
          { resource: "stamina", amount: 1 },
        ],
      },
    ],
  },
  "ability:krolestwo_gilneas_ludzie_z_gilneas:determinacja": {
    byHand: ["wszystkie ładunki Determinacji"],
  },
  "ability:draenei_zlamani:sciezka_przez_cienie": {
    stays: { single: true, minutes: 10 },
  },
  "ability:plemiona_trolli_trolle_gurubashi:berserker": {
    limits: [{ times: 1, every: 1, unit: "hour" }],
  },
  "ability:nieumarli_porzuceni_mieszkancy_lordaeronu:determinacja": {
    byHand: ["wszystkie ładunki Determinacji"],
  },
  "ability:trolle_mrocznej_wloczni:patroni_lowcow_cieni": {
    actions: [
      {
        at: "Legba, Loa Szybkości",
        verb: "Przyspiesz",
        certain: true,
        limits: [{ times: 1, every: 1, unit: "hour" }],
      },
      {
        at: "Lukou, Pani Uzdrowienia",
        verb: "Uzdrów",
        certain: true,
        limits: [{ times: 1, every: 4, unit: "turn" }],
      },
    ],
  },
  "ability:tortollanie:pancerna_skorupa": {
    byHand: ["6 ładunków Utwardzenia"],
  },
  "ability:plemiona_trolli_trolle_zandalari:kraina_bogow": {
    actions: [
      {
        at: "Krag’wa, Pan Żab",
        verb: "Odnów",
        certain: true,
        limits: [{ times: 1, every: 1, unit: "hour" }],
      },
      {
        at: "Jani, Władca Śmieci",
        verb: "Szukaj",
        certain: false,
        limits: [{ times: 1, every: 1, unit: "day" }],
      },
    ],
  },
  "ability:murloki:dlugim_marszem_zycie_jest": {
    actions: [
      {
        at: "Poziom 7: Gotowość do Reprodukcji",
        verb: "Wykluj",
        certain: true,
        calls: true,
        stays: { single: true },
      },
      {
        at: "Murlok Wyrocznia",
        verb: "Odnów",
        certain: true,
        limits: [{ times: 1, every: 4, unit: "turn" }],
      },
    ],
  },
  "ability:jinyu_jinyu_z_pearlfin:strumien_swiadomosci": {
    limits: [{ times: 1, every: 1, unit: "day" }],
  },
  "ability:grummle:grummlo_plecak": {
    cost: [{ resource: "stamina", amount: 1 }],
  },
  "ability:smoczy_sluzebnicy_smocze_pomioty:drakoniczna_wiedza": {
    limits: [{ times: 3, every: 1, unit: "day" }],
  },
  "ability:niffeni:rzut_smrodkiem": {
    byHand: ["śmierdzący obiekt"],
    stays: { minutes: 1440 },
  },

  // Paths · wojownik
  "pathOption:wojownik:berserker:23:niepohamowany_szal": {
    limits: [{ times: 1, every: 1, unit: "hour" }],
    stays: { single: true, turns: 2 },
  },
  "pathOption:wojownik:wojownik_zywiolow:4:dary_zywiolow": {
    stays: { single: true, turns: 10 },
  },
  "pathOption:wojownik:karczemny_awanturnik:8:pijany_zwyciezca": {
    actions: [
      {
        at: "Aktywacja „Pijanego Zwycięzcy”",
        verb: "Aktywuj",
        certain: true,
        limits: [{ times: 1, every: 1, unit: "hour" }],
        stays: { single: true, minutes: 1 },
      },
      {
        at: "każde kolejne użycie",
        verb: "Powtórz",
        certain: true,
        cost: [{ resource: "preparation", amount: 1 }],
        stays: { single: true, minutes: 1 },
      },
    ],
  },
  "pathOption:wojownik:kowal_wojenny:1:ostrzenie_i_przygotowanie_broni": {
    cost: [{ resource: "preparation", amount: 1 }],
    stays: { minutes: 1440 },
    verb: "Wzmocnij",
  },
  "pathOption:wojownik:kowal_wojenny:8:kucie_na_miare": {
    cost: [{ resource: "preparation", amount: 4 }],
    certain: false,
    verb: "Wzmocnij",
  },
  "pathOption:wojownik:kowal_wojenny:13:kunsztowna_bron": {
    actions: [
      {
        at: "możesz ulepszyć broń",
        verb: "Ulepsz",
        certain: false,
        cost: [{ resource: "preparation", amount: 6 }],
      },
      {
        at: "Broń można aktywować",
        verb: "Aktywuj",
        certain: true,
        limits: [{ times: 1, every: 10, unit: "minute" }],
      },
    ],
  },
  "pathOption:wojownik:kowal_wojenny:13:kunsztowna_tarcza": {
    actions: [
      {
        at: "Kowal ma możliwość",
        verb: "Ulepsz",
        certain: false,
        cost: [{ resource: "preparation", amount: 6 }],
      },
      {
        at: "po nieudanej próbie",
        verb: "Osłoń",
        certain: true,
        limits: [{ times: 1, every: 10, unit: "minute" }],
      },
    ],
  },
  "pathOption:wojownik:kowal_wojenny:17:runiczne_wzmocnienia": {
    byHand: ["1 runa"],
    verb: "Aktywuj",
  },
  "pathOption:wojownik:dziki_barbarzynca:4:zwierzeca_adaptacja": {
    cost: [{ resource: "stamina", amount: 1 }],
    stays: { single: true },
  },
  "pathOption:wojownik:dziki_barbarzynca:12:zwierzecy_ryk": {
    stays: { single: true },
  },
  "pathOption:wojownik:zolnierz_upadlych:4:nieuchronna_smierc": {
    certain: false,
    byHand: ["+1d4 Szaleństwa"],
  },
  "pathOption:wojownik:zolnierz_upadlych:9:w_objeciach_smierci": {
    cost: [{ resource: "runicPower", amount: 2 }],
    byHand: ["+1d4 Szaleństwa"],
    limits: [{ times: "1+1/25 Szaleństwa", every: 1, unit: "day" }],
  },
  "pathOption:wojownik:piesniarz_bitewny:11:bardowska_inspiracja": {
    cost: [{ resource: "preparation", amount: 1 }],
    certain: false,
    stays: { minutes: 1440 },
  },
  "pathOption:wojownik:piesniarz_bitewny:7:mocny_akord": {
    cost: [{ resource: "triumph", amount: 1 }],
  },
  "pathOption:wojownik:technologiczna_piechota:8:przyciagniecie_magnetyczne": {
    certain: false,
  },
  "pathOption:wojownik:technologiczna_piechota:1:technologiczne_bronie": {
    cost: [{ resource: "preparation", amount: 1 }],
    byHand: ["części mechaniczne warte 10 srebra"],
  },
  "pathOption:wojownik:technologiczna_piechota:14:mech_pancerz": {
    actions: [
      {
        at: "Wejście i wyjście",
        verb: "Wsiądź",
        certain: true,
        stays: { single: true },
      },
      {
        at: "Koszt budowy",
        verb: "Zbuduj",
        certain: true,
        cost: [{ resource: "preparation", amount: 2 }],
        byHand: ["10 żelaza", "części o wartości 6 złota"],
      },
      {
        at: "Naprawa wymaga",
        verb: "Napraw",
        certain: true,
        cost: [{ resource: "scrap", amount: 1 }],
        per: { label: "Brakujące 10 Życia" },
      },
    ],
  },
  "pathOption:wojownik:technologiczna_piechota:4:obuwie_odrzutowe": {
    limits: [{ times: 1, every: 1, unit: "hour" }],
  },

  // Paths · paladyn
  "pathOption:paladyn:rycerz_srebrnej_dloni:1:spowiednik": {
    byHand: ["10 Punktów Doświadczenia spowiadanego"],
  },
  "pathOption:paladyn:lamacz_zaklec:1:ochrona_od_magii": {
    cost: [{ resource: "energy", amount: 2 }],
    certain: false,
  },
  "pathOption:paladyn:lamacz_zaklec:22:lamiaca_pieczec": { certain: false },
  "pathOption:paladyn:kleryk_kuzni:4:walka_oburacz": {
    certain: false,
    limits: [{ times: 1, every: 1, unit: "turn" }],
    verb: "Atakuj",
  },
  "pathOption:paladyn:kleryk_kuzni:18:golem_kuzni": {
    byHand: ["surowce za 15 złotych monet"],
    stays: { single: true },
    verb: "Wykuj",
  },
  "pathOption:paladyn:obronca:12:blogoslawiony_orez": {
    stays: { minutes: 1440 },
  },
  "pathOption:paladyn:smoczy_czempion:7:opiekun_leza": {
    cost: [{ resource: "stamina", amount: 2 }],
  },

  // Paths · lowca
  "pathOption:lowca:wybraniec_dzikich_ostepow:16:duch_zwiadowca": {
    limits: [{ times: 1, every: 1, unit: "hour" }],
    stays: { minutes: "10+1/2 SPT" },
  },
  "pathOption:lowca:wladca_bestii:12:dotyk_przyjaciela": {
    cost: [{ resource: "energy", amount: 3 }],
  },
  "pathOption:lowca:wladca_bestii:16:nie_padaj": {
    limits: [{ times: 1, every: 1, unit: "hour" }],
  },
  "pathOption:lowca:wladca_bestii:22:wezwanie_wladcy": { stays: {} },
  "pathOption:lowca:jazda_partyzancka:12:sidla": {
    limits: [{ times: 1, every: 1, unit: "hour" }],
  },
  "pathOption:lowca:szalony_naukowiec:1:nieoczekiwane_modyfikacje": {
    cost: [{ resource: "preparation", amount: 4 }],
    verb: "Opracuj",
  },
  "pathOption:lowca:szalony_naukowiec:3:technologiczne_bronie": {
    cost: [{ resource: "preparation", amount: 1 }],
    byHand: ["części mechaniczne warte 10 srebra"],
  },
  "pathOption:lowca:szalony_naukowiec:8:miotacz_spreju": {
    cost: [{ resource: "preparation", amount: 1 }],
    byHand: ["składniki za 5 srebra"],
    verb: "Załaduj",
  },
  "pathOption:lowca:szalony_naukowiec:8:tasak_oscylacyjny": {
    actions: [
      {
        at: "Możesz aktywować swoją broń",
        verb: "Aktywuj",
        certain: true,
        stays: { single: true, turns: 3 },
      },
      {
        at: "Po użyciu modyfikację",
        verb: "Naładuj",
        certain: true,
        cost: [{ resource: "preparation", amount: 1 }],
        byHand: ["składniki za 3 srebra"],
      },
    ],
  },
  "pathOption:lowca:szalony_naukowiec:14:eksperymenty_biologiczne": {
    cost: [{ resource: "preparation", amount: 1 }],
    byHand: ["składniki za 20 srebra"],
  },
  "pathOption:lowca:lowca_glow:1:elastyczna_taktyka": {
    limits: [{ times: 3, every: 1, unit: "turn" }],
  },
  "pathOption:lowca:lowca_glow:3:specjalizacja_oszczepy": {
    cost: [{ resource: "energy", amount: 1 }],
  },
  "pathOption:lowca:lowca_glow:22:gilotyna": {
    cost: [{ resource: "energy", amount: 4 }],
    certain: false,
  },
  "pathOption:lowca:demoniczny_tropiciel:4:chmara_krukow": {
    stays: { single: true, minutes: 10 },
  },
  "pathOption:lowca:demoniczny_tropiciel:16:pieczecie_lowne": {
    cost: [{ resource: "energy", amount: 3 }],
  },
  "pathOption:lowca:demoniczny_tropiciel:22:forma_demona": {
    stays: { single: true, turns: 10 },
  },
  "pathOption:lowca:demoniczny_tropiciel:22:zwierzeca_forma_demona": {
    cost: [{ resource: "energy", amount: 2 }],
    stays: { single: true, turns: 10 },
    byHand: ["2 Kondycji towarzysza"],
  },
  "pathOption:lowca:treser_cyrkowy:10:sprawne_smaganie_mistrz_przetrwania": {
    limits: [{ times: "3+1/10 CHA", every: 1, unit: "day" }],
    stays: { single: true },
    verb: "Wyznacz",
  },
  "pathOption:lowca:treser_cyrkowy:7:zawiniecie": {
    certain: false,
    limits: [
      { times: 1, every: 4, unit: "turn" },
      { times: "1+1/20 CHA", every: 1, unit: "day" },
    ],
  },
  "pathOption:lowca:treser_cyrkowy:10:jak_w_jablko_na_glowie_strzelec_wyborowy":
    {
      limits: [{ times: "3+1/10 CHA", every: 1, unit: "day" }],
      stays: { single: true },
      verb: "Wyznacz",
    },
  "pathOption:lowca:treser_cyrkowy:23:przedstawienie_musi_trwac": {
    cost: [{ resource: "preparation", amount: 1 }],
  },

  // Paths · lotr
  "pathOption:lotr:zawodowiec:4:perfekcyjna_metoda": {
    certain: false,
    limits: [{ times: 1, every: 1, unit: "turn" }],
  },
  "pathOption:lotr:msciciel:21:awatar_zemsty": {
    stays: { single: true, turns: 3 },
  },
  "pathOption:lotr:msciciel:3:prywatna_vendetta": {
    cost: [{ resource: "preparation", amount: 1 }],
  },
  "pathOption:lotr:szybkostrzelny:1:podwojny_ostrzal": {
    certain: false,
    limits: [{ times: 1, every: 1, unit: "turn" }],
    verb: "Strzel",
  },
  "pathOption:lotr:szybkostrzelny:7:przeslizg": {
    cost: [{ resource: "stamina", amount: 1 }],
    certain: false,
  },
  "pathOption:lotr:szybkostrzelny:14:rozstrzelanie": {
    cost: [],
    byHand: ["6 ekscytacji (broń jednoręczna) albo 9 (dwuręczna)"],
    options: [
      {
        id: "oneHanded",
        label: "Jednoręczna",
        cost: [{ resource: "energy", amount: 4 }],
      },
      {
        id: "twoHanded",
        label: "Dwuręczna",
        cost: [{ resource: "energy", amount: 6 }],
      },
    ],
  },
  "pathOption:lotr:szybkostrzelny:17:ostrzal_na_oslep": {
    stays: {
      single: true,
      turns: 3,
      upkeep: [{ resource: "energy", amount: 2 }],
    },
    byHand: ["6 Ekscytacji, potem 3 za podtrzymanie"],
  },
  "pathOption:lotr:szybkostrzelny:22:taniec_smierci": {
    cost: [],
    byHand: ["9 ekscytacji (broń jednoręczna) albo 12 (dwuręczna)"],
    options: [
      {
        id: "oneHanded",
        label: "Jednoręczna",
        cost: [{ resource: "energy", amount: 6 }],
      },
      {
        id: "twoHanded",
        label: "Dwuręczna",
        cost: [{ resource: "energy", amount: 9 }],
      },
    ],
  },
  "pathOption:lotr:blazen:1:jazda_na_monocyklu": {
    stays: { single: true },
    verb: "Wsiądź",
  },
  "pathOption:lotr:blazen:3:sztuczki_festynowe": {
    limits: [{ times: 2, every: 1, unit: "turn" }],
    verb: "Wyjmij",
  },
  "pathOption:lotr:blazen:14:podla_obelga": {
    cost: [{ resource: "energy", amount: 1 }],
    certain: false,
  },
  "pathOption:lotr:przedsiebiorca:9:filia": {
    byHand: ["40 srebra"],
    verb: "Zbuduj",
  },
  "pathOption:lotr:przedsiebiorca:17:koneksje_z_silami_porzadku": {
    limits: [{ times: 1, every: 1, unit: "day" }],
  },
  "pathOption:lotr:zwadzca:14:uczciwy_pojedynek": { stays: {} },
  "pathOption:lotr:zwadzca:21:idealna_kontra": {
    limits: [{ times: "2+1/10 AGY", every: 1, unit: "day" }],
  },
  "pathOption:lotr:komandos:1:tajemna_strzala": {
    cost: [{ resource: "energy", amount: 3 }],
  },
  "pathOption:lotr:bukanier:6:beczka_prochu": {
    actions: [
      {
        at: "możesz postawić Beczkę Prochu",
        verb: "Postaw",
        certain: true,
        byHand: ["1 Beczka Prochu"],
      },
      {
        at: "Do wykonania 2 beczek",
        verb: "Wytwórz",
        certain: true,
        cost: [{ resource: "preparation", amount: 1 }],
        byHand: ["naczynie i proch"],
      },
    ],
  },

  // Paths · kaplan
  "pathOption:kaplan:wyznawca_swietego_swiatla:1:spowiednik": {
    byHand: ["10 Punktów Doświadczenia spowiadanego"],
  },
  "pathOption:kaplan:wyznawca_swietego_swiatla:16:flary": {
    byHand: ["1 Kula Mocy Światłości"],
  },
  // The three casting turns cost 3 each. The open gate itself has no upkeep.
  "pathOption:kaplan:kultysta_przedwiecznych_bogow:23:wrota_nyalotha": {
    cost: [{ resource: "energy", amount: 9 }],
    stays: { turns: 9 },
  },
  "pathOption:kaplan:kaplan_tytanow:16:zywiolak_swiata": { stays: {} },
  "pathOption:kaplan:kaplan_tytanow:16:zywiolak_tajemny": { stays: {} },
  // Constructs are only one of three possible outcomes.
  "pathOption:kaplan:kaplan_tytanow:23:moc_opiekunow": { calls: null },
  "pathOption:kaplan:kaplan_dzikich_bogow:1:opieka_bogow": {
    actions: [
      { at: "Przerzut", verb: "Ponów", certain: true, byHand: ["2 PO"] },
      {
        at: "Zadanie obrażeń",
        verb: "Wzmocnij",
        certain: true,
        byHand: ["1 PO"],
      },
      { at: "Regeneracja", verb: "Odnów", certain: true, byHand: ["1 PO"] },
      { at: "Powstanie", verb: "Powstań", certain: true, byHand: ["2 PO"] },
    ],
  },
  "pathOption:kaplan:kaplan_dzikich_bogow:21:boski_opiekun": {
    cost: [{ resource: "preparation", amount: 1 }],
    verb: "Przyzwij",
  },
  "pathOption:kaplan:krwawy_apostol:12:kula_krwi": {
    actions: [
      {
        at: "masz możliwość przeprowadzenia rytuału",
        verb: "Wytwórz",
        certain: true,
        stays: { single: true, minutes: 1440 },
      },
      {
        at: "Jako akcję [Inną]",
        verb: "Uzdrów",
        certain: true,
        byHand: ["d8+1/20 SPT Życia Kuli"],
      },
    ],
  },
  "pathOption:kaplan:krwawy_apostol:21:krwawy_ksiezyc": {
    cost: [{ resource: "health", amount: 10 }],
    stays: { single: true, turns: 5 },
  },
  "pathOption:kaplan:zawierzony_smokom:1:smocze_skrzydla": {
    stays: { minutes: 10 },
  },
  "pathOption:kaplan:zawierzony_smokom:16:rytualy_obroncow_azeroth": {
    cost: [{ resource: "preparation", amount: 2 }],
  },
  "pathOption:kaplan:lowca_cieni:4:strzaly_urokow": {
    cost: [{ resource: "preparation", amount: 1 }],
    byHand: ["1 sztuka amunicji"],
    verb: "Zaklnij",
  },
  "pathOption:kaplan:lowca_cieni:13:mojo_mysliwych": {
    limits: [{ times: 1, every: 1, unit: "turn" }],
    cost: [{ resource: "stamina", amount: 1 }],
    verb: "Celuj",
  },
  "pathOption:kaplan:lowca_cieni:19:strzaly_wiekszych_urokow": {
    cost: [{ resource: "preparation", amount: 2 }],
    byHand: ["1 strzała"],
    verb: "Zaklnij",
  },
  "pathOption:kaplan:prorok:1:jasnowidzenie": {
    limits: [{ times: 1, every: 1, unit: "turn" }],
  },
  "pathOption:kaplan:prorok:4:zamyslenie_proroka": {
    limits: [{ times: 1, every: 1, unit: "day" }],
  },
  "pathOption:kaplan:straznik_umarlych:12:laska_smierci": "none",
  "pathOption:kaplan:straznik_umarlych:21:wsparcie_poleglych": {
    cost: [
      { resource: "energy", amount: 6 },
      { resource: "preparation", amount: 1 },
    ],
    stays: { turns: 10 },
  },
  "pathOption:kaplan:dziedzic_starozytnych:6:plaga_krwi": {
    cost: [{ resource: "preparation", amount: 3 }],
    stays: {},
  },
  "pathOption:kaplan:dziedzic_starozytnych:6:plaga_szaranczy": {
    cost: [{ resource: "preparation", amount: 1 }],
    stays: { single: true, turns: 4 },
  },
  "pathOption:kaplan:dziedzic_starozytnych:6:plaga_zab": {
    cost: [
      { resource: "preparation", amount: 1 },
      { resource: "energy", amount: 4 },
    ],
    stays: { turns: "1/10 SPT" },
  },
  "pathOption:kaplan:dziedzic_starozytnych:11:zmumifikowani_straznicy": {
    calls: "together",
    stays: { turns: 10 },
  },
  "pathOption:kaplan:dziedzic_starozytnych:22:tytaniczny_kolos": {
    cost: [{ resource: "preparation", amount: 2 }],
    byHand: ["1 Kryształ Magiczny"],
    stays: { single: true, minutes: 1440 },
  },
  "pathOption:kaplan:mentalista:3:uleczona_jazn": {
    byHand: ["1 j. Pyłu Magicznego"],
  },
  "pathOption:kaplan:mentalista:12:manipulacja_emocji": {
    cost: [
      { resource: "energy", amount: 3 },
      { resource: "preparation", amount: 1 },
    ],
  },
  "pathOption:kaplan:kaplan_banku_swiatowego:4:slowo_mocy_inflacja": {
    cost: [{ resource: "preparation", amount: 2 }],
    certain: false,
  },
  "pathOption:kaplan:kaplan_banku_swiatowego:4:slowo_mocy_deflacja": {
    stays: { single: true },
  },
  "pathOption:kaplan:kaplan_banku_swiatowego:14:slowo_mocy_ubezpieczenie": {
    byHand: ["10 srebrnych monet"],
    stays: { single: true },
  },
  "pathOption:kaplan:kaplan_banku_swiatowego:10:slowo_cienia_wyzysk": {
    actions: [
      {
        at: "Postać może użyć 4 ładunków",
        verb: "Wyssij",
        certain: true,
        byHand: ["4 ładunki Wyzysku"],
      },
      {
        at: "Postać może poświęcić 6 ładunków",
        verb: "Odnów",
        certain: true,
        byHand: ["6 ładunków Wyzysku"],
        limits: [{ times: 1, every: 1, unit: "day" }],
      },
    ],
  },
  "pathOption:kaplan:opiekun_swietych_plomieni:14:plomien_nadziei": {
    limits: [{ times: "1+1/15 SPT", every: 1, unit: "hour" }],
  },
  "pathOption:kaplan:opiekun_swietych_plomieni:14:samobiczowanie": {
    cost: [{ resource: "preparation", amount: 1 }],
    stays: { single: true, minutes: 1440 },
  },
  "pathOption:kaplan:opiekun_swietych_plomieni:23:osad_swiatlosci": {
    limits: [{ times: 1, every: 5, unit: "turn" }],
  },
  "pathOption:kaplan:opiekun_swietych_plomieni:23:duch_swietych_plomieni": {
    cost: [{ resource: "energy", amount: 12 }],
    stays: { turns: 10 },
  },
  "pathOption:kaplan:kaplan_uczty:1:blogoslawiony_posilek": {
    cost: [{ resource: "preparation", amount: 1 }],
    stays: {},
  },
  "pathOption:kaplan:kaplan_uczty:10:swiete_slowo_przejedzenie": {
    stays: { turns: 2 },
  },

  // Paths · mnich
  "pathOption:mnich:droga_duszy:1:duchowa_manifestacja": {
    stays: { single: true },
  },
  "pathOption:mnich:droga_ostrza:15:lustrzane_odbicia": {
    stays: { single: true, turns: 3 },
  },
  "pathOption:mnich:droga_ostrza:22:przedluzenie_istnienia": {
    limits: [{ times: 1, every: 1, unit: "turn" }],
    cost: [{ resource: "energy", amount: 2 }],
  },
  "pathOption:mnich:droga_rownowagi:10:ziemia_zawodowy_alkoholik": {
    cost: [
      { resource: "energy", amount: 1 },
      { resource: "stamina", amount: 1 },
    ],
  },
  "pathOption:mnich:droga_rownowagi:15:strefa_zakazana": {
    stays: { turns: 3 },
  },
  "pathOption:mnich:droga_rownowagi:15:strefa_bez_wyjscia": {
    stays: { turns: 3 },
  },
  "pathOption:mnich:droga_cieni:4:szkolenie_w_walce_zasiegowej": {
    actions: [
      {
        at: "Zyskuje możliwość dokonania wymiany broni",
        verb: "Zmień broń",
        certain: true,
        limits: [{ times: "3+1/5 poziomu", every: 1, unit: "day" }],
      },
      {
        at: "Kiedy spełniasz wymagania",
        verb: "Celuj",
        certain: true,
        limits: [{ times: 1, every: 1, unit: "turn" }],
      },
    ],
  },
  "pathOption:mnich:droga_cieni:11:ruch_cieni": {
    cost: [{ resource: "preparation", amount: 1 }],
  },
  "pathOption:mnich:droga_cieni:16:zaslona_cieni": { stays: { turns: 5 } },
  "pathOption:mnich:droga_niebian:1:niebianskie_style": {
    stays: { single: true },
    isStance: true,
    verb: "Aktywuj",
  },
  "pathOption:mnich:droga_niebian:4:plynne_przejscia": {
    cost: [{ resource: "stamina", amount: 2 }],
    limits: [{ times: 1, every: 1, unit: "turn" }],
  },
  "pathOption:mnich:droga_piesci:4:fala": {
    actions: [
      {
        at: "„Regeneracja”",
        verb: "Uzdrów",
        certain: true,
        byHand: ["3 ładunki Fali"],
      },
      {
        at: "„Uderzenie”",
        verb: "Atakuj",
        certain: false,
        byHand: ["3 ładunki Fali"],
      },
      {
        at: "„Olśnienie”",
        verb: "Odnów",
        certain: true,
        byHand: ["3 ładunki Fali"],
      },
    ],
  },
  "pathOption:mnich:droga_piesci:21:ciosy_grzmotu": {
    cost: [{ resource: "energy", amount: 1 }],
    certain: false,
  },
  "pathOption:mnich:droga_piesci:21:wewnetrzny_smok": {
    cost: [{ resource: "energy", amount: 3 }],
  },
  "pathOption:mnich:droga_piesci:8:piesc_tygrysa": {
    cost: [{ resource: "energy", amount: 4 }],
    certain: false,
  },
  "pathOption:mnich:droga_ziol:8:infuzowany_alkohol": {
    cost: [{ resource: "preparation", amount: 1 }],
    byHand: ["zioła potrzebne do stworzenia mikstury"],
    stays: { single: true, minutes: 2880 },
  },
  "pathOption:mnich:droga_pokoju:22:wezwanie_podniebnego_weza": {
    cost: [{ resource: "preparation", amount: 2 }],
    stays: { minutes: 540 },
  },
  "pathOption:mnich:droga_pokoju:22:strefa_zen": { stays: { turns: 2 } },
  "pathOption:mnich:droga_pokoju:4:poczestunek": {
    byHand: ["prowiant na 0,25 dnia"],
  },
  "pathOption:mnich:droga_pokoju:4:wytracenie": {
    certain: false,
    limits: [{ times: 1, every: 4, unit: "turn" }],
  },
  "pathOption:mnich:droga_burzy_ziemi_i_ognia:1:burza_ziemia_i_ogien": {
    stays: { single: true, turns: 10 },
  },

  // Paths · druid
  "pathOption:druid:nauki_cenariusa:7:dar_lunozwierza": {
    cost: [{ resource: "preparation", amount: 1 }],
    stays: { single: true },
  },
  "pathOption:druid:nauki_cenariusa:13:basniowy_ogien": {
    stays: { turns: "1+1/20 SPT" },
  },
  "pathOption:druid:nauki_cenariusa:13:opiekun_kniei": {
    limits: [{ times: 1, every: 1, unit: "turn" }],
  },
  "pathOption:druid:nauki_cenariusa:21:cyklon": {
    stays: { turns: "3+1/20 INT" },
  },
  "pathOption:druid:mowca_lasu:8:zalesianie": {
    stays: { single: true, turns: 5 },
  },
  "pathOption:druid:mowca_lasu:19:rozsiewanie": {
    byHand: ["obudzona Sadzonka"],
  },
  // The attack summons automatically. The limited action consumes a sapling.
  "pathOption:druid:mowca_lasu:19:namaszczenie_matecznika": {
    calls: null,
    byHand: ["obudzona Sadzonka"],
  },
  "pathOption:druid:mowca_lasu:19:forma_pradrzewca": {
    byHand: ["obudzona Sadzonka"],
  },
  "pathOption:druid:mieszkaniec_moczarow:1:zywiolak_moczarow": {
    certain: false,
    stays: { single: true },
    byHand: ["−5 maksymalnej Energii"],
  },
  "pathOption:druid:mieszkaniec_moczarow:22:zywotnosc_moczarow": {
    stays: { turns: 4 },
  },
  "pathOption:druid:druid_koszmaru:1:koszmarne_odbicie": {
    limits: [{ times: 1, every: 1, unit: "turn" }],
    byHand: ["+1d6 Szaleństwa"],
  },
  "pathOption:druid:druid_koszmaru:15:cialo_koszmarow": {
    stays: { single: true },
  },
  "pathOption:druid:druid_plomieni:16:portal_krainy_ognia": {
    byHand: ["7 Kryształów Magicznych"],
  },
  "pathOption:druid:adept_astromancji:1:materia_miedzygwiezdna": {
    byHand: ["2 GP lub 4 GP za Punkt Przeznaczenia"],
    limits: [{ times: 1, every: 1, unit: "turn" }],
  },
  "pathOption:druid:adept_astromancji:15:wyladowanie": {
    byHand: ["wszystkie posiadane GP"],
  },
  "pathOption:druid:druid_kla:22:oczyszczony_druid_kla": {
    calls: "together",
    stays: { turns: 10 },
  },
  "pathOption:druid:kaznodzieja_xaviusa:1:chaotyczne_duchy_natury": "none",

  // Paths · szaman
  "pathOption:szaman:szaman_bitewny:3:furia_przodkow": {
    actions: [
      { at: "Przelanie", verb: "Odnów", certain: true, byHand: ["4 Furii"] },
      {
        at: "Przyspieszenie",
        verb: "Przyspiesz",
        certain: true,
        byHand: ["4 Furii"],
      },
      {
        at: "Naładowanie",
        verb: "Wzmocnij",
        certain: true,
        byHand: ["6 Furii"],
      },
    ],
  },
  "pathOption:szaman:prorok:1:jasnowidzenie": {
    limits: [{ times: 1, every: 1, unit: "turn" }],
  },
  "pathOption:szaman:prorok:4:pytanie_do_duchow": {
    limits: [{ times: 1, every: 1, unit: "day" }],
  },
  "pathOption:szaman:elementalista_kregu_ziemi:9:echo_swiata": "none",
  "pathOption:szaman:mroczny_szaman:13:degenerujacy_cien_jesli_posiadasz_100_punktow":
    {
      cost: [
        { resource: "energy", amount: 3 },
        { resource: "stamina", amount: 2 },
      ],
    },
  "pathOption:szaman:mroczny_szaman:7:ewolucyjny_odrzut": "none",
  "pathOption:szaman:mroczny_szaman:19:koszmarny_szlam": {
    cost: [{ resource: "energy", amount: 5 }],
    byHand: ["2 PE"],
    stays: { minutes: 10 },
  },
  "pathOption:szaman:mroczny_szaman:19:nova_pustki_i_zepsucia_wywolujesz_wybuch":
    { stays: { turns: 10 } },
  "pathOption:szaman:wiedzma:8:soki_wrogow": {
    actions: [
      {
        at: "możesz uwarzyć dawkę",
        verb: "Uwarz",
        certain: true,
        cost: [{ resource: "preparation", amount: 1 }],
        byHand: ["pozostałości pokonanego wroga"],
      },
      {
        at: "Wypicie innego eliksiru",
        verb: "Wypij",
        certain: true,
        byHand: ["1 dawka eliksiru"],
        stays: { single: true, minutes: 1440 },
      },
    ],
  },
  "pathOption:szaman:wiedzma:8:soki_przyjaciela": { stays: { minutes: 1440 } },
  "pathOption:szaman:wiedzma:14:dziki_kociol": {
    limits: [
      { times: 3, every: 1, unit: "day" },
      { times: 1, every: 1, unit: "turn" },
    ],
  },
  "pathOption:szaman:wiedzma:19:rytual_plag": {
    cost: [{ resource: "preparation", amount: 6 }],
    stays: {},
  },
  "pathOption:szaman:stroz_duchow_dziczy:4:duchy_dzikich_ostepow": {
    cost: [{ resource: "preparation", amount: 1 }],
  },
  "pathOption:szaman:stroz_duchow_dziczy:7:esencja_przyjaznych_duchow": {
    cost: [{ resource: "energy", amount: 2 }],
    byHand: ["+1 Energii za każdy dodatkowy cel"],
    stays: { turns: 3 },
  },
  "pathOption:szaman:stroz_duchow_dziczy:13:szybkie_przemiany": {
    cost: [
      { resource: "stamina", amount: 2 },
      { resource: "energy", amount: 4 },
    ],
    limits: [{ times: 1, every: 3, unit: "turn" }],
  },
  "pathOption:szaman:medrzec_glebin:19:rytual_blogoslawienstwa_wod": {
    cost: [{ resource: "preparation", amount: 6 }],
    stays: {},
  },
  "pathOption:szaman:kultysta_mlota_zmierzchu:1:moc_elementium": {
    cost: [{ resource: "preparation", amount: 1 }],
    verb: "Nasyć",
  },
  "pathOption:szaman:mowca_duchow:1:duchowy_wir": {
    actions: [
      {
        at: "Kiedy rzucisz z sukcesem zdolność leczącą",
        verb: "Wzmocnij",
        certain: true,
        byHand: ["2 WD"],
      },
      {
        at: "Kiedy rzucisz z sukcesem zdolność zadającą",
        verb: "Wzmocnij",
        certain: true,
        byHand: ["2 WD"],
      },
      {
        at: "Możesz wykonać dodatkowy",
        verb: "Atakuj",
        certain: false,
        limits: [{ times: 1, every: 1, unit: "turn" }],
        byHand: ["4 WD"],
      },
      {
        at: "Regenerujesz 1 Punkt Przeznaczenia",
        verb: "Odnów",
        certain: true,
        byHand: ["3 WD"],
      },
      {
        at: "Kiedy otrzymujesz obrażenia",
        verb: "Osłoń",
        certain: true,
        byHand: ["4 WD"],
      },
    ],
  },
  "pathOption:szaman:mowca_duchow:8:wierzchowiec_duchow": {
    cost: [{ resource: "preparation", amount: 4 }],
  },
  "pathOption:szaman:mowca_duchow:12:to_ten_totem": {
    limits: [{ times: 3, every: 1, unit: "day" }],
  },
  "pathOption:szaman:mowca_duchow:18:totemiczne_obrzedy": {
    cost: [{ resource: "preparation", amount: 1 }],
    limits: [{ times: 1, every: 1, unit: "turn" }],
  },
  "pathOption:szaman:mowca_duchow:18:duch_zycia": {
    limits: [{ times: 3, every: 1, unit: "day" }],
  },
  "pathOption:szaman:zaklinacz_bojowy:1:zaklinanie_bojowe": {
    cost: [
      { resource: "energy", amount: 4 },
      { resource: "preparation", amount: 1 },
    ],
    stays: {},
  },
  "pathOption:szaman:zaklinacz_bojowy:9:pieczec_ognia": {
    byHand: ["5 Pieczęci"],
  },
  "pathOption:szaman:zaklinacz_bojowy:9:pieczec_wody": {
    byHand: ["5 Pieczęci"],
  },
  "pathOption:szaman:zaklinacz_bojowy:9:pieczec_wiatru": {
    byHand: ["5 Pieczęci"],
  },
  "pathOption:szaman:zaklinacz_bojowy:9:pieczec_ziemi": {
    byHand: ["5 Pieczęci"],
  },
  "pathOption:szaman:zaklinacz_bojowy:16:transmogryfikacja": {
    byHand: ["pył lub kryształy magiczne według tabeli"],
  },
  "pathOption:szaman:zaklinacz_bojowy:16:przekuwanie": {
    byHand: ["1 j. Pyłu Magicznego"],
  },
  "pathOption:szaman:bagienny_pustelnik:1:zywiolak_moczarow": {
    certain: false,
    stays: { single: true },
    byHand: ["−5 maksymalnej Energii"],
  },
  "pathOption:szaman:bagienny_pustelnik:9:bagienny_wysilek": {
    cost: [{ resource: "stamina", amount: 2 }],
  },
  "pathOption:szaman:bagienny_pustelnik:17:to_moje_bagno": {
    stays: { turns: 2 },
  },
  "pathOption:szaman:goblinska_szkola_szamanizmu:10:totem_pieca_hutniczego_mistrzostwo_zywiolu":
    { cost: [{ resource: "scrap", amount: 1 }] },

  // Paths · czarnoksieznik
  "pathOption:czarnoksieznik:czarnoksieznik_czarnego_zniwa:5:magia_rytualna": {
    cost: [{ resource: "preparation", amount: 1 }],
    verb: "Przygotuj",
  },
  "pathOption:czarnoksieznik:czarnoksieznik_czarnego_zniwa:21:plan_awaryjny": {
    cost: [{ resource: "preparation", amount: 1 }],
  },
  "pathOption:czarnoksieznik:lowca_demonow:22:forma_demona": {
    stays: { single: true, turns: 10 },
  },
  "pathOption:czarnoksieznik:imp_onujacy_czarownik:1:imp_chowaniec": {
    stays: { single: true },
    byHand: ["−1 maksymalnej Energii"],
  },
  "pathOption:czarnoksieznik:sluzebnik_legionu:5:rytual_ofiarny": {
    cost: [{ resource: "preparation", amount: 1 }],
    byHand: ["żywa istota rozumna"],
  },
  "pathOption:czarnoksieznik:sluzebnik_legionu:11:wsparcie_legionu": "none",
  "pathOption:czarnoksieznik:nekrolita:8:ofiara_z_dusz": {
    options: [
      {
        id: "runicPower",
        label: "Moc Runiczna",
        cost: [{ resource: "runicPower", amount: 1 }],
      },
      {
        id: "soulShard",
        label: "Fragmenty Duszy",
        cost: [{ resource: "soulShard", amount: 2 }],
      },
    ],
    limits: [{ times: 1, every: 1, unit: "turn" }],
  },
  "pathOption:czarnoksieznik:nekrolita:8:nekrotyczna_agonia": {
    stays: { turns: 10 },
  },
  "pathOption:czarnoksieznik:nekrolita:17:umysl_spaczenia_i_smierci": {
    byHand: ["+4 Szaleństwa"],
  },
  "pathOption:czarnoksieznik:nekrolita:22:szczyt_nekromancji_otchlani": {
    limits: [{ times: 1, every: 1, unit: "day" }],
    stays: { minutes: 1 },
    options: [
      {
        id: "soulShard",
        label: "Fragmenty Duszy",
        cost: [
          { resource: "health", amount: 4 },
          { resource: "energy", amount: 4 },
          { resource: "soulShard", amount: 4 },
        ],
      },
      {
        id: "runicPower",
        label: "Moc Runiczna",
        cost: [
          { resource: "health", amount: 4 },
          { resource: "energy", amount: 4 },
          { resource: "runicPower", amount: 2 },
        ],
      },
    ],
  },
  "pathOption:czarnoksieznik:prawnik_z_piekla_rodem:13:osobisty_sekretarz": {
    stays: { single: true },
    byHand: ["−1 maksymalnej Energii"],
  },
  "pathOption:czarnoksieznik:czarownik_pustki:1:pomioty_pustki": "none",
  "pathOption:czarnoksieznik:czarownik_pustki:1:niespetany_wedrowiec": "none",
  "pathOption:czarnoksieznik:czarownik_pustki:10:wladca_pustki": {
    stays: { single: true, turns: 10 },
  },
  "pathOption:czarnoksieznik:czarownik_pustki:18:koszmary_z_pustki": {
    limits: [{ times: 1, every: 1, unit: "day" }],
    stays: { turns: 10 },
  },
  "pathOption:czarnoksieznik:lamacz_umyslow:12:wypaczenie_mentalne": {
    cost: [
      { resource: "energy", amount: 3 },
      { resource: "preparation", amount: 1 },
    ],
    limits: [{ times: 1, every: 1, unit: "turn" }],
    byHand: ["+1d4 Szaleństwa"],
  },
  "pathOption:czarnoksieznik:plugawiciel_krwi:1:zasilenie_zyciem": {
    actions: [
      {
        at: "Zwiększasz swój zasięg",
        verb: "Przyspiesz",
        certain: true,
        byHand: ["2 ładunki"],
      },
      {
        at: "Kolejna istota przywołana",
        verb: "Wzmocnij",
        certain: true,
        byHand: ["3 ładunki"],
      },
      {
        at: "Twoja kolejna zdolność",
        verb: "Uzdrów",
        certain: true,
        byHand: ["5 ładunków"],
      },
      {
        at: "Zadajesz wszystkim",
        verb: "Zrań",
        certain: true,
        byHand: ["7 ładunków"],
      },
      {
        at: "Do początku kolejnej tury",
        verb: "Aktywuj",
        certain: true,
        byHand: ["10 ładunków"],
      },
    ],
  },
  "pathOption:czarnoksieznik:plugawiciel_krwi:3:demony_z_krwi": {
    limits: [{ times: "1+1/33 Szaleństwa", every: 1, unit: "turn" }],
  },
  "pathOption:czarnoksieznik:plugawiciel_krwi:9:rozbryzg": {
    limits: [
      { times: 1, every: 1, unit: "turn" },
      { times: "1/10 Szaleństwa", every: 1, unit: "day" },
    ],
  },
  "pathOption:czarnoksieznik:plugawiciel_krwi:12:kula_krwi": {
    actions: [
      {
        at: "masz możliwość przeprowadzenia rytuału",
        verb: "Wytwórz",
        certain: true,
        stays: { single: true, minutes: 1440 },
      },
      {
        at: "Jako akcję [Inną]",
        verb: "Zrań",
        certain: true,
        byHand: ["1d8+1/20 SPT Życia Kuli"],
      },
    ],
  },
  "pathOption:czarnoksieznik:plugawiciel_krwi:23:fel_w_zylach": {
    stays: { single: true, turns: "1/20 INT" },
  },
  "pathOption:czarnoksieznik:sluzebnik_legionu:16:potega_archimonda": {
    stays: { turns: 3 },
  },
  "pathOption:czarnoksieznik:sluzebnik_legionu:16:przewrotnosc_kil_jaedena": {
    byHand: ["+1d6+1 Szaleństwa lub tyle samo obrażeń prawdziwych"],
  },

  // Paths · mag
  "pathOption:mag:mag_dalaranu:1:ksiega_zaklec": {
    cost: [{ resource: "preparation", amount: 1 }],
    per: { label: "PU" },
    verb: "Zmień",
  },
  "pathOption:mag:mag_dalaranu:16:magister_cytadeli": {
    cost: [{ resource: "preparation", amount: 2 }],
  },
  "pathOption:mag:mag_starszej_drogi:17:pierscienie_mocy": {
    byHand: ["1 pierścień"],
  },
  // Total for the three casting turns, 10 each.
  "pathOption:mag:mag_starszej_drogi:22:meteor_ogien": {
    cost: [{ resource: "energy", amount: 30 }],
    byHand: [],
  },
  "pathOption:mag:akolita_kultu_potepionych:13:ozywienie_nieumarlego_ranga_ii":
    {
      cost: [{ resource: "preparation", amount: 2 }],
      byHand: ["2 ciała lub 1 duże ciało"],
    },
  "pathOption:mag:akolita_kultu_potepionych:4:ozywienie_nieumarlego_ranga_i": {
    stays: { single: true },
  },
  "pathOption:mag:akolita_kultu_potepionych:22:ozywienie_nieumarlego_ranga_iii":
    {
      cost: [{ resource: "preparation", amount: 3 }],
      byHand: ["6 zwłok (duże liczą się podwójnie)"],
      stays: { single: true },
    },
  "pathOption:mag:spaczony_mag:1:zielone_sfery": {
    limits: [
      { times: 1, every: 1, unit: "turn" },
      { times: 3, every: 1, unit: "hour" },
    ],
  },
  "pathOption:mag:spaczony_mag:4:magia_zasilana_zyciem": {
    cost: [{ resource: "stamina", amount: 1 }],
    byHand: ["2 punkty obrażeń własnych"],
  },
  "pathOption:mag:spaczony_mag:12:tarcza_zycia": {
    cost: [{ resource: "preparation", amount: 1 }],
    stays: { single: true, minutes: 240 },
  },
  "pathOption:mag:spaczony_mag:20:piromanta": {
    actions: [
      {
        at: "Regenerujesz 1d4 Energii",
        verb: "Odnów",
        certain: true,
        byHand: ["3 ładunki"],
      },
      {
        at: "Regenerujesz 2d4 Życia",
        verb: "Uzdrów",
        certain: true,
        byHand: ["3 ładunki"],
      },
      {
        at: "Zwiększasz zasięg",
        verb: "Przyspiesz",
        certain: true,
        byHand: ["3 ładunki"],
      },
      {
        at: "Regenerujesz 1 Punkt Przygotowania",
        verb: "Przygotuj",
        certain: true,
        byHand: ["8 ładunków"],
      },
    ],
  },
  "pathOption:mag:dziedzic_tytanow:1:forma_wykuta_przez_tytanow": {
    stays: { single: true },
  },
  "pathOption:mag:magiczne_ostrze:22:wachlarz_mieczy": {
    stays: { single: true, turns: 10 },
  },
  "pathOption:mag:magiczne_ostrze:22:mur_ostrzy": { stays: { turns: 3 } },
  "pathOption:mag:technomag:1:wynalazca": {
    cost: [{ resource: "preparation", amount: 1 }],
    verb: "Wytwórz",
  },
  "pathOption:mag:technomag:21:cudo_techniki": {
    cost: [{ resource: "preparation", amount: 3 }],
    byHand: ["15 żelaza", "części za 10 złota", "3 Kryształy Magiczne"],
    verb: "Zbuduj",
  },
  "pathOption:mag:technomag:4:wzmocnione_rekawice": {
    cost: [{ resource: "energy", amount: 1 }],
  },
  "pathOption:mag:arkaniczny_animator:17:belkoczace_ksiegi": {
    byHand: ["4 zwoje"],
  },
  "pathOption:mag:arkaniczny_animator:6:telekinetyczny_rzut": {
    stays: { turns: 4 },
  },
  "pathOption:mag:arkaniczny_animator:12:ozywiona_zbroja": {
    byHand: ["zestaw zbroi"],
  },
  "pathOption:mag:zaklinacz_bojowy:1:zaklinanie_bojowe": {
    cost: [
      { resource: "energy", amount: 4 },
      { resource: "preparation", amount: 1 },
    ],
    stays: {},
  },
  "pathOption:mag:zaklinacz_bojowy:9:pieczec_lodu": { byHand: ["5 Pieczęci"] },
  "pathOption:mag:zaklinacz_bojowy:9:pieczec_tajemna": {
    byHand: ["5 Pieczęci"],
  },
  "pathOption:mag:zaklinacz_bojowy:16:transmogryfikacja": {
    byHand: ["pył lub kryształy magiczne według tabeli"],
  },
  "pathOption:mag:zaklinacz_bojowy:16:przekuwanie": {
    byHand: ["1 j. Pyłu Magicznego"],
  },
  "pathOption:mag:zaklinacz_bojowy:9:pieczec_ognia": { byHand: ["5 Pieczęci"] },
  "pathOption:mag:wedrujacy_w_czasie:17:nieoznaczonosc": {
    limits: [{ times: 1, every: 1, unit: "turn" }],
  },
  "pathOption:mag:wedrujacy_w_czasie:22:ochrona_przed_paradoksem": {
    limits: [{ times: 1, every: 1, unit: "day" }],
  },

  // Paths · majster
  "pathOption:majster:gnomia_inzynieria:4:perfekcjonizm": {
    byHand: ["wszystkie ładunki Perfekcjonizmu"],
  },
  "pathOption:majster:gnomia_inzynieria:17:gadzet_na_kazda_okazje": {
    limits: [{ times: 1, every: 1, unit: "turn" }],
    cost: [
      { resource: "energy", amount: 1 },
      { resource: "scrap", amount: 1 },
    ],
    certain: false,
  },
  "pathOption:majster:goblinska_inzynieria:5:ubezpieczenie_od_nieszczesliwych_wypadkow":
    { limits: [{ times: 1, every: 1, unit: "day" }], certain: false },
  "pathOption:majster:goblinska_inzynieria:16:nagrzanie": {
    cost: [{ resource: "stamina", amount: 1 }],
  },
  "pathOption:majster:krasnoludzka_inzynieria:22:krasnoludzkie_wynalazki": {
    byHand: ["surowce za 15 złotych monet"],
    verb: "Zbuduj",
  },
  "pathOption:majster:inzynieria_draenei:12:madrosc_wygnanych": {
    cost: [{ resource: "preparation", amount: 1 }],
  },
  "pathOption:majster:inzynieria_draenei:12:pielgrzymka_przez_gwiazdy": {
    stays: {},
  },
  "pathOption:majster:inzynieria_draenei:22:aktywacja_sieci_obronnej": {
    limits: [{ times: 1, every: 1, unit: "hour" }],
  },
  "pathOption:majster:inzynieria_plagi:3:miotacz_spreju": {
    cost: [{ resource: "preparation", amount: 1 }],
    byHand: ["składniki za 5 srebra"],
    verb: "Załaduj",
  },
  "pathOption:majster:inzynieria_plagi:8:mieso_armatnie": {
    cost: [{ resource: "energy", amount: 1 }],
    certain: false,
    byHand: ["przyzwany nieumarły"],
  },
  "pathOption:majster:inzynieria_plagi:12:rzeznia_na_kolach": {
    byHand: ["części za 10 złota", "1 Kryształ Magiczny"],
    verb: "Zbuduj",
  },
  "pathOption:majster:inzynieria_plagi:22:amalgamacja_zwlok": {
    cost: [{ resource: "preparation", amount: 3 }],
    byHand: ["6 zwłok (duże liczą się podwójnie)"],
    stays: { single: true },
  },
  "pathOption:majster:inzynieria_plonacego_legionu:18:portale_kosmiczne": {
    cost: [{ resource: "scrap", amount: 4 }],
    stays: {},
    verb: "Zbuduj",
  },
  "pathOption:majster:inzynieria_plonacego_legionu:22:technologiczny_szczyt_legionu":
    {
      byHand: [
        "20 żelaza",
        "części za 15 złota",
        "Serce Magii",
        "−10 maksymalnej Energii",
      ],
      stays: { single: true },
      verb: "Zbuduj",
    },
  "pathOption:majster:tytaniczna_inzynieria:7:oczyszczenie_organiczne": {
    stays: { single: true, turns: 2 },
  },
  "pathOption:majster:tytaniczna_inzynieria:12:golemy_z_placowek": {
    cost: [{ resource: "preparation", amount: 1 }],
    byHand: ["części za 2 złota"],
    verb: "Zbuduj",
  },
  "pathOption:majster:inzynieria_mogu:13:kula_krwi": {
    stays: { single: true, minutes: 1440 },
  },
  "pathOption:majster:inzynieria_mogu:21:golem_animy": {
    byHand: [
      "surowce za 10 złotych monet",
      "1 Kryształ Magiczny",
      "5 maksymalnego Życia",
      "10 litrów krwi",
    ],
    stays: { single: true },
  },

  // Summoned creatures
  "ability:istoty_przywolane:przebiegly_zmiana_pozycji": "none",
  "ability:istoty_przywolane:zywiolak_wody_zyciodajna_woda": "none",
  "ability:istoty_przywolane:furiat_pocisk_gniewu": "none",
  "ability:istoty_przywolane:zywiolak_pieniadza_pieniadz_czyni_cuda": "none",
  "ability:istoty_przywolane:grzybowy_olbrzym_nova_rozkladu": "none",
  "ability:istoty_przywolane:grzybowy_olbrzym_cios_grzybowca": "none",
  "ability:istoty_przywolane:zywiolak_slodyczy_haj_cukrowy": "none",
  "ability:istoty_przywolane:zywiolak_slodyczy_karmelowy_pancerz": "none",
  "ability:istoty_przywolane:zywiolak_slodyczy_lukrowany_strzal": "none",

  // Books and talents · wojownik
  "ability:furia:kulturystyka": {
    actions: [
      {
        at: "30 STR",
        verb: "Wykorzystaj",
        certain: true,
        limits: [{ times: 1, every: 1, unit: "hour" }],
      },
      {
        at: "35 STR",
        verb: "Wzmocnij",
        certain: true,
        cost: [{ resource: "stamina", amount: 2 }],
      },
    ],
  },
  "ability:furia:rozplatanie": {
    certain: false,
    limits: [{ times: 1, every: 1, unit: "turn" }],
    options: [
      {
        id: "oneHanded",
        label: "Jednoręczna",
        cost: [{ resource: "rage", amount: 2 }],
      },
      {
        id: "twoHanded",
        label: "Dwuręczna",
        cost: [{ resource: "rage", amount: 4 }],
      },
    ],
  },
  "ability:furia:walka_oburacz": {
    certain: false,
    limits: [{ times: 1, every: 1, unit: "turn" }],
    verb: "Atakuj",
  },
  "ability:furia:pragnienie_juchy": { byHand: ["7 ładunków Juchy"] },
  "ability:orez:heroiczny_cios": { fullOnFail: true },
  "ability:orez:kontratak": {
    cost: [{ resource: "stamina", amount: 1 }],
    certain: false,
  },
  "ability:orez:pokonanie": { stays: { turns: 2 } },
  "ability:protekcja:okrzyk_obronny": { stays: { turns: 2 } },
  "ability:protekcja:dewastacja": { fullOnFail: true },
  "talent:wojownik:20:empatyczny_gniew": {
    cost: [{ resource: "rage", amount: 1 }],
  },
  "talent:wojownik:25:szarze_za_szarzami": {
    limits: [
      { times: 1, every: 2, unit: "turn" },
      { times: 1, every: 1, unit: "hour" },
    ],
  },

  // Books and talents · paladyn
  "ability:swiatlo:zbawienie": {
    actions: [
      {
        at: "Wskrzeszenie",
        verb: "Wskrześ",
        certain: true,
        cost: [{ resource: "energy", amount: 8 }],
        byHand: ["1 Kryształ Magiczny"],
      },
      {
        at: "Uświęcenie",
        verb: "Uświęć",
        certain: false,
        cost: [{ resource: "energy", amount: 8 }],
        byHand: ["1 Pył Magiczny"],
        castTurns: 3,
      },
    ],
  },
  "ability:swiatlo:nakladanie_rak": { stays: { turns: 5 } },
  "ability:swiatlo:oczyszczajaca_laska": { byHand: ["2 j. Pyłu Magicznego"] },
  "ability:swiatlo:swiete_uniesienie": { stays: { single: true, turns: 3 } },
  "ability:ochrona:obronca_ucisnionych": {
    stays: { turns: 3 },
    limits: [{ times: 1, every: 1, unit: "turn" }],
  },
  "ability:ochrona:przelamanie_ochrony": { fullOnFail: true },
  "ability:ochrona:niezachwiana_wiara": { stays: { turns: "2+1/15 SPT" } },
  "ability:ochrona:niezachwiany_obronca": {
    byHand: ["3 ładunki Niezachwianego obrońcy"],
  },
  "ability:pomsta:kontratak": {
    cost: [{ resource: "stamina", amount: 1 }],
    certain: false,
  },
  "ability:pomsta:orez_swiatlosci": {
    cost: [
      { resource: "vengeance", amount: 3 },
      { resource: "energy", amount: 6 },
      { resource: "stamina", amount: 2 },
    ],
  },
  "talent:paladyn:20:straznik_krolow": {
    limits: [{ times: 1, every: 1, unit: "day" }],
    stays: { turns: "1+1/20 SPT" },
  },

  // Books and talents · łowca
  "ability:strzelectwo:staly_grunt": {
    certain: false,
    byHand: ["5 ładunków Stałego Gruntu"],
  },
  "ability:strzelectwo:wybuchowy_pocisk": {
    actions: [
      {
        at: "Przygotowujesz do wystrzału",
        verb: "Wystrzel",
        certain: false,
        cost: [{ resource: "energy", amount: 4 }],
        byHand: ["1 wybuchowy pocisk"],
      },
      {
        at: "Wytworzenie wybuchowego pocisku",
        verb: "Wytwórz",
        certain: true,
        byHand: ["1 Żółty Proch", "1 strzała, bełt lub pocisk do broni palnej"],
      },
    ],
  },
  "ability:strzelectwo:znak_lowcy": { stays: { single: true, turns: 10 } },
  "ability:strzelectwo:ciagly_ogien": {
    limits: [{ times: 1, every: 1, unit: "turn" }],
    certain: false,
  },
  "ability:przetrwanie:ognista_pulapka": {
    actions: [
      {
        at: "Umieszczasz na polu",
        verb: "Połóż",
        certain: true,
        byHand: ["1 pułapka"],
        stays: {},
      },
      {
        at: "Każda pułapka waży",
        verb: "Wytwórz",
        certain: true,
        byHand: ["2 sztuki Żółtego Prochu"],
      },
    ],
  },
  "ability:przetrwanie:pokrojenie": { byHand: ["4 ładunki Pokrojenia"] },
  "ability:przetrwanie:zamrazajaca_pulapka": {
    actions: [
      {
        at: "Umieszczasz na polu",
        verb: "Połóż",
        certain: true,
        byHand: ["1 pułapka"],
        stays: {},
      },
      {
        at: "Każda pułapka waży",
        verb: "Wytwórz",
        certain: true,
        byHand: ["2 sztuki Żółtego Prochu"],
      },
    ],
  },
  "ability:przetrwanie:jadowita_pulapka": {
    actions: [
      {
        at: "Umieszczasz na polu",
        verb: "Połóż",
        certain: true,
        byHand: ["1 pułapka"],
        stays: {},
      },
      {
        at: "Każda pułapka waży",
        verb: "Wytwórz",
        certain: true,
        byHand: ["4 sztuki Żółtego Prochu"],
      },
    ],
  },
  "ability:przetrwanie:kontratak": {
    cost: [{ resource: "stamina", amount: 1 }],
    certain: false,
  },
  "ability:wladza_nad_zwierzetami:zwierzecy_towarzysz": { verb: "Oswój" },

  // Books and talents · łotr
  "ability:zabojstwo:trucizny_na_bronie": {
    actions: [
      {
        at: "Wytworzenie Trucizny",
        verb: "Wytwórz",
        cost: [{ resource: "preparation", amount: 1 }],
      },
      {
        at: "Użycie Trucizny",
        verb: "Zatruj broń",
        byHand: ["1 dawka Trucizny"],
        stays: { single: true, minutes: 1 },
      },
    ],
  },
  "ability:zabojstwo:walka_oburacz": {
    certain: false,
    limits: [{ times: 1, every: 1, unit: "turn" }],
    verb: "Atakuj",
  },
  "ability:zabojstwo:vendetta": { stays: { single: true, minutes: 10 } },
  "ability:mistrzostwo_cieni:znikniecie": {
    stays: { single: true, minutes: 30 },
  },
  "ability:mistrzostwo_cieni:oczy_ciemnosci": {
    stays: { single: true, minutes: 10 },
  },
  "ability:mistrzostwo_cieni:taniec_cieni": {
    stays: { single: true, turns: 3 },
  },
  "ability:mistrzostwo_cieni:znak_zniwiarza": { stays: { turns: 2 } },
  "ability:walka:kontratak": {
    cost: [{ resource: "stamina", amount: 1 }],
    certain: false,
  },
  "ability:walka:smialy_atak": {
    actions: [
      {
        at: "Pasywna: Twoje trafienie",
        verb: "Atakuj",
        certain: false,
        limits: [{ times: 1, every: 1, unit: "turn" }],
      },
      {
        at: "Aktywna: postać może podnieść",
        verb: "Wzmocnij",
        certain: true,
        options: [
          {
            id: "energy",
            label: "Energia",
            cost: [{ resource: "energy", amount: 1 }],
          },
          {
            id: "stamina",
            label: "Kondycja",
            cost: [{ resource: "stamina", amount: 1 }],
          },
        ],
      },
    ],
  },
  "ability:walka:naplyw_adrenaliny": { stays: { single: true, turns: 3 } },
  "talent:lowca:5:strzal_kobry": { stays: { turns: 2 } },

  // Books and talents · kapłan
  "ability:swiatlo_kaplana:swietlik": { stays: {} },
  "ability:swiatlo_kaplana:oczyszczajaca_swiatlosc": {
    byHand: ["2 j. Pyłu Magicznego"],
  },
  "ability:swiatlo_kaplana:swietlista_studnia": {
    stays: { single: true, turns: "3+1/20 SPT" },
  },
  "ability:swiatlo_kaplana:wskrzeszenie": {
    actions: [
      {
        at: "Przywrócenie",
        verb: "Wskrześ",
        certain: true,
        cost: [{ resource: "energy", amount: 8 }],
        byHand: ["1 Kryształ Magiczny"],
      },
      {
        at: "Uświęcenie",
        verb: "Uświęć",
        certain: false,
        cost: [{ resource: "energy", amount: 8 }],
        byHand: ["1 Pył Magiczny"],
        castTurns: 3,
      },
    ],
  },
  "ability:swiatlo_kaplana:prawdziwe_wskrzeszenie": {
    byHand: [
      "co najmniej 3 Kryształy Magiczne",
      "−1/4 maksymalnej Energii na następny dzień",
    ],
  },
  "ability:dyscyplina:slowo_mocy_tarcza": { stays: { turns: 3 } },
  "ability:dyscyplina:slowo_mocy_bariera": { stays: { turns: 3 } },
  "ability:dyscyplina:slowo_mocy_hart": { stays: { minutes: 10 } },
  "ability:dyscyplina:kontrola_nad_soba": { byHand: ["5 ładunków Kontroli"] },
  "ability:cien:cisza": { stays: { turns: 10 } },
  "ability:cien:kontrola_cieni": { stays: { single: true } },
  "ability:cien:wejrzenie_w_cienie": { stays: { single: true, minutes: 10 } },
  "ability:cien:zanikanie": { stays: { single: true, turns: 5 } },
  "ability:cien:mroczne_wizje": { stays: {} },
  "ability:cien:siec_mysli": { stays: { single: true, minutes: 10 } },
  "ability:cien:cienisty_stwor": {
    stays: { single: true, turns: "3+1/20 SPT" },
  },
  "ability:cien:bomba_umyslu": { stays: { turns: 2 } },
  "ability:cien:dyspersja": { stays: { single: true, turns: 3 } },
  "ability:cien:forma_cienia": {
    stays: { single: true },
    isStance: true,
    verb: "Aktywuj",
  },

  // Books and talents · mnich
  "ability:chodzacy_po_wietrze:zlamanie_limitu_predkosc": {
    stays: { single: true, turns: 2 },
  },
  "ability:chodzacy_po_wietrze:zlamanie_limitu_piesci_smoka": {
    stays: { single: true, turns: 3 },
  },
  "ability:tkanie_mgiel:mgla_wojny": { stays: { turns: 3 } },
  "ability:tkanie_mgiel:piesn_chi_ji": { stays: { turns: 3 } },
  "ability:tkanie_mgiel:dlon_nieba_stopa_ziemi": { stays: { turns: 2 } },
  "ability:tkanie_mgiel:odpedzenie_szkody": { stays: { turns: 2 } },
  "ability:tkanie_mgiel:odrodzenie_smoka_przyczajone_szczescie": {
    actions: [
      {
        at: "Przywrócenie",
        verb: "Wskrześ",
        certain: true,
        cost: [{ resource: "energy", amount: 8 }],
        byHand: ["1 Kryształ Magiczny"],
      },
      {
        at: "Rytuał Większego Oczyszczenia",
        verb: "Oczyść",
        certain: false,
        cost: [{ resource: "energy", amount: 8 }],
        byHand: ["1 Pył Magiczny"],
      },
    ],
  },
  "ability:tkanie_mgiel:zlamanie_limitu_niebianskie_mgly": {
    stays: { single: true, turns: 3 },
  },
  "ability:gorzelnik:antalek": { stays: { turns: 2 } },
  "ability:gorzelnik:oplucie_gorzalka": { stays: { turns: 2 } },
  "ability:gorzelnik:zlamanie_limitu_alkoholizm": {
    stays: { single: true, turns: 3 },
  },
  "ability:gorzelnik:zlamanie_limitu_odleglosc": {
    stays: { single: true, turns: 3 },
  },
  "talent:mnich:25:oddech_niebian": { stays: { turns: 2 } },

  // Books and talents · druid
  "ability:rownowaga:astrologia": {
    limits: [{ times: 1, every: 1, unit: "day" }],
    certain: false,
  },
  "ability:rownowaga:gniew": { stays: { turns: 2 } },
  "ability:rownowaga:furia_nocy": { stays: { turns: 5 } },
  "ability:rownowaga:tajemna_szczelina": { stays: { single: true, turns: 5 } },
  "ability:dzikosc:tarcza_zywej_kory": { stays: { turns: 2 } },
  "ability:dzikosc:dzika_regeneracja": { stays: { single: true, turns: 3 } },
  "ability:odnowienie:zielone_usta": {
    limits: [{ times: 1, every: 1, unit: "hour" }],
    stays: { minutes: 10 },
  },
  "ability:odnowienie:dar_dzikich_ostepow": { stays: { turns: 2 } },
  "ability:odnowienie:orzezwiajaca_moc_natury": { stays: { turns: 2 } },
  "ability:odnowienie:odnowienie_zycia": {
    actions: [
      {
        at: "Przywrócenie",
        verb: "Wskrześ",
        certain: true,
        cost: [{ resource: "energy", amount: 8 }],
        byHand: ["1 Kryształ Magiczny"],
      },
      {
        at: "Przebudzenie natury",
        verb: "Przebudź",
        certain: false,
        cost: [{ resource: "energy", amount: 8 }],
        byHand: ["1 Pył Magiczny"],
        castTurns: 3,
      },
    ],
  },
  "talent:druid:15:drzewiec": { stays: { turns: "4+1/20 SPT" } },

  // Books and talents · szaman
  "ability:harmonia_zywiolow:zasoby_rytualne": {
    cost: [{ resource: "preparation", amount: 1 }],
    verb: "Przenieś",
  },
  "ability:harmonia_zywiolow:duch_przodkow": {
    actions: [
      {
        at: "Przywrócenie",
        verb: "Wskrześ",
        certain: true,
        cost: [{ resource: "energy", amount: 8 }],
        byHand: ["1 Kryształ Magiczny"],
      },
      {
        at: "Wezwanie Czcigodnego Przodka",
        verb: "Wezwij",
        certain: true,
        cost: [{ resource: "energy", amount: 8 }],
        byHand: ["1 Pył Magiczny"],
      },
    ],
  },
  "ability:powietrze:pomniejszy_duch_powietrza": {
    byHand: ["1 j. Pyłu Magicznego przy rytuale"],
  },
  "ability:powietrze:furia_burzy": { stays: { single: true, turns: 3 } },
  "ability:powietrze:dar_czterech_wiatrow": {
    actions: [
      {
        at: "Otrzymujesz Błogosławieństwa",
        verb: "Aktywuj",
        certain: true,
        stays: { single: true },
        isStance: true,
      },
      {
        at: "Jeśli trzymasz dwie bronie",
        verb: "Atakuj",
        certain: false,
        limits: [{ times: 1, every: 1, unit: "turn" }],
      },
      {
        at: "Możesz otrzymać dodatkową",
        verb: "Reaguj",
        certain: true,
        limits: [
          { times: 1, every: 1, unit: "turn" },
          { times: "1+1/10 SPT", every: 1, unit: "day" },
        ],
      },
    ],
  },
  "ability:ogien:pomniejszy_duch_ognia": {
    byHand: ["1 j. Pyłu Magicznego przy rytuale"],
  },
  "ability:ogien:runa_ognia": { stays: { turns: 10 } },
  "ability:ogien:ogniokol": {
    cost: [{ resource: "energy", amount: 4 }],
    stays: { single: true, upkeep: [{ resource: "energy", amount: 4 }] },
  },
  // One preparation point for each of the twelve casting hours.
  "ability:ogien:wulkan": {
    cost: [{ resource: "preparation", amount: 12 }],
    byHand: ["ustawia Energię na 0 na czas rzucania"],
  },
  "ability:ziemia:pomniejszy_duch_ziemi": {
    byHand: ["1 j. Pyłu Magicznego przy rytuale"],
  },
  "ability:ziemia:tarcza_ziemi": { stays: { turns: 6 } },
  "ability:ziemia:fortyfikacja": { stays: { turns: 6 } },
  "ability:ziemia:ekspercka_kontrola_ziemi": {
    cost: [{ resource: "preparation", amount: 1 }],
    certain: false,
  },
  "ability:ziemia:dar_deepholm": {
    actions: [
      {
        at: "Otrzymujesz Błogosławieństwo",
        verb: "Aktywuj",
        certain: true,
        stays: { single: true },
        isStance: true,
      },
      {
        at: "Dodatkowo, kiedy cel",
        verb: "Atakuj",
        certain: false,
        limits: [{ times: "3+1/15 STR", every: 1, unit: "day" }],
      },
    ],
  },
  "ability:ziemia:starozytna_sila": { byHand: ["4 ładunki Starożytnej Siły"] },
  "ability:woda:rytual_stworzenia_wody": {
    cost: [{ resource: "preparation", amount: 1 }],
    verb: "Przyspiesz",
  },
  "ability:woda:pomniejszy_duch_wody": {
    byHand: ["1 j. Pyłu Magicznego przy rytuale"],
  },
  "ability:woda:przyplyw": { byHand: ["7 ładunków Przypływu"] },
  "ability:woda:dar_tronu_glebin": {
    actions: [
      {
        at: "Otrzymujesz Błogosławieństwo",
        verb: "Aktywuj",
        certain: true,
        stays: { single: true },
        isStance: true,
      },
      {
        at: "Kiedy masz otrzymać obrażenia",
        verb: "Zredukuj",
        certain: true,
        limits: [
          { times: 1, every: 1, unit: "turn" },
          { times: "3+1/15 SPT", every: 1, unit: "day" },
        ],
      },
    ],
  },
  "ability:woda:oczyszczajace_wody": {
    byHand: ["2 j. Pyłu Magicznego poza miejscem ważnym dla Żywiołu Wody"],
  },
  "ability:woda:wodospad": {
    stays: { turns: 3 },
    limits: [{ times: 1, every: 5, unit: "turn" }],
  },
  "talent:szaman:25:totemiczny_golem": { stays: { minutes: 1 } },

  // Books and talents · czarnoksiężnik
  // Only one random outcome summons imps.
  "ability:zniszczenie:inkantacja_do_chaosu": { calls: null },
  "ability:cierpienie:kamien_zycia": {
    actions: [
      {
        at: "Zamykasz energię życiową",
        verb: "Wytwórz",
        certain: true,
        byHand: ["życie istoty rozumnej posiadającej duszę"],
      },
      {
        at: "Można go użyć",
        verb: "Uzdrów",
        certain: true,
        byHand: ["1 Kamień Życia"],
      },
    ],
  },
  // One shot per eye.
  "ability:cierpienie:oczy_inkwizytora": {
    limits: [{ times: 2, every: 1, unit: "turn" }],
  },
  "ability:cierpienie:upiorna_osobliwosc": {
    stays: { single: true, turns: 5 },
  },
  "ability:demonologia:przywolanie_impow": { stays: { turns: 2 } },
  "ability:demonologia:ponury_pakt": { stays: { single: true, turns: 5 } },
  "ability:demonologia:demoniczne_przejscie": { stays: { single: true } },
  "ability:demonologia:imp_lozja": { stays: { turns: 2 } },
  "ability:demonologia:przywolanie_pomniejszego_demona": {
    stays: { single: true },
  },
  "ability:demonologia:ponury_rumak": { stays: { single: true } },
  "ability:demonologia:przyzwanie_poteznego_infernala": {
    stays: { single: true },
  },
  "ability:demonologia:przywolanie_impa_kawalerzysty": { stays: { turns: 2 } },
  "ability:demonologia:powoz_otchlani": {
    stays: { single: true },
    byHand: ["−8 maksymalnej Energii"],
  },
  "ability:demonologia:przywolanie_wiekszego_demona": {
    stays: { minutes: 10 },
  },
  "ability:demonologia:mistrzostwo_przywolania_pomniejszego_demona": "none",
  "talent:czarnoksieznik:5:imp_onujacy_ochroniarze": "none",
  "talent:czarnoksieznik:15:diabelski_krag": {
    cost: [{ resource: "energy", amount: 4 }],
    stays: { turns: 6 },
  },
  "talent:czarnoksieznik:15:demoniczne_opetanie": {
    byHand: ["dusza żywej istoty rozumnej"],
    stays: {},
  },
  "talent:czarnoksieznik:20:impy_to_musza_byc_impy": "none",
  "talent:czarnoksieznik:25:inwazja": { stays: { single: true } },

  // Books and talents · mag
  "ability:magia_uniwersalna:lewitacja": { stays: { minutes: 2 } },
  "ability:magia_uniwersalna:iluzja": { stays: {} },
  "ability:magia_uniwersalna:utworzenie_krysztalu_many": {
    actions: [
      {
        at: "Możesz przemienić Pył Magiczny",
        verb: "Wytwórz",
        certain: true,
        byHand: ["Pył Magiczny"],
      },
      {
        at: "Użycie Kryształu",
        verb: "Odnów",
        certain: true,
        byHand: ["1 Kryształ Many"],
      },
    ],
  },
  "ability:ksiega_ognia:runa_ognia": { stays: { turns: 10 } },
  "ability:ksiega_ognia:nagrzewanie": {
    byHand: ["3 ładunki Nagrzania"],
    stays: { single: true, turns: 3 },
  },
  "ability:ksiega_mrozu:lodowe_sople": {
    byHand: ["5 ładunków Lodowych Sopli"],
  },
  "ability:ksiega_mrozu:lodowy_blok": { stays: { single: true } },
  "ability:ksiega_mocy_tajemnych:ciasteczka_magiczne": {
    actions: [
      {
        at: "Wytwarza magiczne ciastka",
        verb: "Wytwórz",
        certain: false,
        cost: [{ resource: "energy", amount: 3 }],
        stays: { minutes: 60 },
      },
      {
        at: "Przy zjedzeniu",
        verb: "Zjedz",
        certain: true,
        byHand: ["1 magiczne ciastko"],
        stays: { single: true, minutes: 30 },
      },
    ],
  },
  "ability:ksiega_mocy_tajemnych:ewokacja": {
    limits: [{ times: 1, every: 1, unit: "hour" }],
  },
  "talent:mag:15:niewidzialnosc": { stays: { single: true, minutes: 10 } },

  // Books and talents · majster
  "ability:inzynieria_ogolna:zawodowy_inzynier": {
    cost: [{ resource: "preparation", amount: 1 }],
  },
  "ability:inzynieria_ogolna:zlom": {
    byHand: ["1 element pancerza, tarcza lub broń"],
    verb: "Zezłomuj",
  },
  "ability:inzynieria_ogolna:naprawa_metalu": {
    stays: { turns: "1+1/20 INT" },
  },
  "ability:inzynieria_ogolna:mecha_zwierzak": {
    actions: [
      {
        at: "Postać tworzy małego",
        verb: "Zbuduj",
        certain: false,
        cost: [{ resource: "scrap", amount: 1 }],
        calls: true,
        stays: { minutes: 1440 },
      },
      {
        at: "Mecha-zwierzak dezaktywuje się",
        verb: "Zasil",
        certain: true,
        cost: [{ resource: "scrap", amount: 1 }],
        stays: { minutes: 1440 },
      },
    ],
  },
  "ability:rozbiorka:specyfikacja_broni_karabin_maszynowy": {
    cost: [{ resource: "energy", amount: 2 }],
    certain: false,
    byHand: ["3 ładunki Salwy Maszynowej"],
  },
  "ability:wsparcie:bariera_energii": { stays: { turns: "1+1/20 INT" } },
  "ability:wsparcie:doczepy_rakietowe": { stays: { turns: 2 } },
  "ability:wsparcie:analiza_postepowania_leczniczego": {
    byHand: ["3 ładunki"],
  },
  "ability:fortyfikacja:ufortyfikowane_stacje": {
    cost: [{ resource: "energy", amount: 1 }],
    certain: false,
  },
  "ability:fortyfikacja:generacja_pedu": {
    cost: [{ resource: "energy", amount: 2 }],
  },
  "ability:fortyfikacja:wojna_okopowa": {
    cost: [{ resource: "stamina", amount: 1 }],
    verb: "Celuj",
  },
  "ability:fortyfikacja:projekt_mech_plecak": {
    actions: [
      {
        at: "Postać konstruuje",
        verb: "Zbuduj",
        certain: true,
        cost: [{ resource: "scrap", amount: 4 }],
      },
      {
        at: "Urządzenia zakłócające",
        verb: "Reaguj",
        certain: true,
        cost: [{ resource: "energy", amount: 3 }],
        limits: [
          { times: 1, every: 1, unit: "turn" },
          { times: "1/20 INT", every: 1, unit: "minute" },
        ],
      },
      {
        at: "Awanse (4)",
        verb: "Osłoń",
        certain: true,
        byHand: ["Mech-Plecak"],
      },
    ],
  },
  "talent:majster:5:milosnik_ruchu_i_zasobow_zuzywalnych": {
    cost: [{ resource: "stamina", amount: 1 }],
  },
  "talent:majster:20:zasilanie_awaryjne": { stays: { single: true, turns: 4 } },
  "talent:majster:20:mechaniczna_wszczepka": {
    cost: [{ resource: "scrap", amount: 1 }],
  },

  // Books and talents · other books and supplements
  "ability:czarna_ksiega_smierci:glod_ostrza": {
    cost: [{ resource: "runicPower", amount: 2 }],
  },
  "ability:czarna_ksiega_smierci:oczy_ciemnosci": {
    stays: { single: true, minutes: 10 },
  },
  "ability:czarna_ksiega_smierci:ozywienie_zwlok": {
    per: { label: "Zwłoki", max: "2+1/20 SPT" },
  },
  "ability:czarna_ksiega_smierci:mroczna_sztuka_kontroli_zmarlych": {
    byHand: ["−2 maksymalnej Energii"],
    per: { label: "Zwłoki" },
    stays: {},
  },
  "ability:czarna_ksiega_smierci:walka_oburacz": {
    certain: false,
    limits: [{ times: 1, every: 1, unit: "turn" }],
    verb: "Atakuj",
  },
  "ability:czarna_ksiega_smierci:zamarzniete_pustkowia": {
    stays: {
      single: true,
      turns: 3,
      upkeep: [{ resource: "runicPower", amount: 1 }],
    },
  },
  "ability:zakazana_ksiega_nekromancji:wejrzenie_w_cienie": {
    stays: { single: true, minutes: 10 },
  },
  "ability:zakazana_ksiega_nekromancji:ozywienie_zwlok": {
    per: { label: "Zwłoki", max: "2+1/20 SPT" },
  },
  // The price of „Ożywienie Zwłok” (4 Energii) with the extra 1 for the better kind.
  "ability:zakazana_ksiega_nekromancji:armia_szkieletow": {
    certain: false,
    cost: [{ resource: "energy", amount: 5 }],
    per: { label: "Zwłoki", max: "2+1/20 SPT" },
    stays: { minutes: 10 },
  },
  "ability:zakazana_ksiega_nekromancji:mroczna_sztuka_kontroli_zmarlych": {
    byHand: ["−2 maksymalnej Energii"],
    per: { label: "Zwłoki" },
    stays: {},
  },
  "ability:zakazana_ksiega_nekromancji:kamien_duszy": {
    actions: [
      {
        at: "Zamykasz energię życiową",
        verb: "Wytwórz",
        certain: true,
        byHand: ["istota rozumna posiadająca duszę"],
      },
      {
        at: "Można go użyć",
        verb: "Odnów",
        certain: true,
        byHand: ["1 Kamień Duszy"],
      },
    ],
  },
  "ability:zakazana_ksiega_nekromancji:filakterium": {
    actions: [
      {
        at: "Wykonanie Filakterium",
        verb: "Wytwórz",
        certain: true,
        byHand: [
          "2 Serca Magii lub 6 Magicznych Kryształów",
          "czyste złoto warte 25 złotych monet",
        ],
      },
      {
        at: "Filakterium rozładowuje się",
        verb: "Doładuj",
        certain: true,
        byHand: ["1 Serce Magii lub 2 Magiczne Kryształy"],
      },
    ],
  },
  "ability:zakazana_ksiega_nekromancji:straz_przyboczna": "none",
  "ability:zakazana_ksiega_nekromancji:ozywiona_reka": {
    cost: [{ resource: "energy", amount: 1 }],
    stays: { single: true },
  },
  "ability:zakazana_ksiega_nekromancji:kosciany_wierzchowiec": {
    stays: { single: true },
  },
  "ability:ksiega_magii_chaosu:walka_oburacz": {
    certain: false,
    limits: [{ times: 1, every: 1, unit: "turn" }],
    verb: "Atakuj",
  },
  "ability:ksiega_magii_chaosu:wzmocnienie_postrzegania": { fullOnFail: true },
  "ability:ksiega_krwi:slowo_krwi_karmazynowa_oslona": { stays: { turns: 2 } },
  "ability:ksiega_krwi:krwawe_zwierciadlo": {
    actions: [
      {
        at: "Możesz wytworzyć",
        verb: "Wytwórz",
        certain: false,
        cost: [{ resource: "health", amount: 1 }],
        stays: { minutes: 1440 },
      },
      {
        at: "Jeśli posiadasz dwa zwierciadła",
        verb: "Aktywuj",
        certain: false,
        cost: [{ resource: "energy", amount: 3 }],
        stays: { single: true, minutes: 1 },
      },
    ],
  },
  "ability:ksiega_krwi:orez_rytualny_pralata": {
    cost: [{ resource: "health", amount: 2 }],
  },
  "ability:ksiega_krwi:krwawe_duchy": { stays: { turns: 3 } },
  "ability:ksiega_krwi:infekcja": { stays: { turns: 10 } },
  "ability:ksiega_krwi:krwawa_forma": {
    stays: { single: true, turns: 2 },
    limits: [
      { times: 3, every: 1, unit: "day" },
      { times: 1, every: 1, unit: "hour" },
    ],
  },
  "ability:ksiega_krwi:krwawy_fetysz": {
    actions: [
      {
        at: "Możesz wytworzyć",
        verb: "Wytwórz",
        certain: true,
        byHand: ["materiały warte 5 srebra", "kropla krwi istoty"],
      },
      {
        at: "Kiedy istota, której krew",
        verb: "Zamień",
        certain: true,
        byHand: ["1 Krwawy Fetysz"],
      },
    ],
  },
  "talent:lowca_demonow:25:absorbcja_mocy": {
    cost: [{ resource: "preparation", amount: 1 }],
  },
  "talent:krwowego_kultysty:5:pole_krwi": { stays: { turns: 3 } },
  "ability:ksiega_tajemnic_alchemicznych:herbalizm": {
    cost: [{ resource: "preparation", amount: 1 }],
    certain: false,
    verb: "Szukaj",
  },
  "ability:ksiega_inskrypcji:zwoj_zakletej_energii_magicznej": {
    stays: { turns: 3 },
  },
  "ability:ksiega_inskrypcji:zwoj_magicznego_swiatla": {
    stays: { minutes: 120 },
  },
  "ability:ksiega_inskrypcji:zwoj_oslony_magicznej": {
    stays: { single: true, turns: 10 },
  },
  "ability:ksiega_inskrypcji:zwoj_ochrony_lokacji": { castTurns: 2 },
  "ability:ksiega_moczarow:totemy_duchow_natury": {
    cost: [{ resource: "preparation", amount: 1 }],
    verb: "Wytwórz",
  },
  "ability:wielka_ksiega_grzybow:grzybobranie": {
    actions: [
      {
        at: "Możesz udać się na Grzybobranie",
        verb: "Zbieraj",
        certain: false,
        stays: { single: true },
      },
      {
        at: "Uznanie, że znaleziono",
        verb: "Znajdź",
        certain: true,
        cost: [{ resource: "preparation", amount: 1 }],
      },
    ],
  },
  "ability:wielka_ksiega_grzybow:grzybowa_moc": { stays: { turns: 3 } },
  "ability:wielka_ksiega_grzybow:dobre_grzyby": {
    cost: [{ resource: "preparation", amount: 2 }],
    verb: "Znajdź",
  },
  "ability:wielka_ksiega_grzybow:niedobre_grzyby": {
    cost: [{ resource: "preparation", amount: 2 }],
    verb: "Znajdź",
  },
  "ability:ksiega_zmierzchu:zasoby_rytualne": {
    cost: [{ resource: "preparation", amount: 1 }],
    verb: "Przenieś",
  },
  "ability:ksiega_zmierzchu:przywolanie_zywiolaka": { stays: { turns: 10 } },
  "ability:ksiega_zmierzchu:przywolanie_furiata": { stays: {} },
  "ability:ksiega_moczarow:witalnosc_moczarow": { stays: { turns: 3 } },
  "ability:ksiega_technologii:znawca_metali": {
    cost: [{ resource: "preparation", amount: 1 }],
    certain: false,
    per: { label: "Okresy po 3 godziny" },
  },
  "ability:ksiega_tarczownika:fala_pokoju": { stays: { turns: 2 } },
  "ability:ksiega_tarczownika:sciana_mocy": { stays: { single: true } },
  "talent:paladyn:20:grzmotniecie": { stays: { turns: 2 } },
  "talent:paladyn:25:ladunek_antymagiczny": {
    byHand: ["wszystkie ładunki (minimum 4)"],
  },
  "ability:ksiega_harpunnika:rzut_harpunem": {
    actions: [
      {
        at: "Rzucasz swoim harpunem",
        verb: "Rzuć",
        certain: false,
        cost: [{ resource: "stamina", amount: 1 }],
        stays: { single: true },
      },
      {
        at: "wyrywasz harpun",
        verb: "Wyrwij",
        certain: false,
        cost: [
          { resource: "rage", amount: 2 },
          { resource: "energy", amount: 1 },
        ],
      },
      {
        at: "Jeśli złapany cel",
        verb: "Utrzymaj",
        certain: false,
        cost: [{ resource: "stamina", amount: 1 }],
      },
      {
        at: "Można wykonać akcje",
        verb: "Przyciągnij",
        certain: true,
        limits: [{ times: 2, every: 1, unit: "turn" }],
      },
    ],
  },
  "ability:ksiega_harpunnika:furia_pogromcy": {
    stays: { single: true, turns: 3 },
  },
  "ability:ksiega_harpunnika:utrzymanie_stopy_na_pokladzie": {
    actions: [
      {
        at: "Aktywna: Możesz wykonać",
        verb: "Zaprzyj się",
        certain: true,
        cost: [{ resource: "energy", amount: 1 }],
      },
      {
        at: "Pasywna",
        verb: "Ogranicz",
        certain: true,
        limits: [{ times: 1, every: 1, unit: "turn" }],
      },
    ],
  },
  "ability:ksiega_pojedynkow:bron_na_kazda_okazje": {
    limits: [{ times: 1, every: 1, unit: "turn" }],
  },
  "ability:ksiega_manewrow_jezdzieckich:skok_przez_gnoma": {
    limits: [{ times: 1, every: 1, unit: "turn" }],
  },
  "ability:ksiega_dominacji:zamglenie_umyslu": { stays: { turns: 2 } },
  "ability:ksiega_dominacji:psychiczny_atak": {
    per: { label: "Cele", max: "1/10 INT" },
  },
  "ability:ksiega_dominacji:smierc_ego": { stays: { turns: 2 } },
  "ability:suplement_przedsiebiorcy_akcje:dziaalnosc_charytatywna": {
    stays: { minutes: 720 },
    byHand: ["1 złota moneta"],
  },
  "ability:suplement_przedsiebiorcy_akcje:nielegalne_pieniadze": {
    certain: false,
    stays: { minutes: 480 },
    byHand: ["50 srebrnych monet"],
  },
  "ability:suplement_magicznych_wynalazkow_super_chodziwo_fr33z:tryb_subzero": {
    stays: { single: true, turns: 10 },
  },
  "talent:mnich:15:transfer_chi": {
    verb: "Przekaż",
    cost: [{ resource: "energy", amount: 5 }],
  },
  "talent:czarnoksieznik:20:pocisk_zycia": {
    certain: false,
    byHand: ["1d8+1 Życia"],
  },
  "ability:dzikosc:mowca_zwierzat": { stays: { single: true } },
  // The creatures that pass are paid at the opening: the gate is open for a minute only.
  "ability:ksiega_mocy_tajemnych:portal": {
    verb: "Otwórz",
    options: [
      {
        id: "1",
        label: "Stopień 1",
        cost: [{ resource: "energy", amount: 1 }],
        once: [{ resource: "energy", amount: 4 }],
      },
      {
        id: "2",
        label: "Stopień 2",
        cost: [{ resource: "energy", amount: 2 }],
        once: [{ resource: "energy", amount: 7 }],
      },
      {
        id: "3",
        label: "Stopień 3",
        cost: [{ resource: "energy", amount: 3 }],
        once: [{ resource: "energy", amount: 10 }],
      },
    ],
    per: { label: "Istoty" },
    byHand: ["1 Pył Magiczny (stopień 2)", "1 Kryształ Magiczny (stopień 3)"],
    stays: { minutes: 1, single: true },
  },
  "pathOption:szaman:goblinska_szkola_szamanizmu:16:uklad_scalonych_zywiolow": {
    cost: [{ resource: "scrap", amount: 1 }],
    per: { label: "Pozostałe tury" },
    once: [{ resource: "preparation", amount: 1 }],
  },
};
