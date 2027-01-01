/**
 * How abilities are used where the printed lines do not say it (abilityUses.ts reads the rest). Keyed by entry id.
 * Every value comes from the entry's own text; `at` repeats its heading or list item word for word.
 */
import type { UseEntry, UseStay } from "./abilityUses.ts";

/** What the Truciciel's path changes in a poison on a weapon ("Trucizny na Bronie", s. 92). */
const BETTER_POISONS: UseStay["improved"] = [
  { by: "pathOption:lotr:truciciel:1:trwale_trucizny", minutes: 60 },
  { by: "pathOption:lotr:truciciel:9:wytrzymale_trucizny", hits: 10 },
];

export const ABILITY_USES: Readonly<Record<string, UseEntry>> = {
  // Races and origins
  "ability:ludzie:determinacja": {
    takes: [{ resource: "determinacja", amount: "all" }],
  },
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
    takes: [{ resource: "determinacja", amount: "all" }],
  },
  "ability:draenei_zlamani:sciezka_przez_cienie": {
    stays: { single: true, minutes: 10 },
  },
  "ability:plemiona_trolli_trolle_gurubashi:berserker": {
    limits: [{ times: 1, every: 1, unit: "hour" }],
  },
  "ability:nieumarli_porzuceni_mieszkancy_lordaeronu:determinacja": {
    takes: [{ resource: "determinacja", amount: "all" }],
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
    takes: [{ resource: "utwardzenie", amount: 6 }],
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
        limits: [],
        calls: true,
        per: { label: "Młode", max: 1 },
        stays: { single: true },
      },
      {
        at: "Murlok Wyrocznia",
        verb: "Odnów",
        certain: true,
        limits: [{ unit: "turn", times: 1, every: 4 }],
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
  "pathOption:wojownik:zwojownik:18:magiczny_okrzyk": {
    verb: "Dopłać",
    certain: true,
    cost: [{ resource: "stamina", amount: 2 }],
  },
  "pathOption:wojownik:zolnierz_upadlych:9:echo_umarlych": {
    verb: "Dopłać",
    certain: true,
    cost: [{ resource: "runicPower", amount: 2 }],
  },
  "pathOption:wojownik:technologiczna_piechota:21:magnetyczna_tarcza": {
    verb: "Blokuj",
    certain: false,
    limits: [{ times: 2, every: 1, unit: "turn" }],
  },
  "pathOption:wojownik:pogromca:21:harpun_przeznaczenia": {
    verb: "Wzmocnij",
    certain: true,
    cost: [{ resource: "destiny", amount: 1 }],
    stays: { minutes: 3, single: true },
  },
  "pathOption:wojownik:piesniarz_bitewny:3:chorzysta": {
    verb: "Dopłać",
    certain: true,
    cost: [{ resource: "rage", amount: 2 }],
  },
  "pathOption:wojownik:kowal_wojenny:23:runy_antymagiczne_wymaga_runiczne_wzmocnienia":
    { verb: "Aktywuj", certain: true, stays: { turns: 2, single: true } },
  "pathOption:wojownik:kowal_wojenny:23:mistrzowskie_hartowanie_wymaga_oleje_na_bronie":
    {
      verb: "Zatruj broń",
      certain: true,
      cost: [{ resource: "preparation", amount: 1 }],
      stays: { minutes: 1440 },
    },
  "pathOption:wojownik:karczemny_awanturnik:18:rozsierdzony_pijak": {
    verb: "Dopłać",
    certain: true,
    cost: [{ resource: "rage", amount: 1 }],
  },
  "pathOption:wojownik:berserker:16:niezniszczalny_taran": {
    verb: "Dopłać",
    certain: true,
    cost: [{ resource: "stamina", amount: 1 }],
  },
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
        takes: [{ resource: "zelazo", amount: 10 }],
        byHand: ["części o wartości 6 złota"],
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
  "pathOption:paladyn:rycerz_smierci:16:runa_upadlego_krzyzowca": {
    limits: [{ times: "1/15 STR", every: 1, unit: "hour" }],
    stays: { turns: 1, single: true },
  },
  "pathOption:paladyn:kleryk_kuzni:9:swiety_kuzni": {
    limits: [{ times: 1, every: 1, unit: "turn" }],
    verb: "Użyj akcji",
  },
  "pathOption:paladyn:rycerz_srebrnej_dloni:1:spowiednik": {
    byHand: ["10 Punktów Doświadczenia spowiadanego"],
  },
  "pathOption:paladyn:lamacz_zaklec:1:ochrona_od_magii": {
    certain: false,
    cost: [{ resource: "energy", amount: 2 }],
    stays: { turns: 1 },
  },
  "pathOption:paladyn:lamacz_zaklec:22:lamiaca_pieczec": { certain: false },
  "pathOption:paladyn:kleryk_kuzni:4:walka_oburacz": {
    certain: false,
    limits: [{ times: 1, every: 1, unit: "turn" }],
    verb: "Atakuj",
  },
  "pathOption:paladyn:kleryk_kuzni:18:golem_kuzni": {
    verb: "Wykuj",
    byHand: ["surowce za 15 złotych monet"],
    stays: { single: true },
    per: { label: "Istoty", max: 1 },
  },
  "pathOption:paladyn:obronca:12:blogoslawiony_orez": {
    stays: { minutes: 1440 },
  },
  "pathOption:paladyn:smoczy_czempion:7:opiekun_leza": {
    cost: [{ resource: "stamina", amount: 2 }],
  },

  // Paths · lowca
  "pathOption:lowca:treser_cyrkowy:3:zwierzak_na_pilce": {
    actions: [
      { at: "za 0,5 tury", verb: "Wsiądź", stays: { single: true } },
      {
        at: "może wykonać 1 darmową reakcję",
        verb: "Unik",
        certain: false,
        limits: [{ times: 1, every: 1, unit: "turn" }],
      },
    ],
  },
  "pathOption:lowca:treser_cyrkowy:1:mistrzostwo_zonglowania": {
    actions: [
      {
        at: "Możesz poświęcić 0,5 tury",
        verb: "Żongluj",
        stays: { single: true },
      },
      {
        at: "W kolejnych turach możesz rzucić",
        verb: "Rzuć",
        limits: [{ times: 2, every: 1, unit: "turn" }],
        certain: false,
      },
    ],
  },
  "pathOption:lowca:treser_cyrkowy:1:gwiazda": {
    cost: [{ resource: "stamina", amount: 1 }],
    verb: "Dopłać",
  },
  "pathOption:lowca:lowca_glow:8:mistrz_dwoch_broni": {
    cost: [{ resource: "energy", amount: 2 }],
    certain: true,
    verb: "Dopłać",
  },
  "pathOption:lowca:jazda_partyzancka:17:mistrz_pulapek": {
    limits: [{ times: 1, every: 1, unit: "hour" }],
    certain: true,
  },
  "pathOption:lowca:jazda_partyzancka:17:jezdzieckie_trafienia": {
    limits: [{ times: 1, every: 1, unit: "hour" }],
    certain: false,
  },
  "pathOption:lowca:jazda_partyzancka:12:skok_gniewu": {
    limits: [{ times: 1, every: 1, unit: "hour" }],
    cost: [{ resource: "rage", amount: 3 }],
  },
  "pathOption:lowca:jazda_partyzancka:12:przejmowanie_ciosu": {
    actions: [
      {
        at: "możesz przejąć obrażenia",
        limits: [{ times: 1, every: 1, unit: "hour" }],
        verb: "Przejmij",
      },
      {
        at: "Twój Towarzysz może przejąć obrażenia",
        limits: [{ times: 1, every: 1, unit: "hour" }],
        verb: "Przekaż",
      },
    ],
  },
  "pathOption:lowca:wybraniec_dzikich_ostepow:16:duch_zwiadowca": {
    per: { label: "Istoty", max: 1 },
    limits: [{ times: 1, every: 1, unit: "hour" }],
    stays: { minutes: "10+1/2 SPT" },
  },
  "pathOption:lowca:wladca_bestii:12:dotyk_przyjaciela": {
    cost: [{ resource: "energy", amount: 3 }],
  },
  "pathOption:lowca:wladca_bestii:16:nie_padaj": {
    limits: [{ times: 1, every: 1, unit: "hour" }],
  },
  "pathOption:lowca:wladca_bestii:22:wezwanie_wladcy": {
    calls: true,
    per: { label: "Istoty", max: 2 },
    stays: { single: true },
    limits: [
      { times: 1, every: 1, unit: "hour" },
      { times: 2, every: 1, unit: "day" },
    ],
  },
  "pathOption:lowca:jazda_partyzancka:12:sidla": {
    limits: [{ times: 1, every: 1, unit: "hour" }],
  },
  "pathOption:lowca:szalony_naukowiec:1:nieoczekiwane_modyfikacje": {
    cost: [{ resource: "preparation", amount: 1 }],
    per: { label: "Etapy", max: 4 },
    verb: "Opracuj",
  },
  "pathOption:lowca:szalony_naukowiec:3:technologiczne_bronie": {
    cost: [{ resource: "preparation", amount: 1 }],
    byHand: ["części mechaniczne warte 10 srebra"],
  },
  "pathOption:lowca:szalony_naukowiec:8:miotacz_spreju": {
    actions: [
      {
        at: "Załadowanie specjalnego specyfiku",
        verb: "Załaduj",
        makes: { thing: "specyfik", amount: "1/10 INT" },
        cost: [{ resource: "preparation", amount: 1 }],
        byHand: ["składniki za 5 srebra"],
      },
      {
        at: "Możesz użyć jej w sposób alternatywny",
        verb: "Strzel",
        certain: false,
        takes: [{ resource: "specyfik", amount: 1 }],
      },
    ],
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
    certain: false,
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
    stays: { turns: 1 },
  },
  "pathOption:lowca:demoniczny_tropiciel:4:chmara_krukow": {
    per: { label: "Istoty", max: 1 },
    stays: { single: true, minutes: 10 },
  },
  "pathOption:lowca:demoniczny_tropiciel:16:pieczecie_lowne": {
    cost: [{ resource: "energy", amount: 3 }],
    stays: { turns: 1 },
  },
  "pathOption:lowca:demoniczny_tropiciel:22:forma_demona": {
    stays: { single: true, turns: 10 },
  },
  "pathOption:lowca:demoniczny_tropiciel:22:zwierzeca_forma_demona": {
    cost: [{ resource: "energy", amount: 2 }],
    byHand: ["2 Kondycji towarzysza"],
    stays: { single: true, turns: 10 },
    limits: [{ times: 1, every: 1, unit: "day" }],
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
  "pathOption:lotr:zwadzca:14:braterskie_zgranie": {
    actions: [
      {
        at: "postać może wybrać jednego sprzymierzeńca",
        verb: "Wybierz",
        certain: true,
        limits: [],
        stays: { single: true },
      },
      {
        at: "darmową akcję „Ruch”",
        verb: "Rusz się",
        certain: true,
        limits: [{ unit: "minute", times: 1, every: 1 }],
      },
    ],
  },
  "pathOption:lotr:zawodowiec:9:zniwiarz": {
    verb: "Przestrasz",
    certain: true,
    limits: [{ unit: "minute", times: 1, every: 10 }],
  },
  "pathOption:lotr:zawodowiec:1:rewolwerowiec": {
    verb: "Strzel",
    certain: false,
    limits: [{ unit: "turn", times: 1, every: 1 }],
  },
  "pathOption:lotr:zawodowiec:18:kontrakt": {
    limits: [
      { unit: "day", times: 3, every: 1 },
      { unit: "fight", times: 1, every: 1 },
    ],
  },
  "pathOption:lotr:msciciel:1:uderzenie_cieni": {
    verb: "Teleportuj",
    certain: true,
    limits: [],
    cost: [{ amount: 2, resource: "energy" }],
  },
  "pathOption:lotr:komandos:22:mistyczna_strzala": {
    verb: "Wzmocnij",
    certain: true,
    limits: [{ unit: "day", times: 1, every: 1 }],
  },
  "pathOption:lotr:komandos:13:tajemny_celownik": {
    verb: "Celuj",
    certain: true,
    limits: [{ unit: "turn", times: 1, every: 1 }],
  },
  "pathOption:lotr:blazen:3:polykacz_plomieni": {
    verb: "Połknij",
    certain: true,
    limits: [],
    stays: { minutes: 10, single: true },
  },
  "pathOption:lotr:blazen:23:kuglarz_doskonaly": {
    verb: "Reakcja",
    certain: true,
    limits: [{ unit: "day", times: 1, every: 1 }],
    takes: [{ resource: "sztuczki-kuglarza", amount: 1 }],
  },
  "pathOption:lotr:blazen:1:sztuczki_kuglarza": {
    verb: "Użyj",
    certain: true,
    limits: [],
    takes: [{ resource: "sztuczki-kuglarza", amount: 1 }],
  },
  "pathOption:lotr:blazen:1:mistrzostwo_zonglowania": {
    actions: [
      {
        at: "zacząć nimi żonglować",
        verb: "Żongluj",
        certain: true,
        limits: [],
        stays: { single: true },
      },
      {
        at: "możesz rzucić tymi przedmiotami",
        verb: "Rzuć",
        certain: false,
        limits: [{ unit: "turn", times: 2, every: 1 }],
      },
    ],
  },
  "pathOption:lotr:zawodowiec:4:perfekcyjna_metoda": {
    certain: false,
    limits: [{ times: 1, every: 1, unit: "turn" }],
  },
  "pathOption:lotr:msciciel:21:awatar_zemsty": {
    stays: { single: true, turns: 3 },
  },
  "pathOption:lotr:msciciel:3:prywatna_vendetta": {
    verb: "Użyj",
    certain: true,
    limits: [{ unit: "fight", times: 1, every: 1 }],
    cost: [{ amount: 1, resource: "preparation" }],
    stays: { single: true },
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
    takes: [],
    cost: [],
    options: [
      {
        id: "oneHanded",
        label: "Jednoręczna",
        cost: [
          { resource: "energy", amount: 4 },
          { resource: "ekscytacja", amount: 6 },
        ],
      },
      {
        id: "twoHanded",
        label: "Dwuręczna",
        cost: [
          { resource: "energy", amount: 6 },
          { resource: "ekscytacja", amount: 9 },
        ],
      },
    ],
  },
  "pathOption:lotr:szybkostrzelny:17:ostrzal_na_oslep": {
    stays: {
      single: true,
      turns: 3,
      upkeep: [
        { resource: "energy", amount: 2 },
        { resource: "ekscytacja", amount: 3 },
      ],
    },
    takes: [{ resource: "ekscytacja", amount: 6 }],
  },
  // Own interpretation: half of 9 Energii is 4, rounded down as every half on p. 10.
  "pathOption:lotr:szybkostrzelny:22:taniec_smierci": {
    takes: [],
    certain: false,
    stays: {
      single: true,
      turns: 3,
      upkeep: [
        { resource: "energy", amount: 3 },
        { resource: "ekscytacja", amount: 4 },
      ],
    },
    options: [
      {
        id: "oneHanded",
        label: "Jednoręczna",
        cost: [
          { resource: "energy", amount: 6 },
          { resource: "ekscytacja", amount: 9 },
        ],
      },
      {
        id: "twoHanded",
        label: "Dwuręczna",
        cost: [
          { resource: "energy", amount: 9 },
          { resource: "ekscytacja", amount: 12 },
        ],
        stays: {
          turns: 3,
          upkeep: [
            { resource: "energy", amount: 4 },
            { resource: "ekscytacja", amount: 6 },
          ],
        },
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
    takes: [{ resource: "silver", amount: 40 }],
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
        takes: [{ resource: "beczka-prochu", amount: 1 }],
      },
      {
        at: "Do wykonania 2 beczek",
        verb: "Wytwórz",
        makes: { thing: "beczka-prochu", amount: 2 },
        certain: true,
        cost: [{ resource: "preparation", amount: 1 }],
        byHand: ["naczynie i proch"],
      },
    ],
  },

  // Paths · kaplan
  "pathOption:kaplan:wyznawca_swietego_swiatla:7:odrzucenie_mroku": {
    verb: "Wzmocnij",
    cost: [{ resource: "energy", amount: 1 }],
    per: { label: "Punkty Energii", max: 2 },
  },
  "pathOption:kaplan:wyznawca_swietego_swiatla:22:ostatnia_nadzieja": {
    limits: [{ times: 1, every: 1, unit: "day" }],
  },
  "pathOption:kaplan:mentalista:8:mentalne_zwierciadlo": {
    verb: "Odbij",
    limits: [{ times: 1, every: 1, unit: "hour" }],
  },
  "pathOption:kaplan:kaplan_banku_swiatowego:21:zywiolak_pieniadza": {
    stays: { minutes: 1 },
  },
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
      {
        at: "Przerzut",
        verb: "Ponów",
        certain: true,
        takes: [{ resource: "punkty-opieki", amount: 2 }],
      },
      {
        at: "Zadanie obrażeń",
        verb: "Wzmocnij",
        certain: true,
        takes: [{ resource: "punkty-opieki", amount: 1 }],
      },
      {
        at: "Regeneracja",
        verb: "Odnów",
        certain: true,
        takes: [{ resource: "punkty-opieki", amount: 1 }],
      },
      {
        at: "Powstanie",
        verb: "Powstań",
        certain: true,
        takes: [{ resource: "punkty-opieki", amount: 2 }],
      },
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
    actions: [
      {
        at: "możesz wytworzyć wzmocnione magicznie strzały",
        verb: "Zaklnij",
        cost: [{ resource: "preparation", amount: 1 }],
        takes: [{ resource: "amunicja", amount: 1 }],
        makes: { thing: "strzala-urokow" },
      },
      {
        at: "Kiedy wystrzeliwujesz strzał podstawowy",
        verb: "Wystrzel",
        takes: [{ resource: "strzala-urokow", amount: 1 }],
      },
    ],
  },
  "pathOption:kaplan:lowca_cieni:13:mojo_mysliwych": {
    limits: [{ times: 1, every: 1, unit: "turn" }],
    cost: [{ resource: "stamina", amount: 1 }],
    verb: "Celuj",
  },
  "pathOption:kaplan:lowca_cieni:19:strzaly_wiekszych_urokow": {
    cost: [{ resource: "preparation", amount: 2 }],
    takes: [{ resource: "amunicja", amount: 1 }],
    verb: "Zaklnij",
    makes: { thing: "strzala-urokow" },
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
    options: [
      {
        id: "usual",
        label: "Zwykle",
        cost: [{ resource: "preparation", amount: 1 }],
        usual: true,
      },
      {
        id: "minute",
        label: "Rzucana minutę",
        cost: [{ resource: "preparation", amount: 1 }],
        stays: { minutes: 1440 },
      },
    ],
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
    takes: [{ resource: "krysztal-magiczny", amount: 1 }],
    stays: { single: true, minutes: 1440 },
  },
  "pathOption:kaplan:mentalista:3:uleczona_jazn": {
    takes: [{ resource: "pyl-magiczny", amount: 1 }],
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
    actions: [
      {
        at: "możesz wykonać nabożeństwo",
        verb: "Przygotuj",
        byHand: [
          "10 srebrnych monet lub o 1/20 CHA mniej po dniu bez aktywacji",
        ],
        stays: { single: true },
      },
      {
        at: "możesz zamiast tego aktywować",
        verb: "Osłoń",
        stays: { single: true, turns: 1 },
      },
    ],
  },
  "pathOption:kaplan:kaplan_banku_swiatowego:10:slowo_cienia_wyzysk": {
    actions: [
      {
        at: "Postać może użyć 4 ładunków",
        verb: "Wyssij",
        certain: true,
        takes: [{ resource: "wyzysk", amount: 4 }],
      },
      {
        at: "Postać może poświęcić 6 ładunków",
        verb: "Odnów",
        certain: true,
        takes: [{ resource: "wyzysk", amount: 6 }],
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
  "pathOption:mnich:droga_piesci:8:opt_3": {
    verb: "Skup się",
    certain: true,
    limits: [{ times: 1, every: 1, unit: "turn" }],
  },
  "pathOption:mnich:droga_ostrza:11:gola_doskonalosc": {
    verb: "Odnów",
    certain: true,
    limits: [{ times: 1, every: 1, unit: "turn" }],
  },
  "pathOption:mnich:droga_duszy:8:mobilnosc": {
    verb: "Rusz się",
    certain: true,
    limits: [{ times: 1, every: 1, unit: "turn" }],
  },
  "pathOption:mnich:droga_plomienia:21:bekniecie_smoka": {
    once: [{ resource: "energy", amount: 8 }],
    cost: [{ resource: "energy", amount: -1 }],
    per: { label: "Łyki", min: 0, max: 8 },
    byHand: ["0,2 litra gorzałki"],
  },
  "pathOption:mnich:droga_ostrza:4:dwa_ostrza": {
    verb: "Atakuj",
    certain: false,
    limits: [{ times: 2, every: 1, unit: "turn" }],
  },
  "pathOption:mnich:droga_duszy:1:duchowa_manifestacja": {
    stays: { single: true },
    per: { label: "Istoty", max: 1 },
  },
  "pathOption:mnich:droga_ostrza:15:lustrzane_odbicia": {
    stays: { single: true, turns: 4 },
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
        verb: "Przemień",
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
        takes: [{ resource: "fala", amount: 3 }],
      },
      {
        at: "„Uderzenie”",
        verb: "Atakuj",
        certain: false,
        takes: [{ resource: "fala", amount: 3 }],
      },
      {
        at: "„Olśnienie”",
        verb: "Odnów",
        certain: true,
        takes: [{ resource: "fala", amount: 3 }],
      },
    ],
  },
  "pathOption:mnich:droga_piesci:21:ciosy_grzmotu": {
    cost: [{ resource: "energy", amount: 1 }],
    certain: false,
    limits: [{ times: 1, every: 1, unit: "turn" }],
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
    per: { label: "Istoty", max: 1 },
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
  "pathOption:druid:mowca_lasu:8:wladca_drzew": {
    verb: "Dwa cele",
    certain: false,
    limits: [],
    cost: [{ amount: 3, resource: "energy" }],
  },
  "pathOption:druid:kaznodzieja_xaviusa:4:demoniczne_pazury": {
    verb: "Wzmocnij",
    certain: true,
    limits: [],
    byHand: ["+1d4 Szaleństwa zgodnie z rzutem obrażeń"],
  },
  "pathOption:druid:kaznodzieja_xaviusa:22:szczyt_zla": {
    actions: [
      {
        at: "Na początku dnia",
        verb: "Obniż",
        certain: true,
        limits: [{ unit: "day", times: 1, every: 1 }],
        byHand: ["wybrana liczba punktów Energii lub Kondycji do końca dnia"],
      },
      {
        at: "Po przeskoku Macki",
        verb: "Przywołaj",
        certain: true,
        limits: [],
        calls: true,
        per: { label: "Istoty", max: 1 },
      },
    ],
  },
  "pathOption:druid:grzybomanta:4:magiczne_spory": {
    verb: "Użyj",
    certain: true,
    limits: [],
    cost: [{ amount: 1, resource: "energy" }],
    stays: { turns: 2 },
  },
  "pathOption:druid:grzybomanta:16:grzybicze_przywolania": {
    verb: "Wzmocnij",
    certain: true,
    limits: [],
    cost: [{ amount: 1, resource: "energy" }],
  },
  "pathOption:druid:druid_kla:9:dusiciel": {
    verb: "Owiń się",
    certain: false,
    limits: [],
    stays: { single: true },
  },
  "pathOption:druid:dinomanta:2:prastare_formy": {
    actions: [
      {
        at: "Forma Raptora",
        verb: "Wzmocnij",
        certain: true,
        limits: [],
        cost: [{ amount: 2, resource: "stamina" }],
      },
    ],
  },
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
    calls: true,
    per: { label: "Istoty", max: 1 },
    stays: { single: true },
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
    takes: [{ resource: "krysztal-magiczny", amount: 7 }],
  },
  "pathOption:druid:adept_astromancji:1:materia_miedzygwiezdna": {
    options: [
      {
        id: "effect",
        label: "Leczenie lub obrażenia",
        cost: [{ resource: "gwiezdny-pyl", amount: 2 }],
      },
      {
        id: "destiny",
        label: "Punkt Przeznaczenia",
        cost: [{ resource: "gwiezdny-pyl", amount: 4 }],
      },
    ],
    limits: [{ times: 1, every: 1, unit: "turn" }],
  },
  "pathOption:druid:adept_astromancji:15:wyladowanie": {
    takes: [{ resource: "gwiezdny-pyl", amount: "all" }],
  },
  "pathOption:druid:druid_kla:22:oczyszczony_druid_kla": {
    calls: "together",
    stays: { turns: 10 },
  },
  "pathOption:druid:kaznodzieja_xaviusa:1:chaotyczne_duchy_natury": "none",

  // Paths · szaman
  "pathOption:szaman:zaklinacz_bojowy:4:splot_ducha": {
    stays: { turns: 2 },
    limits: [{ times: 1, every: 1, unit: "turn" }],
  },
  "pathOption:szaman:zaklinacz_bojowy:21:ulepszone_zaklinanie_bojowe": {
    cost: [{ resource: "energy", amount: 3 }],
    verb: "Dopłać",
  },
  "pathOption:szaman:zaklinacz_bojowy:12:zaklecie_rozszerzone": {
    cost: [{ resource: "energy", amount: 3 }],
    verb: "Dopłać",
  },
  "pathOption:szaman:zaklinacz_bojowy:12:zaklecie_ofensywne": {
    cost: [{ resource: "energy", amount: 3 }],
    verb: "Dopłać",
  },
  "pathOption:szaman:zaklinacz_bojowy:12:zaklecie_leczace": {
    cost: [{ resource: "energy", amount: 3 }],
    verb: "Dopłać",
  },
  "pathOption:szaman:zaklinacz_bojowy:12:zaklecie_defensywne": {
    cost: [{ resource: "energy", amount: 3 }],
    verb: "Dopłać",
  },
  "pathOption:szaman:prorok:13:wykorzystanie_zmian": {
    limits: [{ times: 1, every: 1, unit: "turn" }],
    verb: "Użyj akcji",
  },
  "pathOption:szaman:szaman_bitewny:9:wyladowanie": {
    limits: [{ times: 1, every: 1, unit: "turn" }],
    verb: "Wystrzel",
  },
  "pathOption:szaman:stroz_duchow_dziczy:22:harmoniczne_duchy": {
    verb: "Dwa bonusy",
    cost: [{ resource: "preparation", amount: 2 }],
  },
  "pathOption:szaman:mroczny_szaman:3:szalencze_starania": {
    verb: "Przerzuć",
    byHand: ["zyskaj 6 Szaleństwa (maks. 2 razy na sesję)"],
  },
  "pathOption:szaman:mroczny_szaman:1:mistrz_ewolucji": {
    actions: [
      {
        at: "Możesz zużyć zdobyte punkty PE",
        verb: "Wykup",
        takes: [{ resource: "punkty-ewolucji", amount: 1 }],
        per: { label: "Punkty Ewolucji", max: 25 },
      },
      {
        at: "Możesz też zużyć 6 PE",
        verb: "Losuj",
        takes: [{ resource: "punkty-ewolucji", amount: 6 }],
      },
    ],
  },
  "pathOption:szaman:kultysta_mlota_zmierzchu:9:niejasne_wizje": {
    certain: false,
    stays: { single: true, minutes: 1440 },
  },
  "pathOption:szaman:medrzec_glebin:1:ukajajace_wody": {
    byHand: ["25 punktów Doświadczenia spowiadanego"],
  },
  "pathOption:szaman:bagienny_pustelnik:6:symbioza": {
    byHand: ["1d4 Życia Żywiołaka"],
  },
  "pathOption:szaman:bagienny_pustelnik:6:lacznik": {
    byHand: ["1d4 Życia Żywiołaka"],
  },
  "pathOption:szaman:medrzec_glebin:14:burzowe_wichry": {
    cost: [{ resource: "energy", amount: 3 }],
    verb: "Dopłać",
  },
  "pathOption:szaman:goblinska_szkola_szamanizmu:3:zywiolaki_wspomagane": {
    cost: [{ resource: "scrap", amount: 2 }],
    verb: "Dopłać",
  },
  "pathOption:szaman:goblinska_szkola_szamanizmu:16:skalne_fortyfikacje": {
    cost: [{ resource: "scrap", amount: 1 }],
    verb: "Dopłać",
  },
  "pathOption:szaman:szaman_bitewny:3:furia_przodkow": {
    actions: [
      {
        at: "Przelanie",
        verb: "Odnów",
        takes: [{ resource: "furia", amount: 4 }],
      },
      {
        at: "Przyspieszenie",
        verb: "Przyspiesz",
        takes: [{ resource: "furia", amount: 4 }],
      },
      {
        at: "Naładowanie",
        verb: "Wzmocnij",
        takes: [{ resource: "furia", amount: 6 }],
        stays: { turns: 1 },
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
    takes: [{ resource: "punkty-ewolucji", amount: 2 }],
    stays: { minutes: 10 },
  },
  "pathOption:szaman:mroczny_szaman:19:nova_pustki_i_zepsucia_wywolujesz_wybuch":
    { stays: { turns: 10 } },
  "pathOption:szaman:wiedzma:8:soki_wrogow": {
    actions: [
      {
        at: "możesz uwarzyć dawkę",
        verb: "Uwarz",
        makes: { thing: "sok-wroga" },
        certain: true,
        cost: [{ resource: "preparation", amount: 1 }],
        byHand: ["pozostałości pokonanego wroga"],
      },
      {
        at: "Wypicie innego eliksiru",
        verb: "Wypij",
        certain: true,
        takes: [{ resource: "sok-wroga", amount: 1 }],
        stays: { single: true, minutes: 1440 },
      },
    ],
  },
  "pathOption:szaman:wiedzma:8:soki_przyjaciela": {
    actions: [
      {
        at: "możesz uwarzyć dawkę",
        verb: "Uwarz",
        makes: { thing: "sok-przyjaciela" },
        cost: [{ resource: "preparation", amount: 1 }],
        limits: [{ times: 1, every: 1, unit: "day" }],
        byHand: ["krew sojusznika"],
      },
      {
        at: "którą możesz wypić",
        verb: "Wypij",
        cost: [],
        limits: null,
        takes: [{ resource: "sok-przyjaciela", amount: 1 }],
        stays: { minutes: 1440 },
      },
    ],
  },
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
    cost: [{ resource: "energy", amount: 1 }],
    once: [{ resource: "energy", amount: 1 }],
    per: { label: "Cele" },
    limits: [{ times: 1, every: 3, unit: "turn" }],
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
        takes: [{ resource: "wir-duchow", amount: 2 }],
      },
      {
        at: "Kiedy rzucisz z sukcesem zdolność zadającą",
        verb: "Wzmocnij",
        certain: true,
        takes: [{ resource: "wir-duchow", amount: 2 }],
      },
      {
        at: "Możesz wykonać dodatkowy",
        verb: "Atakuj",
        certain: false,
        limits: [{ times: 1, every: 1, unit: "turn" }],
        takes: [{ resource: "wir-duchow", amount: 4 }],
      },
      {
        at: "Regenerujesz 1 Punkt Przeznaczenia",
        verb: "Odnów",
        certain: true,
        takes: [{ resource: "wir-duchow", amount: 3 }],
      },
      {
        at: "Kiedy otrzymujesz obrażenia",
        verb: "Osłoń",
        certain: true,
        takes: [{ resource: "wir-duchow", amount: 4 }],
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
    takes: [{ resource: "pieczecie", amount: 5 }],
  },
  "pathOption:szaman:zaklinacz_bojowy:9:pieczec_wody": {
    takes: [{ resource: "pieczecie", amount: 5 }],
  },
  "pathOption:szaman:zaklinacz_bojowy:9:pieczec_wiatru": {
    takes: [{ resource: "pieczecie", amount: 5 }],
  },
  "pathOption:szaman:zaklinacz_bojowy:9:pieczec_ziemi": {
    takes: [{ resource: "pieczecie", amount: 5 }],
  },
  "pathOption:szaman:zaklinacz_bojowy:16:transmogryfikacja": {
    byHand: ["pył lub kryształy magiczne według tabeli"],
  },
  "pathOption:szaman:zaklinacz_bojowy:16:przekuwanie": {
    takes: [{ resource: "pyl-magiczny", amount: 1 }],
  },
  "pathOption:szaman:bagienny_pustelnik:1:zywiolak_moczarow": {
    certain: false,
    stays: { single: true },
    per: { label: "Istoty", max: 1 },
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
  "pathOption:czarnoksieznik:nekrolita:17:infuzja": {
    verb: "Wzmocnij",
    certain: true,
    takes: [{ resource: "infuzja", amount: 1 }],
    per: { label: "Ładunki", max: 10 },
  },
  "pathOption:czarnoksieznik:lowca_demonow:8:kopyta": {
    verb: "Wzmocnij",
    certain: true,
    cost: [{ resource: "stamina", amount: 1 }],
  },
  "pathOption:czarnoksieznik:czarnoksieznik_czarnego_zniwa:5:magia_rytualna": {
    cost: [{ resource: "preparation", amount: 1 }],
    verb: "Przygotuj",
  },
  "pathOption:czarnoksieznik:czarnoksieznik_czarnego_zniwa:21:plan_awaryjny": {
    cost: [{ resource: "preparation", amount: 1 }],
  },
  "pathOption:czarnoksieznik:lowca_demonow:22:forma_demona": {
    isStance: false,
    stays: { single: true, turns: 10 },
    limits: [{ times: 1, every: 1, unit: "day" }],
  },
  "pathOption:czarnoksieznik:imp_onujacy_czarownik:1:imp_chowaniec": {
    stays: { single: true },
    per: { label: "Istoty", max: 1 },
  },
  "pathOption:czarnoksieznik:sluzebnik_legionu:5:rytual_ofiarny": {
    cost: [{ resource: "preparation", amount: 1 }],
    byHand: ["żywa istota rozumna"],
    stays: { minutes: 1440 },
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
    per: { label: "Istoty", max: 1 },
  },
  "pathOption:czarnoksieznik:prawnik_z_piekla_rodem:13:osobisty_sekretarz": {
    stays: { single: true },
    per: { label: "Istoty", max: 1 },
  },
  "pathOption:czarnoksieznik:czarownik_pustki:1:pomioty_pustki": "none",
  "pathOption:czarnoksieznik:czarownik_pustki:1:niespetany_wedrowiec": "none",
  "pathOption:czarnoksieznik:czarownik_pustki:10:wladca_pustki": {
    stays: { single: true, turns: 10 },
  },
  "pathOption:czarnoksieznik:czarownik_pustki:18:koszmary_z_pustki": {
    limits: [{ times: 1, every: 1, unit: "day" }],
    stays: { turns: 10 },
    per: { label: "Istoty", max: 1 },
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
        takes: [{ resource: "zasilenie", amount: 2 }],
      },
      {
        at: "Kolejna istota przywołana",
        verb: "Wzmocnij",
        certain: true,
        takes: [{ resource: "zasilenie", amount: 3 }],
      },
      {
        at: "Twoja kolejna zdolność",
        verb: "Uzdrów",
        certain: true,
        takes: [{ resource: "zasilenie", amount: 5 }],
      },
      {
        at: "Zadajesz wszystkim",
        verb: "Zrań",
        certain: true,
        takes: [{ resource: "zasilenie", amount: 7 }],
      },
      {
        at: "Do początku kolejnej tury",
        verb: "Aktywuj",
        certain: true,
        takes: [{ resource: "zasilenie", amount: 10 }],
      },
    ],
  },
  "pathOption:czarnoksieznik:plugawiciel_krwi:3:demony_z_krwi": {
    limits: [{ times: "1+1/33 Szaleństwa", every: 1, unit: "turn" }],
    per: { label: "Istoty", max: 1 },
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
  "pathOption:mag:zaklinacz_bojowy:4:magiczny_splot": {
    cost: [{ resource: "energy", amount: 4 }],
    verb: "Dopłać",
  },
  "pathOption:mag:zaklinacz_bojowy:21:ulepszone_zaklinanie_bojowe": {
    cost: [{ resource: "energy", amount: 3 }],
    verb: "Dopłać",
  },
  "pathOption:mag:zaklinacz_bojowy:12:zaklecie_rozszerzone": {
    cost: [{ resource: "energy", amount: 3 }],
    verb: "Dopłać",
  },
  "pathOption:mag:zaklinacz_bojowy:12:zaklecie_ofensywne": {
    cost: [{ resource: "energy", amount: 3 }],
    verb: "Dopłać",
  },
  "pathOption:mag:zaklinacz_bojowy:12:zaklecie_leczace": {
    cost: [{ resource: "energy", amount: 3 }],
    verb: "Dopłać",
  },
  "pathOption:mag:zaklinacz_bojowy:12:zaklecie_defensywne": {
    cost: [{ resource: "energy", amount: 3 }],
    verb: "Dopłać",
  },
  "pathOption:mag:wedrujacy_w_czasie:3:wejrzenie_w_linie_czasu": {
    takes: [{ resource: "piaski-czasu", amount: 1 }],
    certain: true,
  },
  "pathOption:mag:wedrujacy_w_czasie:1:skradziony_czas": {
    takes: [{ resource: "piaski-czasu", amount: 4 }],
    certain: true,
  },
  "pathOption:mag:wedrujacy_w_czasie:17:zatrzymanie": {
    takes: [{ resource: "piaski-czasu", amount: 4 }],
    certain: false,
  },
  "pathOption:mag:technomag:4:wzmocniony_lancuch": {
    cost: [{ resource: "energy", amount: 3 }],
    certain: false,
    verb: "Oburącz",
  },
  "pathOption:mag:spaczony_mag:12:plomien_i_bol": {
    cost: [{ resource: "preparation", amount: 1 }],
  },
  "pathOption:mag:magiczne_ostrze:7:tajemna_mobilnosc": {
    cost: [{ resource: "energy", amount: 2 }],
    limits: [{ times: 1, every: 1, unit: "turn" }],
    verb: "Dopłać",
  },
  "pathOption:mag:mag_starszej_drogi:5:wzmocnione_pociski": {
    cost: [{ resource: "energy", amount: 1 }],
    verb: "Wzmocnij",
  },
  "pathOption:mag:mag_starszej_drogi:22:fala_glebi_mroz": {
    stays: { turns: "4+1/10 INT" },
  },
  "pathOption:mag:mag_starszej_drogi:13:wygnanie": { stays: { turns: 1 } },
  "pathOption:mag:dziedzic_tytanow:8:cialo_z_platyny": {
    takes: [{ resource: "forma-tytanow", amount: 1 }],
  },
  "pathOption:mag:arkaniczny_animator:21:burza_materii": {
    stays: { turns: 3 },
  },
  "pathOption:mag:arkaniczny_animator:12:telekinetyczne_ostrza": {
    verb: "Ponów atak",
    certain: false,
    limits: [{ times: 1, every: 1, unit: "turn" }],
  },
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
      per: { label: "Istoty", max: 1 },
      byHand: ["2 ciała lub 1 duże ciało"],
      cost: [{ resource: "preparation", amount: 2 }],
      stays: {},
    },
  "pathOption:mag:akolita_kultu_potepionych:4:ozywienie_nieumarlego_ranga_i": {
    per: { label: "Istoty", max: 1 },
    byHand: ["1 ciało"],
    cost: [
      { resource: "preparation", amount: 1 },
      { resource: "energy", amount: 4 },
    ],
    stays: {},
  },
  "pathOption:mag:akolita_kultu_potepionych:22:ozywienie_nieumarlego_ranga_iii":
    {
      per: { label: "Istoty", max: 1 },
      byHand: ["6 zwłok (duże liczą się podwójnie)"],
      cost: [{ resource: "preparation", amount: 3 }],
      stays: {},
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
        takes: [{ resource: "piromanta", amount: 3 }],
      },
      {
        at: "Regenerujesz 2d4 Życia",
        verb: "Uzdrów",
        certain: true,
        takes: [{ resource: "piromanta", amount: 3 }],
      },
      {
        at: "Zwiększasz zasięg",
        verb: "Przyspiesz",
        certain: true,
        takes: [{ resource: "piromanta", amount: 3 }],
      },
      {
        at: "Regenerujesz 1 Punkt Przygotowania",
        verb: "Przygotuj",
        certain: true,
        takes: [{ resource: "piromanta", amount: 8 }],
      },
    ],
  },
  "pathOption:mag:dziedzic_tytanow:1:forma_wykuta_przez_tytanow": {
    // The first turn in it is free: "minione tury nalicza się na początku każdej kolejnej tury".
    stays: {
      single: true,
      upkeep: [{ resource: "forma-tytanow", amount: 1 }],
    },
  },
  "pathOption:mag:magiczne_ostrze:22:wachlarz_mieczy": {
    actions: [
      {
        at: "za 0,5 tury",
        cost: [{ resource: "energy", amount: 6 }],
        limits: [{ times: 1, every: 1, unit: "day" }],
        stays: { turns: 10, single: true },
      },
      {
        at: "Raz na turę",
        verb: "Atakuj",
        certain: false,
        limits: [{ times: 1, every: 1, unit: "turn" }],
        byHand: ["1 miecz"],
      },
    ],
  },
  "pathOption:mag:magiczne_ostrze:22:mur_ostrzy": { stays: { turns: 3 } },
  "pathOption:mag:technomag:1:wynalazca": {
    cost: [{ resource: "preparation", amount: 1 }],
    verb: "Wytwórz",
  },
  "pathOption:mag:technomag:21:cudo_techniki": {
    per: { label: "Istoty", max: 1 },
    verb: "Zbuduj",
    cost: [{ resource: "preparation", amount: 3 }],
    takes: [
      { resource: "zelazo", amount: 15 },
      { resource: "krysztal-magiczny", amount: 3 },
    ],
    byHand: ["części za 10 złota"],
  },
  "pathOption:mag:technomag:4:wzmocnione_rekawice": {
    cost: [{ resource: "energy", amount: 1 }],
  },
  "pathOption:mag:arkaniczny_animator:17:belkoczace_ksiegi": {
    byHand: ["4 zwoje"],
  },
  "pathOption:mag:arkaniczny_animator:6:telekinetyczny_rzut": {
    actions: [
      {
        at: "magicznie rzucasz",
        cost: [{ resource: "energy", amount: 2 }],
        certain: false,
      },
      {
        at: "Przy trafieniu krytycznym luźnym przedmiotem",
        verb: "Ożyw",
        stays: { turns: 4 },
      },
    ],
  },
  "pathOption:mag:arkaniczny_animator:12:ozywiona_zbroja": {
    byHand: ["zestaw zbroi"],
  },
  "pathOption:mag:zaklinacz_bojowy:1:zaklinanie_bojowe": {
    cost: [
      { resource: "energy", amount: 4 },
      { resource: "preparation", amount: 1 },
    ],
    limits: [{ times: 1, every: 1, unit: "fight" }],
    stays: {},
  },
  "pathOption:mag:zaklinacz_bojowy:9:pieczec_lodu": {
    takes: [{ resource: "pieczecie", amount: 5 }],
  },
  "pathOption:mag:zaklinacz_bojowy:9:pieczec_tajemna": {
    takes: [{ resource: "pieczecie", amount: 5 }],
  },
  "pathOption:mag:zaklinacz_bojowy:16:transmogryfikacja": {
    byHand: ["pył lub kryształy magiczne według tabeli"],
  },
  "pathOption:mag:zaklinacz_bojowy:16:przekuwanie": {
    takes: [{ resource: "pyl-magiczny", amount: 1 }],
  },
  "pathOption:mag:zaklinacz_bojowy:9:pieczec_ognia": {
    takes: [{ resource: "pieczecie", amount: 5 }],
  },
  "pathOption:mag:wedrujacy_w_czasie:17:nieoznaczonosc": {
    limits: [{ times: 1, every: 1, unit: "turn" }],
  },
  "pathOption:mag:wedrujacy_w_czasie:22:ochrona_przed_paradoksem": {
    limits: [{ times: 1, every: 1, unit: "day" }],
  },

  // Paths · majster
  "pathOption:majster:tytaniczna_inzynieria:4:forma_z_kamienia": {
    stays: { turns: 1, single: true },
  },
  "pathOption:majster:tytaniczna_inzynieria:22:inspiracja_placowek": {
    actions: [
      {
        at: "Ulduar",
        verb: "Przywołaj",
        calls: true,
        per: { label: "Istoty", max: 1 },
        limits: [{ unit: "fight", times: 1, every: 1 }],
      },
      {
        at: "Uldum",
        verb: "Wezwij",
        stays: { turns: 4 },
        limits: [{ unit: "fight", times: 1, every: 1 }],
      },
    ],
  },
  "pathOption:majster:tytaniczna_inzynieria:12:rzadkie_materialy": {
    verb: "Wzmocnij",
    takes: [{ resource: "lepszy-zlom", amount: 1 }],
    certain: true,
  },
  "pathOption:majster:inzynieria_saperska:3:sabotazysta": {
    cost: [],
    certain: false,
    options: [
      {
        id: "construct",
        label: "Konstrukt",
        cost: [{ resource: "scrap", amount: 1 }],
      },
      {
        id: "other",
        label: "Inny cel",
        cost: [
          { resource: "scrap", amount: 1 },
          { resource: "preparation", amount: 1 },
        ],
      },
    ],
  },
  "pathOption:majster:inzynieria_saperska:21:techniczna_precyzja": {
    verb: "Celuj",
    certain: true,
    limits: [{ unit: "turn", times: 1, every: 1 }],
  },
  "pathOption:majster:inzynieria_plonacego_legionu:4:mechaniczne_protezy": {
    verb: "Dopłać",
    certain: true,
    cost: [{ resource: "scrap", amount: 1 }],
  },
  "pathOption:majster:goblinska_inzynieria:23:teoria_wielkiego_wybuchu": {
    verb: "Wytwórz",
    stays: { minutes: "10+1/1 INT" },
  },
  "pathOption:majster:goblinska_inzynieria:10:najszybsze_rakiety": {
    verb: "Dopłać",
    certain: true,
    cost: [{ resource: "energy", amount: 2 }],
    stays: { turns: 2 },
  },
  "pathOption:majster:gnomia_inzynieria:9:doskonala_naprawa": {
    verb: "Dopłać",
    certain: true,
    cost: [{ resource: "energy", amount: 2 }],
    takes: [{ resource: "perfekcjonizm", amount: 1 }],
  },
  "pathOption:majster:gnomia_inzynieria:4:perfekcjonizm": {
    takes: [{ resource: "perfekcjonizm", amount: "all" }],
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
    verb: "Użyj",
    certain: true,
    cost: [{ resource: "stamina", amount: 1 }],
    stays: { turns: 1 },
    limits: [{ times: 1, every: 1, unit: "turn" }],
  },
  "pathOption:majster:krasnoludzka_inzynieria:22:krasnoludzkie_wynalazki": {
    calls: true,
    per: { label: "Istoty", max: 1 },
    verb: "Zbuduj",
    byHand: ["surowce za 15 złotych monet za każdą konstrukcję"],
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
    actions: [
      {
        at: "Możesz użyć jej",
        verb: "Strzel",
        certain: false,
        takes: [{ resource: "specyfik", amount: 1 }],
      },
      {
        at: "Załadowanie specjalnego specyfiku",
        verb: "Załaduj",
        makes: { thing: "specyfik", amount: "1/10 INT" },
        certain: true,
        cost: [{ resource: "preparation", amount: 1 }],
        byHand: ["składniki za 5 srebra"],
      },
    ],
  },
  "pathOption:majster:inzynieria_plagi:8:mieso_armatnie": {
    cost: [{ resource: "energy", amount: 1 }],
    certain: false,
    byHand: ["przyzwany nieumarły"],
  },
  "pathOption:majster:inzynieria_plagi:12:rzeznia_na_kolach": {
    takes: [{ resource: "krysztal-magiczny", amount: 1 }],
    byHand: ["części za 10 złota"],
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
      takes: [
        { resource: "zelazo", amount: 20 },
        { resource: "serce-magii", amount: 1 },
      ],
      byHand: ["części za 15 złota"],
      stays: { single: true },
      verb: "Zbuduj",
    },
  "pathOption:majster:tytaniczna_inzynieria:7:oczyszczenie_organiczne": {
    limits: [{ unit: "day", times: "1/20 INT", every: 1 }],
    stays: { single: true, turns: 2 },
  },
  "pathOption:majster:tytaniczna_inzynieria:12:golemy_z_placowek": {
    calls: true,
    per: { label: "Istoty", max: "1/20 INT" },
    verb: "Zbuduj",
    certain: true,
    cost: [{ resource: "preparation", amount: 1 }],
    byHand: ["części za 2 złota za każdy konstrukt"],
  },
  "pathOption:majster:inzynieria_mogu:13:kula_krwi": {
    stays: { single: true, minutes: 1440 },
  },
  "pathOption:majster:inzynieria_mogu:21:golem_animy": {
    takes: [{ resource: "krysztal-magiczny", amount: 1 }],
    byHand: [
      "surowce za 10 złotych monet",
      "5 maksymalnego Życia",
      "10 litrów krwi",
    ],
    stays: { single: true },
    per: { label: "Golem", max: 1 },
    calls: true,
  },
  // Summoned creatures
  "ability:istoty_przywolane:przebiegly_zmiana_pozycji": "none",
  "ability:istoty_przywolane:zywiolak_wody_zyciodajna_woda": "none",
  "ability:istoty_przywolane:furiat_pocisk_gniewu": "none",
  "ability:istoty_przywolane:zywiolak_pieniadza_pieniadz_czyni_cuda": {
    certain: true,
    takes: [{ resource: "gold", amount: 1 }],
    limits: [{ times: 1, every: 1, unit: "turn" }],
  },
  "ability:istoty_przywolane:grzybowy_olbrzym_nova_rozkladu": "none",
  "ability:istoty_przywolane:grzybowy_olbrzym_cios_grzybowca": "none",
  "ability:istoty_przywolane:zywiolak_slodyczy_haj_cukrowy": "none",
  "ability:istoty_przywolane:zywiolak_slodyczy_karmelowy_pancerz": "none",
  "ability:istoty_przywolane:zywiolak_slodyczy_lukrowany_strzal": "none",

  // Books and talents · wojownik
  "talent:wojownik:25:smiertelnie_spokojny": {
    stays: { turns: 1 },
    limits: [{ unit: "hour", times: 1, every: 1 }],
  },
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
  "ability:furia:pragnienie_juchy": {
    takes: [{ resource: "jucha", amount: 7 }],
  },
  "ability:orez:heroiczny_cios": { fullOnFail: true },
  "ability:orez:kontratak": {
    cost: [{ resource: "stamina", amount: 1 }],
    certain: false,
  },
  "ability:orez:pokonanie": { stays: { turns: 3 } },
  "ability:protekcja:okrzyk_obronny": { stays: { turns: 3 } },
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
        takes: [{ resource: "krysztal-magiczny", amount: 1 }],
      },
      {
        at: "Uświęcenie",
        verb: "Uświęć",
        certain: false,
        cost: [{ resource: "energy", amount: 8 }],
        takes: [{ resource: "pyl-magiczny", amount: 1 }],
        castTurns: 3,
      },
    ],
  },
  "ability:swiatlo:nakladanie_rak": {
    limits: [{ times: 1, every: 1, unit: "hour" }],
    stays: { turns: 6 },
  },
  "ability:swiatlo:oczyszczajaca_laska": {
    takes: [{ resource: "pyl-magiczny", amount: 2 }],
  },
  "ability:swiatlo:swiete_uniesienie": {
    limits: [{ times: 1, every: 1, unit: "hour" }],
    stays: { turns: 3, single: true },
  },
  "ability:ochrona:obronca_ucisnionych": {
    stays: { turns: 3 },
    limits: [{ times: 1, every: 1, unit: "turn" }],
  },
  "ability:ochrona:przelamanie_ochrony": { fullOnFail: true },
  "ability:ochrona:niezachwiana_wiara": { stays: { turns: "2+1/15 SPT" } },
  "ability:ochrona:niezachwiany_obronca": {
    stays: { turns: 1 },
    takes: [{ resource: "niezachwiany-obronca", amount: 3 }],
  },
  "ability:pomsta:kontratak": {
    cost: [{ resource: "stamina", amount: 1 }],
    certain: false,
  },
  "ability:pomsta:orez_swiatlosci": {
    verb: "Osłoń",
    cost: [
      { resource: "vengeance", amount: 3 },
      { resource: "energy", amount: 6 },
      { resource: "stamina", amount: 2 },
    ],
    limits: [{ times: 1, every: 1, unit: "hour" }],
    stays: { turns: 1 },
  },
  "talent:paladyn:20:straznik_krolow": {
    per: { label: "Istoty", max: 1 },
    limits: [{ times: 1, every: 1, unit: "day" }],
    stays: { turns: "1+1/20 SPT" },
  },
  // Books and talents · łowca
  "ability:strzelectwo:staly_grunt": {
    certain: false,
    takes: [{ resource: "staly-grunt", amount: 5 }],
  },
  "ability:strzelectwo:wybuchowy_pocisk": {
    actions: [
      {
        at: "Przygotowujesz do wystrzału",
        verb: "Wystrzel",
        certain: false,
        cost: [{ resource: "energy", amount: 4 }],
        takes: [{ resource: "wybuchowy-pocisk", amount: 1 }],
      },
      {
        at: "Wytworzenie wybuchowego pocisku",
        verb: "Wytwórz",
        makes: { thing: "wybuchowy-pocisk" },
        certain: true,
        takes: [
          { resource: "zolty-proch", amount: 1 },
          { resource: "amunicja", amount: 1 },
        ],
      },
    ],
  },
  "ability:strzelectwo:znak_lowcy": { stays: { single: true, turns: 11 } },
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
        takes: [{ resource: "ognista-pulapka", amount: 1 }],
        stays: {},
      },
      {
        at: "Każda pułapka waży",
        verb: "Wytwórz",
        makes: { thing: "ognista-pulapka" },
        certain: true,
        takes: [{ resource: "zolty-proch", amount: 2 }],
      },
    ],
  },
  "ability:przetrwanie:pokrojenie": {
    takes: [{ resource: "pokrojenie", amount: 4 }],
  },
  "ability:przetrwanie:zamrazajaca_pulapka": {
    actions: [
      {
        at: "Umieszczasz na polu",
        verb: "Połóż",
        certain: true,
        takes: [{ resource: "zamrazajaca-pulapka", amount: 1 }],
        stays: {},
      },
      {
        at: "Każda pułapka waży",
        verb: "Wytwórz",
        makes: { thing: "zamrazajaca-pulapka" },
        certain: true,
        takes: [{ resource: "zolty-proch", amount: 2 }],
      },
    ],
  },
  "ability:przetrwanie:jadowita_pulapka": {
    actions: [
      {
        at: "Umieszczasz na polu",
        verb: "Połóż",
        certain: true,
        takes: [{ resource: "jadowita-pulapka", amount: 1 }],
        stays: {},
      },
      {
        at: "Każda pułapka waży",
        verb: "Wytwórz",
        makes: { thing: "jadowita-pulapka" },
        certain: true,
        takes: [{ resource: "zolty-proch", amount: 4 }],
      },
    ],
  },
  "ability:przetrwanie:kontratak": {
    cost: [{ resource: "stamina", amount: 1 }],
    certain: false,
  },
  "ability:wladza_nad_zwierzetami:zwierzecy_towarzysz": {
    verb: "Oswój",
    certain: false,
    calls: true,
    per: { label: "Istoty", max: 1 },
  },
  // Books and talents · łotr
  "talent:lotr:15:szybka_trutka": {
    verb: "Zatruj broń",
    certain: true,
    takes: [{ resource: "trucizna", amount: 1 }],
    limits: [{ unit: "minute", times: 3, every: 1 }],
    stays: { minutes: 1, hits: 6, improved: BETTER_POISONS },
  },
  "ability:zabojstwo:trucizny_na_bronie": {
    actions: [
      {
        at: "Wytworzenie Trucizny",
        verb: "Wytwórz",
        makes: { thing: "trucizna" },
        cost: [{ resource: "preparation", amount: 1 }],
        isAlchemy: true,
      },
      {
        at: "Użycie Trucizny",
        verb: "Zatruj broń",
        takes: [{ resource: "trucizna", amount: 1 }],
        stays: {
          single: true,
          minutes: 1,
          hits: 6,
          improved: BETTER_POISONS,
        },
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
  "ability:mistrzostwo_cieni:znak_zniwiarza": { stays: { turns: 3 } },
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
        stays: { turns: 1 },
      },
    ],
  },
  "ability:walka:naplyw_adrenaliny": { stays: { single: true, turns: 3 } },
  "talent:lowca:5:strzal_kobry": {
    stays: null,
    limits: [{ times: 1, every: 3, unit: "turn" }],
  },
  // Books and talents · kapłan
  "ability:swiatlo_kaplana:swietlik": {
    actions: [
      {
        at: "Tworzysz kulę Światła",
        verb: "Utwórz",
        certain: false,
        cost: [{ resource: "energy", amount: 1 }],
        stays: {},
      },
      {
        at: "Świetlik zajmuje",
        verb: "Przesuń",
        certain: true,
        cost: [],
        limits: [{ times: 1, every: 1, unit: "turn" }],
      },
    ],
  },
  "ability:swiatlo_kaplana:oczyszczajaca_swiatlosc": {
    takes: [{ resource: "pyl-magiczny", amount: 2 }],
  },
  "ability:swiatlo_kaplana:swietlista_studnia": {
    per: { label: "Istoty", max: 1 },
    stays: { single: true, turns: "3+1/20 SPT" },
  },
  "ability:swiatlo_kaplana:wskrzeszenie": {
    actions: [
      {
        at: "Przywrócenie",
        verb: "Wskrześ",
        certain: true,
        cost: [{ resource: "energy", amount: 8 }],
        takes: [{ resource: "krysztal-magiczny", amount: 1 }],
      },
      {
        at: "Uświęcenie",
        verb: "Uświęć",
        certain: false,
        cost: [{ resource: "energy", amount: 8 }],
        takes: [{ resource: "pyl-magiczny", amount: 1 }],
        castTurns: 3,
      },
    ],
  },
  "ability:swiatlo_kaplana:prawdziwe_wskrzeszenie": {
    takes: [{ resource: "krysztal-magiczny", amount: 3 }],
    byHand: ["−1/4 maksymalnej Energii na następny dzień"],
  },
  "ability:dyscyplina:slowo_mocy_tarcza": { stays: { turns: 4 } },
  "ability:dyscyplina:slowo_mocy_bariera": { stays: { turns: 4 } },
  "ability:dyscyplina:slowo_mocy_hart": { stays: { minutes: 10 } },
  "ability:dyscyplina:kontrola_nad_soba": {
    takes: [{ resource: "kontrola", amount: 5 }],
  },
  "ability:cien:cisza": { stays: { turns: 11 } },
  "ability:cien:kontrola_cieni": { stays: { single: true } },
  "ability:cien:wejrzenie_w_cienie": { stays: { single: true, minutes: 10 } },
  "ability:cien:zanikanie": { stays: { single: true, turns: 6 } },
  "ability:cien:mroczne_wizje": { stays: {} },
  "ability:cien:siec_mysli": { stays: { single: true, minutes: 10 } },
  "ability:cien:cienisty_stwor": {
    per: { label: "Istoty", max: 1 },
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
  "ability:tkanie_mgiel:mgla_wojny": { stays: { turns: 4 } },
  "ability:tkanie_mgiel:piesn_chi_ji": {
    actions: [
      {
        at: "Przywołujesz świetlistą mgłę",
        certain: false,
        cost: [{ resource: "energy", amount: 5 }],
        stays: { turns: 4 },
      },
      {
        at: "Mnich może przesunąć",
        verb: "Przesuń",
        cost: [{ resource: "energy", amount: 1 }],
        limits: [{ times: 1, every: 1, unit: "turn" }],
      },
    ],
  },
  "ability:tkanie_mgiel:dlon_nieba_stopa_ziemi": { stays: { turns: 2 } },
  "ability:tkanie_mgiel:odpedzenie_szkody": { stays: { turns: 2 } },
  "ability:tkanie_mgiel:odrodzenie_smoka_przyczajone_szczescie": {
    actions: [
      {
        at: "Przywrócenie",
        verb: "Wskrześ",
        certain: true,
        cost: [{ resource: "energy", amount: 8 }],
        takes: [{ resource: "krysztal-magiczny", amount: 1 }],
      },
      {
        at: "Rytuał Większego Oczyszczenia",
        verb: "Oczyść",
        certain: false,
        cost: [{ resource: "energy", amount: 8 }],
        takes: [{ resource: "pyl-magiczny", amount: 1 }],
      },
    ],
  },
  "ability:tkanie_mgiel:zlamanie_limitu_niebianskie_mgly": {
    stays: { single: true, turns: 3 },
  },
  "ability:gorzelnik:antalek": { stays: { turns: 3 } },
  "ability:gorzelnik:oplucie_gorzalka": { stays: { turns: 2 } },
  "ability:gorzelnik:zlamanie_limitu_alkoholizm": {
    stays: { single: true, turns: 3 },
  },
  "ability:gorzelnik:zlamanie_limitu_odleglosc": {
    stays: { single: true, turns: 3 },
  },
  "talent:mnich:25:oddech_niebian": { stays: { turns: 2 } },

  // Books and talents · druid
  "talent:druid:grzybomanta:20:trujacy_jak_muchomor": {
    limits: [{ unit: "minute", times: 1, every: 1 }],
    stays: { single: true, turns: 2 },
  },
  "talent:druid:25:bardzo_gwaltowny_wzrost": {
    cost: [{ amount: 3, resource: "energy" }],
    certain: false,
    limits: [{ unit: "turn", times: 1, every: 3 }],
    verb: "Dopłać",
  },
  "talent:druid:20:zwierzeca_dusza": {
    verb: "Przyspiesz",
    certain: true,
    limits: [{ unit: "turn", times: 1, every: 2 }],
  },
  "ability:rownowaga:astrologia": {
    limits: [{ times: 1, every: 1, unit: "day" }],
    certain: false,
  },
  "ability:rownowaga:gniew": { stays: { turns: 3 } },
  "ability:rownowaga:furia_nocy": { stays: { turns: 5 } },
  "ability:rownowaga:tajemna_szczelina": {
    stays: { single: true, turns: 5 },
    limits: [{ times: 1, every: 5, unit: "turn" }],
  },
  "ability:dzikosc:tarcza_zywej_kory": { stays: { turns: 2 } },
  "ability:dzikosc:dzika_regeneracja": {
    stays: {
      single: true,
      turns: 3,
      improved: [
        {
          by: "talent:druid:25:dzikie_odnowienie",
          stance: true,
          withForm: true,
        },
      ],
    },
  },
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
        takes: [{ resource: "krysztal-magiczny", amount: 1 }],
      },
      {
        at: "Przebudzenie natury",
        verb: "Przebudź",
        certain: false,
        cost: [{ resource: "energy", amount: 8 }],
        takes: [{ resource: "pyl-magiczny", amount: 1 }],
        castTurns: 3,
      },
    ],
  },
  "talent:druid:15:drzewiec": {
    calls: true,
    per: { label: "Drzewa", max: 1 },
    stays: { turns: "4+1/20 SPT" },
    certain: false,
    cost: [{ amount: 4, resource: "energy" }],
  },
  // Books and talents · szaman
  "talent:szaman:20:ochrona_ziemi": {
    stays: { turns: 1 },
    limits: [{ unit: "fight", times: 1, every: 1 }],
  },
  "ability:harmonia_zywiolow:zasoby_rytualne": {
    verb: "Przenieś",
    certain: true,
    cost: [{ resource: "preparation", amount: 1 }],
    limits: [{ unit: "day", times: "1+1/20 poziomu", every: 1 }],
  },
  "ability:harmonia_zywiolow:duch_przodkow": {
    actions: [
      {
        at: "Przywrócenie",
        verb: "Wskrześ",
        certain: true,
        cost: [{ resource: "energy", amount: 8 }],
        takes: [{ resource: "krysztal-magiczny", amount: 1 }],
      },
      {
        at: "Wezwanie Czcigodnego Przodka",
        verb: "Wezwij",
        certain: true,
        cost: [{ resource: "energy", amount: 8 }],
        takes: [{ resource: "pyl-magiczny", amount: 1 }],
      },
    ],
  },
  "ability:powietrze:pomniejszy_duch_powietrza": {
    takes: [{ resource: "pyl-magiczny", amount: 1 }],
  },
  "ability:powietrze:furia_burzy": {
    options: [
      {
        id: "usual",
        label: "Zwykle",
        cost: [{ resource: "energy", amount: 3 }],
        usual: true,
      },
      { id: "storm", label: "W burzy", cost: [] },
    ],
    stays: { single: true, turns: 3 },
  },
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
    per: { label: "Istoty", max: 1 },
    takes: [{ resource: "pyl-magiczny", amount: 1 }],
  },
  "ability:ogien:runa_ognia": { stays: { turns: 11 } },
  "ability:ogien:ogniokol": {
    cost: [{ resource: "energy", amount: 4 }],
    byHand: [],
    stays: {
      turns: 4,
      single: true,
      upkeep: [{ resource: "energy", amount: 4 }],
    },
  },
  // One preparation point for each of the twelve casting hours.
  "ability:ogien:wulkan": {
    actions: [
      {
        at: "Podczas rzucania",
        cost: [{ resource: "preparation", amount: 1 }],
        per: { label: "Godziny", max: 12 },
        byHand: ["ustaw Energię na 0 na czas rzucania"],
      },
      {
        at: "Po zakończeniu rytuału",
        stays: { minutes: 360 },
        verb: "Wypływ",
      },
    ],
  },
  "ability:ziemia:pomniejszy_duch_ziemi": {
    takes: [{ resource: "pyl-magiczny", amount: 1 }],
  },
  "ability:ziemia:tarcza_ziemi": {
    options: [
      {
        id: "usual",
        label: "Zwykle",
        cost: [{ resource: "energy", amount: 2 }],
        usual: true,
      },
      {
        id: "stronger",
        label: "Wzmocnione",
        cost: [{ resource: "energy", amount: 4 }],
      },
    ],
    stays: { turns: 7 },
  },
  "ability:ziemia:fortyfikacja": { stays: { turns: 7 } },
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
  "ability:ziemia:starozytna_sila": {
    takes: [{ resource: "starozytna-sila", amount: 4 }],
  },
  "ability:woda:rytual_stworzenia_wody": {
    cost: [{ resource: "preparation", amount: 1 }],
    verb: "Przyspiesz",
  },
  "ability:woda:pomniejszy_duch_wody": {
    takes: [{ resource: "pyl-magiczny", amount: 1 }],
  },
  "ability:woda:przyplyw": {
    certain: false,
    takes: [{ resource: "przyplyw", amount: 7 }],
  },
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
  "talent:szaman:15:wzmocnienie_totemow": {
    prolongs: {
      turns: 2,
      of: [
        "ability:ogien:totem_ognistego_jezyka",
        "ability:ziemia:totem_ziemiochwytny",
        "ability:woda:totem_zyciodajny",
        "ability:woda:totem_przeplywu_many",
        "ability:woda:totem_uzdrawiajacej_glebi",
        "ability:powietrze:totem_furii_wichru",
      ],
    },
  },
  "talent:szaman:25:totemiczny_golem": {
    calls: true,
    per: { label: "Istoty", max: 1 },
    stays: { minutes: 1 },
    limits: [{ unit: "hour", times: 1, every: 1 }],
    byHand: ["wszystkie aktywne totemy w zasięgu"],
  },
  // Books and talents · czarnoksiężnik
  // Only one random outcome summons imps.
  "ability:zniszczenie:inkantacja_do_chaosu": { calls: null },
  "ability:cierpienie:kamien_zycia": {
    actions: [
      {
        at: "Zamykasz energię życiową",
        verb: "Wytwórz",
        makes: { thing: "kamien-zycia" },
        certain: true,
        byHand: ["życie istoty rozumnej posiadającej duszę"],
      },
      {
        at: "Można go użyć",
        verb: "Uzdrów",
        certain: true,
        takes: [{ resource: "kamien-zycia", amount: 1 }],
      },
    ],
  },
  // One shot per eye.
  "ability:cierpienie:oczy_inkwizytora": {
    actions: [
      {
        at: "przemieszczenie oka",
        verb: "Przemieść",
        certain: true,
        limits: [{ unit: "turn", times: 2, every: 1 }],
      },
      {
        at: "Spojrzenie Inkwizytora",
        verb: "Strzel",
        certain: false,
        cost: [{ resource: "energy", amount: 1 }],
        limits: [{ unit: "turn", times: 1, every: 1 }],
      },
      {
        at: "wystrzelić z drugiego Oka",
        verb: "Strzel",
        certain: false,
        cost: [{ resource: "energy", amount: 1 }],
        limits: [{ unit: "turn", times: 1, every: 1 }],
      },
    ],
  },
  "ability:cierpienie:upiorna_osobliwosc": {
    stays: { single: true, turns: 5 },
  },
  "ability:demonologia:przywolanie_impow": {
    options: [
      {
        id: "usual",
        label: "1d4 Impów",
        cost: [{ resource: "energy", amount: 2 }],
        usual: true,
      },
      {
        id: "extra",
        label: "Z dopłatą",
        cost: [{ resource: "energy", amount: 4 }],
      },
    ],
    stays: { turns: 2 },
  },
  "ability:demonologia:ponury_pakt": {
    stays: { single: true, turns: 6 },
    byHand: ["1 przyjazny Demon po sukcesie"],
  },
  "ability:demonologia:demoniczne_przejscie": { stays: { single: true } },
  "ability:demonologia:imp_lozja": {
    calls: true,
    per: { label: "Istoty", max: 4 },
    cost: [],
    once: [{ resource: "energy", amount: 4 }],
    stays: { turns: 2 },
  },
  "ability:demonologia:przywolanie_pomniejszego_demona": {
    calls: true,
    per: { label: "Istoty", max: 1 },
    stays: { single: true },
  },
  "ability:demonologia:ponury_rumak": { stays: { single: true } },
  "ability:demonologia:przyzwanie_poteznego_infernala": {
    calls: true,
    per: { label: "Istoty", max: 1 },
    stays: { single: true },
  },
  "ability:demonologia:przywolanie_impa_kawalerzysty": {
    calls: true,
    per: { label: "Istoty", max: 1 },
    stays: { turns: 3 },
    limits: [{ unit: "turn", times: 1, every: 3 }],
  },
  "ability:demonologia:powoz_otchlani": {
    stays: { single: true },
  },
  "ability:demonologia:przywolanie_wiekszego_demona": {
    calls: true,
    per: { label: "Istoty", max: 1 },
    stays: { minutes: 10 },
  },
  "ability:demonologia:mistrzostwo_przywolania_pomniejszego_demona": "none",
  "talent:czarnoksieznik:5:imp_onujacy_ochroniarze": "none",
  "talent:czarnoksieznik:15:diabelski_krag": {
    verb: "Przywołaj",
    certain: true,
    limits: [{ unit: "hour", times: 1, every: 1 }],
    calls: true,
    once: [{ amount: 4, resource: "energy" }],
    cost: [],
    per: { label: "Kręgi", max: 1 },
    stays: { single: true, turns: 6 },
  },
  "talent:czarnoksieznik:15:demoniczne_opetanie": {
    byHand: [
      "dusza żywej istoty rozumnej",
      "−2 maksymalnej Energii za istotę lub −4 za Pomniejszego Demona",
    ],
    stays: {},
  },
  "talent:czarnoksieznik:20:impy_to_musza_byc_impy": "none",
  "talent:czarnoksieznik:25:inwazja": { stays: { single: true } },

  // Books and talents · mag
  "talent:mag:15:mobilnosc": {
    verb: "Przyspiesz",
    certain: true,
    limits: [{ times: 1, every: 1, unit: "turn" }],
  },
  "talent:mag:25:trojzaklecie": {
    options: [
      {
        id: "usual",
        label: "Zwykle",
        cost: [{ resource: "energy", amount: 7 }],
        usual: true,
      },
      { id: "one", label: "Wypadło 1", cost: [] },
    ],
    limits: [{ times: 1, every: 1, unit: "hour" }],
  },
  "ability:magia_uniwersalna:lewitacja": { stays: { minutes: 2 } },
  "ability:magia_uniwersalna:iluzja": { stays: {} },
  "ability:magia_uniwersalna:utworzenie_krysztalow_komunikacji": {
    verb: "Wytwórz",
    makes: { thing: "krysztal-komunikacji", amount: 2 },
  },
  "ability:magia_uniwersalna:utworzenie_krysztalu_many": {
    actions: [
      {
        at: "Możesz przemienić Pył Magiczny",
        verb: "Wytwórz",
        makes: { thing: "krysztal-many" },
        certain: true,
        takes: [{ resource: "pyl-magiczny", amount: 1 }],
      },
      {
        at: "Użycie Kryształu",
        verb: "Odnów",
        certain: true,
        takes: [{ resource: "krysztal-many", amount: 1 }],
      },
    ],
  },
  "ability:ksiega_ognia:runa_ognia": { stays: { turns: 11 } },
  "ability:ksiega_ognia:nagrzewanie": {
    takes: [{ resource: "nagrzanie", amount: 3 }],
    stays: { single: true, turns: 3 },
  },
  "ability:ksiega_mrozu:lodowe_sople": {
    takes: [{ resource: "lodowe-sople", amount: 5 }],
  },
  "ability:ksiega_mrozu:lodowy_blok": { stays: { single: true } },
  "ability:ksiega_mocy_tajemnych:ciasteczka_magiczne": {
    actions: [
      {
        at: "Wytwarza magiczne ciastka",
        verb: "Wytwórz",
        makes: { thing: "magiczne-ciastko" },
        certain: false,
        cost: [],
        once: [{ resource: "energy", amount: 3 }],
        per: { label: "Ciastka" },
        stays: { minutes: 60 },
      },
      {
        at: "Przy zjedzeniu",
        verb: "Zjedz",
        certain: true,
        takes: [{ resource: "magiczne-ciastko", amount: 1 }],
        stays: { single: true, minutes: 30 },
      },
    ],
  },
  "ability:ksiega_mocy_tajemnych:ewokacja": {
    limits: [{ times: 1, every: 1, unit: "hour" }],
  },
  "talent:mag:15:niewidzialnosc": { stays: { minutes: 10 } },
  // Books and talents · majster
  "talent:majster:15:eksplozja_ogluszajaca": {
    stays: { turns: 2 },
    limits: [{ times: 1, every: 4, unit: "turn" }],
  },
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
        stays: { minutes: 1440 },
        calls: true,
        per: { label: "Istoty", max: 1 },
      },
      {
        at: "Mecha-zwierzak dezaktywuje się",
        verb: "Zasil",
        cost: [{ resource: "scrap", amount: 1 }],
        stays: { minutes: 1440 },
      },
    ],
  },
  "ability:rozbiorka:specyfikacja_broni_karabin_maszynowy": {
    cost: [{ resource: "energy", amount: 2 }],
    certain: false,
    takes: [{ resource: "salwa-maszynowa", amount: 3 }],
  },
  "ability:wsparcie:bariera_energii": {
    limits: [{ unit: "turn", times: 1, every: 1 }],
    stays: { turns: "1+1/20 INT" },
    certain: false,
    per: { label: "Numer użycia" },
    options: [
      {
        id: "normal",
        label: "Zwykła",
        cost: [{ amount: 1, resource: "energy" }],
      },
      {
        id: "free",
        label: "Darmowa",
        needs: { advances: 4 },
        cost: [{ amount: 1, resource: "energy" }],
        once: [{ amount: 1, resource: "energy" }],
      },
    ],
  },
  "ability:wsparcie:doczepy_rakietowe": {
    options: [
      {
        id: "usual",
        label: "Zwykle",
        cost: [
          { resource: "energy", amount: 2 },
          { resource: "scrap", amount: 1 },
        ],
        usual: true,
      },
      {
        id: "boots",
        label: "Cel ma Rakietowe Buty",
        cost: [{ resource: "energy", amount: 2 }],
      },
    ],
    stays: { turns: 2 },
  },
  "ability:wsparcie:analiza_postepowania_leczniczego": {
    takes: [{ resource: "analiza-leczenia", amount: 3 }],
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
        needs: { advances: 4 },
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
  "ability:grummle:obladowani_handlarze": {
    verb: "Przerzuć",
    certain: true,
    limits: [{ unit: "day", times: 2, every: 1 }],
  },
  "ability:protekcja:ostatni_bastion": { stays: { turns: 2 } },
  "ability:protekcja:nawalnica_grzmotu": {
    verb: "Dopłać",
    certain: true,
    limits: [],
    cost: [
      { amount: 1, resource: "rage" },
      { amount: 1, resource: "stamina" },
    ],
  },
  "ability:protekcja:ignorowanie_bolu": {
    limits: [{ unit: "turn", times: 1, every: 1 }],
    stays: { turns: 1 },
  },
  "ability:protekcja:blok_tarcza": {
    limits: [{ unit: "turn", times: 1, every: 1 }],
    stays: { turns: 1 },
  },
  "ability:orez:zabojczy_cios": {
    options: [
      {
        id: "usual",
        label: "Zwykle",
        cost: [{ resource: "rage", amount: 8 }],
        usual: true,
      },
      {
        id: "heroic",
        label: "Po Heroicznym Ciosie",
        cost: [{ resource: "rage", amount: 7 }],
      },
    ],
  },
  "ability:orez:wir_ostrzy": {
    cost: [{ amount: 4, resource: "rage" }],
    certain: false,
    limits: [{ unit: "turn", times: 1, every: 5 }],
    stays: {
      single: true,
      turns: 3,
      upkeep: [{ amount: 4, resource: "rage" }],
    },
  },
  "ability:orez:nagla_smierc": {
    verb: "Egzekucja",
    certain: false,
    limits: [{ unit: "turn", times: 1, every: 1 }],
  },
  "ability:orez:heroiczny_rzut": {
    limits: [{ unit: "turn", times: 1, every: 1 }],
  },
  "ability:zniszczenie:pocisk_chaosu": { byHand: ["1d4+1 Życia"] },
  "ability:ksiega_magii_chaosu:szarza_nienawisci": {
    verb: "Dopłać",
    cost: [{ amount: 1, resource: "energy" }],
    per: { label: "Bazowy koszt Energii" },
    certain: false,
  },
  "ability:ksiega_magii_chaosu:promien_zaglady": {
    certain: false,
    cost: [{ amount: 4, resource: "energy" }],
    stays: {
      turns: 3,
      single: true,
      upkeep: [{ amount: 3, resource: "energy" }],
    },
  },
  "ability:ksiega_magii_chaosu:ostrzal_spaczonej_magii": {
    once: [{ resource: "energy", amount: 10 }],
    cost: [{ resource: "energy", amount: -1 }],
    per: { label: "Trafienia", min: 0, max: 10 },
  },
  "ability:ksiega_magii_chaosu:nova_spaczenia": { stays: { turns: 1 } },
  "ability:ksiega_magii_chaosu:mrok_z_wnetrza": {
    actions: [
      {
        at: "Mistrzostwo Zniszczenia",
        verb: "Wzmocnij",
        certain: true,
        limits: [],
        cost: [
          { amount: 2, resource: "energy" },
          { amount: 1, resource: "stamina" },
        ],
      },
      {
        at: "Postrach Wirującej Otchłani",
        verb: "Przyspiesz",
        certain: true,
        limits: [{ unit: "fight", times: 1, every: 1 }],
        cost: [{ amount: 3, resource: "energy" }],
        stays: { single: true },
      },
      {
        at: "Mistrz Przetrwania",
        verb: "Dopłać",
        certain: true,
        limits: [],
        cost: [{ amount: 3, resource: "stamina" }],
      },
    ],
  },
  "ability:ksiega_magii_chaosu:aura_plomieni": {
    cost: [{ amount: 2, resource: "energy" }],
    certain: false,
    stays: {
      turns: 6,
      single: true,
      upkeep: [{ amount: 1, resource: "energy" }],
    },
  },
  "ability:ksiega_moczarow:kompost": {
    byHand: ["Żywiołak Moczarów także przy porażce"],
    stays: { turns: 1 },
  },
  "ability:ksiega_moczarow:forma_krokoliszka": {
    actions: [
      {
        at: "Przemienia postać",
        verb: "Aktywuj",
        certain: true,
        limits: [],
        stays: { single: true },
      },
      {
        at: "Wir Śmierci",
        verb: "Obróć się",
        certain: false,
        cost: [{ amount: 3, resource: "stamina" }],
      },
    ],
  },
  "ability:ksiega_moczarow:bloto_ostateczne": { stays: {} },
  "ability:ksiega_moczarow:bagienna_wola_walki": {
    actions: [
      {
        at: "Można użyć raz na godzinę",
        verb: "Użyj",
        certain: true,
        limits: [{ unit: "hour", times: 1, every: 1 }],
      },
      {
        at: "Jeśli posiadasz poziom 10-ty",
        verb: "Ponów",
        certain: true,
        limits: [{ unit: "hour", times: 1, every: 1 }],
      },
      {
        at: "Ale bagienna ta istota!",
        verb: "Użyj bonusu",
        certain: true,
        limits: [{ unit: "hour", times: "1/15 STA", every: 1 }],
      },
    ],
  },
  "ability:wsparcie:wyzsze_napiecia": {
    needs: { advances: 3 },
    verb: "Dopłać",
    certain: true,
    limits: [],
    cost: [{ amount: 1, resource: "energy" }],
  },
  "ability:wsparcie:stacja_mobilnego_leczenia_nie_mozna_wykupic_jesli_wykupiono_stacja_intensywnej_terapi":
    {
      actions: [
        {
          at: "może zwiększyć koszt tej zdolności o +2 Energii",
          verb: "Dopłać",
          certain: false,
          cost: [{ amount: 2, resource: "energy" }],
        },
        {
          at: "Raz w ciągu tury Majster",
          verb: "Przemieść",
          certain: true,
          limits: [{ unit: "turn", times: 1, every: 1 }],
        },
      ],
    },
  "ability:wsparcie:stacja_intensywnej_terapii_nie_mozna_wykupic_jesli_wykupiono_stacja_mobilnego_leczeni":
    {
      cost: [{ amount: 2, resource: "energy" }],
      certain: false,
      verb: "Dopłać",
    },
  "ability:wsparcie:oslona_awaryjna": {
    certain: false,
    limits: [{ unit: "minute", times: 1, every: 10 }],
    stays: { turns: "1+1/20 INT" },
  },
  "ability:wsparcie:oslepiajace_flary": {
    verb: "Rozszerz",
    certain: true,
    limits: [],
    takes: [{ resource: "flary", amount: 1 }],
    per: { label: "Dodatkowe cele", max: 10 },
  },
  "ability:wsparcie:mechanizm_stacja_profilaktyki_obrazen": {
    cost: [{ amount: 2, resource: "energy" }],
    certain: false,
    verb: "Dopłać",
  },
  "ability:wsparcie:mechanizm_stacja_leczenia_obszarowego": {
    cost: [{ amount: 2, resource: "energy" }],
    certain: false,
    verb: "Dopłać",
  },
  "ability:wsparcie:awaryjny_defibrylator": { stays: {}, byHand: [] },
  "ability:czarna_ksiega_smierci:wir_smierci": {
    cost: [{ amount: 2, resource: "energy" }],
    certain: false,
    verb: "Dopłać",
  },
  "ability:czarna_ksiega_smierci:unicestwienie": {
    once: [
      { resource: "energy", amount: 8 },
      { resource: "health", amount: 2 },
      { resource: "runicPower", amount: 1 },
    ],
    cost: [{ resource: "energy", amount: -1 }],
    per: { label: "Trafienia", min: 0, max: 8 },
  },
  "ability:czarna_ksiega_smierci:sciezka_mrozu": { stays: { turns: 10 } },
  "ability:ksiega_mocy_tajemnych:teleportacja": {
    actions: [
      {
        at: "Pozwala Magowi na przeniesienie się",
        verb: "W 2 tury",
        castTurns: 2,
        cost: [{ amount: 3, resource: "energy" }],
        certain: false,
      },
      {
        at: "Czas rzucania można wydłużyć",
        verb: "W 5 tur",
        castTurns: 5,
        cost: [{ amount: 3, resource: "energy" }],
        certain: true,
      },
    ],
  },
  "ability:ksiega_mocy_tajemnych:tajemny_wybuch": {
    options: [
      {
        id: "usual",
        label: "Zwykle",
        cost: [{ resource: "energy", amount: 1 }],
        usual: true,
      },
      {
        id: "charge1",
        label: "Przeładowanie 1",
        cost: [{ resource: "energy", amount: 2 }],
      },
      {
        id: "charge2",
        label: "Przeładowanie 2",
        cost: [{ resource: "energy", amount: 4 }],
      },
      {
        id: "charge3",
        label: "Przeładowanie 3",
        cost: [{ resource: "energy", amount: 8 }],
      },
      {
        id: "charge4",
        label: "Przeładowanie 4",
        cost: [{ resource: "energy", amount: 16 }],
      },
    ],
  },
  "ability:ksiega_mocy_tajemnych:oslona_mocy_tajemnych": {
    cost: [{ amount: 2, resource: "energy" }],
    stays: {
      turns: 1,
      single: true,
      each: "Trójki obrażeń",
      upkeep: [{ amount: 1, resource: "energy" }],
    },
  },
  "ability:gnomy_gnomy_mechagon:analiza_bitewna": {
    verb: "Skanuj",
    certain: true,
    castTurns: 5,
    stays: { minutes: 10 },
  },
  "ability:ksiega_pojedynkow:walka_oburacz": {
    verb: "Atakuj",
    certain: false,
    limits: [{ times: 1, every: 1, unit: "turn" }],
  },
  "ability:ksiega_pojedynkow:ekspercka_walka_oburacz": {
    verb: "Atakuj",
    certain: false,
    cost: [
      { resource: "stamina", amount: 1 },
      { resource: "rage", amount: 1 },
    ],
    limits: [{ times: 1, every: 1, unit: "turn" }],
  },
  "ability:zabojstwo:wypatroszenie": {
    limits: [{ times: 2, every: 1, unit: "turn" }],
  },
  "ability:rownowaga:przejscie_fazowe": { stays: { single: true, turns: 1 } },
  "ability:magia_uniwersalna:kontrola_wody": {
    actions: [
      {
        at: "Możesz sprawić, że woda na polu",
        cost: [{ resource: "energy", amount: 1 }],
        certain: true,
      },
      {
        at: "Możesz sprawić, że woda o objętości",
        cost: [{ resource: "energy", amount: 1 }],
        certain: true,
        stays: { minutes: 1 },
      },
      {
        at: "Możesz sprawić, by woda nad powierzchnią",
        cost: [{ resource: "energy", amount: 1 }],
        certain: true,
      },
    ],
  },
  "ability:magia_uniwersalna:specjalizacja_w_iluzjach": {
    options: [
      {
        id: "usual",
        label: "Zwykła",
        cost: [{ resource: "energy", amount: 2 }],
        usual: true,
      },
      {
        id: "mirrors",
        label: "Lustrzane Odbicia",
        cost: [{ resource: "energy", amount: 4 }],
        stays: { turns: "2+1/20 INT" },
      },
    ],
    stays: {},
    certain: false,
  },
  "ability:magia_uniwersalna:ukazanie_mysli": { stays: { single: true } },
  "ability:magia_uniwersalna:swietlik": {
    actions: [
      {
        at: "Tworzysz kulę Światła",
        verb: "Utwórz",
        certain: false,
        cost: [{ resource: "energy", amount: 1 }],
        stays: {},
      },
      {
        at: "Świetlik zajmuje",
        verb: "Przesuń",
        certain: true,
        cost: [],
        limits: [{ times: 1, every: 1, unit: "turn" }],
      },
    ],
  },
  "ability:swiatlo_kaplana:oczyszczenie": {
    options: [
      {
        id: "usual",
        label: "Pierwszy raz w turze",
        cost: [{ resource: "energy", amount: 1 }],
        usual: true,
      },
      {
        id: "second",
        label: "Drugi raz",
        cost: [{ resource: "energy", amount: 2 }],
      },
      {
        id: "third",
        label: "Trzeci",
        cost: [{ resource: "energy", amount: 4 }],
      },
      {
        id: "fourth",
        label: "Czwarty",
        cost: [{ resource: "energy", amount: 8 }],
      },
    ],
  },
  "ability:istoty_przywolane:zywiolak_pieniadza_deszcz_pieniedzy": "none",
  "talent:rycerz_smierci:5:lodowata_krew": {
    stays: { turns: 1, single: true },
  },
  "talent:rycerz_smierci:20:desakracja": {
    cost: [{ resource: "runicPower", amount: 1 }],
    verb: "Dopłać",
  },
  "ability:hozeni:malpia_ucieczka": {
    verb: "Uciekaj",
    takes: [{ resource: "prowiant", amount: 1 }],
  },
  "ability:jinyu_jinyu_z_pearlfin:magia_zrodel": {
    limits: [{ times: 1, every: 1, unit: "turn" }],
  },
  "ability:ksiega_inskrypcji:zwoj_zapisania_wiekszego_zaklecia": {
    verb: "Rzuć",
    takes: [{ resource: "zwoj-wiekszego-zaklecia", amount: 1 }],
    certain: false,
    byHand: [
      "połowę kosztu Energii zaklęcia, przy porażce połowę tej kwoty w dół",
    ],
  },
  "ability:ksiega_inskrypcji:zwoj_zapisania_pomniejszego_zaklecia": {
    verb: "Rzuć",
    takes: [{ resource: "zwoj-pomniejszego-zaklecia", amount: 1 }],
    certain: false,
    byHand: [
      "połowę kosztu Energii zaklęcia, przy porażce połowę tej kwoty w dół",
    ],
  },
  "ability:ksiega_inskrypcji:zwoj_zapisania_najwyzszego_zaklecia": {
    verb: "Rzuć",
    takes: [{ resource: "zwoj-najwyzszego-zaklecia", amount: 1 }],
    certain: false,
    byHand: [
      "połowę kosztu Energii zaklęcia (minimum 1), przy porażce połowę tej kwoty w dół",
    ],
  },
  "ability:ksiega_inskrypcji:zwoj_teleportacji": {
    verb: "Otwórz",
    takes: [{ resource: "zwoj-teleportacji", amount: 1 }],
    byHand: ["od II stopnia materiały według Portalu"],
  },
  "ability:wladza_nad_zwierzetami:skoordynowany_atak": {
    once: [{ resource: "energy", amount: 4 }],
    cost: [{ resource: "energy", amount: -1 }],
    per: { label: "Trafienia towarzysza", min: 0, max: 4 },
  },
  "ability:inzynieria_ogolna:zaawansowana_robotyka": {
    actions: [
      {
        at: "W czasie tworzenia",
        verb: "Zamontuj",
        cost: [{ resource: "scrap", amount: 1 }],
      },
      {
        at: "Ładunek autodestrukcji",
        verb: "Zamontuj",
        takes: [{ resource: "granat", amount: 1 }],
      },
      {
        at: "Tele-wizjery",
        verb: "Przełącz",
        limits: [{ times: 1, every: 1, unit: "turn" }],
      },
      {
        at: "Obudowa kamuflująca",
        verb: "Ukryj",
        certain: false,
        limits: [{ times: "1/20 INT", every: 1, unit: "day" }],
        stays: { minutes: 10 },
      },
    ],
  },
  "ability:mistrzostwo_cieni:zabojcza_kombinacja": {
    cost: [{ resource: "comboPoints", amount: 2 }],
  },
  "ability:mistrzostwo_cieni:kradziez_cienia": {
    stays: { turns: 1, single: true },
  },
  "ability:mistrzostwo_cieni:cienista_dlon": {
    stays: { minutes: 0.5, single: true },
    limits: [{ times: 1, every: 1, unit: "hour" }],
  },
  "ability:przetrwanie:uderzenie_raptora": {
    options: [
      {
        id: "usual",
        label: "Zwykle",
        cost: [{ resource: "energy", amount: 5 }],
        usual: true,
      },
      {
        id: "mongoose",
        label: "Po Ciosie Mangusty",
        cost: [{ resource: "energy", amount: 4 }],
      },
    ],
  },
  "ability:przetrwanie:pulapki_miotane": {
    takes: [{ resource: "pulapka", amount: 1 }],
    certain: false,
    verb: "Rzuć",
  },
  "ability:przetrwanie:pulapki_bezpieczenstwa": {
    takes: [{ resource: "pulapka", amount: 1 }],
    stays: {},
    per: { label: "Pułapki", min: 6 },
    verb: "Rozstaw",
  },
  "ability:ksiega_ognia:przyzwanie_feniksa": {
    per: { label: "Istoty", max: 1 },
  },
  "ability:ksiega_ognia:podpalenie": { stays: { turns: 2 } },
  "ability:ksiega_ognia:plomien_feniksa": {
    actions: [
      {
        at: "Mag otacza się",
        cost: [{ resource: "energy", amount: 5 }],
        limits: [{ times: 1, every: 3, unit: "turn" }],
        stays: { turns: 2 },
      },
      {
        at: "Na początku dwóch kolejnych tur",
        verb: "Strzel",
        certain: false,
        limits: [{ times: 1, every: 1, unit: "turn" }],
      },
    ],
  },
  "ability:rozbiorka:zmysl_dewastacji": { stays: { turns: 1 } },
  "ability:rozbiorka:taktyka_ostrzalu": {
    cost: [],
    options: [
      {
        id: "variant0",
        label: "1d8 / 1d10",
        cost: [{ resource: "energy", amount: 1 }],
      },
      {
        id: "variant1",
        label: "1d10 / 1d12",
        cost: [{ resource: "energy", amount: 2 }],
      },
    ],
    verb: "Dopłać",
    certain: false,
  },
  "ability:rozbiorka:specyfikacja_broni_karabin_snajperski": {
    cost: [{ resource: "energy", amount: 2 }],
    verb: "Dopłać",
  },
  "ability:rozbiorka:plan_wyburzenia": { stays: {} },
  "ability:rozbiorka:obszarowa_rozbiorka": { stays: { turns: 2 } },
  "ability:rozbiorka:ladunek_improwizowany": {
    cost: [],
    options: [
      {
        label: "Granat",
        id: "variant0",
        cost: [
          { resource: "scrap", amount: 1 },
          { resource: "energy", amount: 1 },
        ],
      },
      {
        label: "Boom-bot",
        id: "variant1",
        cost: [
          { resource: "scrap", amount: 1 },
          { resource: "energy", amount: 2 },
        ],
      },
    ],
    byHand: ["1 Punkt Przygotowania tylko po sukcesie"],
  },
  "ability:rozbiorka:energia_naboju": {
    once: [{ resource: "energy", amount: 5 }],
    cost: [{ resource: "energy", amount: -1 }],
    per: { label: "Obniżki", min: 0, max: 5 },
  },
  "ability:rozbiorka:ekspert_od_materialow_wybuchowych": {
    stays: { turns: 2 },
    limits: [{ times: 1, every: 3, unit: "turn" }],
  },
  "ability:ogien:totem_ognistego_jezyka": { stays: { turns: 3, single: true } },
  "ability:ogien:rozerwanie_magmy": {
    options: [
      {
        id: "usual",
        label: "Zwykle",
        cost: [{ resource: "energy", amount: 5 }],
        usual: true,
      },
      {
        id: "air",
        label: "Bez stałego gruntu",
        cost: [{ resource: "energy", amount: 7 }],
      },
    ],
  },
  "ability:ogien:uderzenie_dzikich_plomieni": {
    options: [
      {
        id: "usual",
        label: "Zwykle",
        cost: [{ resource: "energy", amount: 10 }],
        usual: true,
      },
      {
        id: "fire",
        label: "W ogniu",
        cost: [{ resource: "energy", amount: 8 }],
      },
    ],
  },
  "ability:ogien:spopielenie": {
    options: [
      {
        id: "usual",
        label: "Zwykle",
        cost: [{ resource: "energy", amount: 6 }],
        usual: true,
      },
      {
        id: "fire",
        label: "W ogniu",
        cost: [{ resource: "energy", amount: 4 }],
      },
    ],
  },
  "ability:ogien:pocisk_ognia": {
    options: [
      {
        id: "usual",
        label: "Zwykle",
        cost: [{ resource: "energy", amount: 3 }],
        usual: true,
      },
      {
        id: "fire",
        label: "W ogniu",
        cost: [{ resource: "energy", amount: 1 }],
      },
    ],
  },
  "ability:zakazana_ksiega_nekromancji:wiezienie_ciala": {
    cost: [{ resource: "energy", amount: 1 }],
    stays: {
      single: true,
      rolled: true,
      upkeep: [{ resource: "energy", amount: 1 }],
    },
  },
  "ability:zakazana_ksiega_nekromancji:mroczne_wskrzeszenie": {
    takes: [{ resource: "krysztal-magiczny", amount: 1 }],
    byHand: ["1 j. Pyłu Magicznego tylko przy zmianie ciała"],
  },
  "ability:orkowie_orkowie_maghar:ochrona_przodkow": { stays: { turns: 1 } },
  "ability:orkowie_orkowie_hordy:lok_tar_ogar": {
    stays: { turns: 2 },
    limits: [{ unit: "hour", times: 1, every: 1 }],
  },
  "ability:mogu:potega_krola_grzmotu": {
    certain: true,
    takes: [{ resource: "grzmot", amount: 5 }],
  },
  "ability:ksiega_kosmosu:wywyzszenie_konstelara": {
    verb: "Przemień",
    certain: true,
    stays: { single: true },
  },
  "ability:ksiega_kosmosu:supernowa": {
    actions: [
      {
        at: "Zbierasz energię kosmosu",
        verb: "Użyj",
        certain: false,
        cost: [
          { resource: "cosmicPower", amount: 1 },
          { resource: "energy", amount: 4 },
        ],
        stays: { turns: 1 },
      },
      {
        at: "możesz wykonać darmowy test",
        verb: "Ukryj się",
        certain: false,
        stays: { turns: 5, single: true },
      },
    ],
  },
  "ability:ksiega_dominacji:umysl_szalenca": {
    byHand: ["1d4+1 własnego Szaleństwa po sukcesie"],
    limits: null,
  },
  "ability:ksiega_mrozu:zywiolak_mrozu": {
    calls: true,
    per: { label: "Istoty", max: 1 },
    stays: { single: true, minutes: 10 },
  },
  "ability:ksiega_mrozu:zamiec": { stays: { turns: 2 } },
  "ability:cierpienie:ziarno_zepsucia": {
    verb: "Przeklnij",
    certain: true,
    limits: [{ unit: "turn", times: 1, every: 1 }],
  },
  "ability:cierpienie:zepsuta_sciezka": { stays: {} },
  "ability:ksiega_paktow:umowa_obietnica_ochrony_2": { stays: null },
  "ability:harmonia_zywiolow:przywolanie_zywiolaka": {
    calls: true,
    per: { label: "Istoty", max: 1 },
    stays: { turns: 11, single: true },
  },
  "ability:harmonia_zywiolow:duch_wilka": { stays: { minutes: 10 } },
  "ability:harmonia_zywiolow:blaganie_do_zywiolow": {
    limits: [{ unit: "day", times: 1, every: 1 }],
  },
  "ability:demonologia:wybuchowa_imp_reza": {
    byHand: ["1 Imp tylko po sukcesie"],
    limits: [{ unit: "turn", times: 1, every: 1 }],
  },
  "ability:demonologia:oko_kilrogga": {
    calls: true,
    per: { label: "Istoty", max: 1 },
  },
  "ability:ksiega_krwi:slowo_krwi_rowna_wymiana": {
    actions: [
      {
        at: "Możesz przelać celowi",
        verb: "Przelej",
        certain: false,
        cost: [{ resource: "energy", amount: 1 }],
        byHand: ["po sukcesie wybrane 1 do 8+1/20 SPT Życia"],
      },
      {
        at: "Możesz również pobrać",
        verb: "Pobierz",
        certain: false,
        cost: [{ resource: "energy", amount: 1 }],
      },
    ],
  },
  "ability:krolestwo_gilneas_worgeni:forma_wilka": {
    verb: "Przemień się",
    stays: { single: true },
  },
  "ability:krasnoludy_klan_miedziobrodych:forma_z_kamienia": {
    stays: { turns: 1 },
  },
  "ability:taureni_taureni_wysokogorscy:duch_eche_ro": {
    stays: { turns: 2 },
    limits: [{ times: 1, every: 4, unit: "turn" }],
  },
  "ability:ksiega_harpunnika:mistrzowski_rzut": { stays: { turns: 2 } },
  "ability:swiatlo:swiety_wstrzas": {
    options: [
      {
        id: "usual",
        label: "Zwykle",
        cost: [{ resource: "energy", amount: 3 }],
        usual: true,
      },
      { id: "crit", label: "Po krytycznym leczeniu", cost: [] },
    ],
    limits: [{ times: 1, every: 1, unit: "turn" }],
  },
  "ability:swiatlo:swieta_ochrona": {
    limits: [{ times: 1, every: 1, unit: "hour" }],
    stays: { turns: 1 },
  },
  "ability:swiatlo:swiatlosc_mym_obronca": {
    verb: "Przerzuć",
    limits: [{ times: 1, every: 1, unit: "hour" }],
  },
  "ability:ksiega_tarczownika:powidok_potegi": { stays: {} },
  "ability:ksiega_zmierzchu:wypietrzenie": { stays: { turns: 1 } },
  "ability:ksiega_zmierzchu:nagiecie_woli_zywiolow": {
    stays: { turns: 1 },
    limits: [{ times: 1, every: 4, unit: "turn" }],
  },
  "ability:ksiega_zmierzchu:krzyki_zywiolow": { stays: { turns: 1 } },
  "ability:ksiega_tarczownika:zakonczenie_konfliktu": {
    stays: { turns: 2 },
    limits: [{ times: 1, every: 1, unit: "turn" }],
  },
  "ability:ksiega_tarczownika:w_miejscu_ucisnionych": {
    stays: { turns: 1 },
    limits: [{ times: 1, every: 4, unit: "turn" }],
  },
  "ability:ziemia:trzesienie_ziemi": { stays: { turns: 2 } },
  "ability:dzikosc:jednosc_z_natura": {
    actions: [
      {
        at: "postać może użyć zdolności",
        verb: "Zadaj cios",
        needs: { advances: 3 },
        cost: [
          { resource: "energy", amount: 2 },
          { resource: "stamina", amount: 1 },
        ],
      },
    ],
  },
  "ability:dzikosc:forma_wrony": {
    actions: [
      { at: "Przemienia Druida", verb: "Aktywuj", stays: { single: true } },
      {
        at: "Za każdą turę zakończoną w locie",
        needs: { on: "ability:dzikosc:forma_wrony" },
        verb: "Rozlicz lot",
        cost: [{ resource: "stamina", amount: 1 }],
        limits: [{ times: 1, every: 1, unit: "turn" }],
      },
    ],
  },
  "ability:tkanie_mgiel:medytacja": {
    actions: [
      {
        at: "W zamian za godzinę",
        verb: "Godzina",
        certain: true,
        cost: [{ resource: "preparation", amount: 2 }],
      },
      {
        at: "Można użyć alternatywnie",
        verb: "15 minut",
        certain: false,
        cost: [{ resource: "preparation", amount: 2 }],
      },
    ],
  },
  "ability:dzikosc:pazur": { stays: { turns: 2 } },
  "ability:tkanie_mgiel:odnawiajaca_mgla": { stays: { turns: 1 } },
  "ability:tkanie_mgiel:kokon_zycia": {
    stays: { turns: 1 },
    limits: [{ times: 1, every: 4, unit: "turn" }],
  },
  "ability:tkanie_mgiel:ki_otoczenia": { stays: { turns: 2 } },
  "ability:ksiega_krwi:slowo_krwi_karmazynowa_zaraza": { stays: { turns: 3 } },
  "ability:ksiega_krwi:krwawe_ozywienie": { byHand: ["pozostałości ciała"] },
  "ability:ksiega_krwi:choroba_hemolityczna": { castTurns: 10 },
  "ability:ziemia:totem_ziemiochwytny": {
    options: [
      {
        id: "usual",
        label: "Zwykle",
        cost: [{ resource: "energy", amount: 3 }],
        usual: true,
      },
      {
        id: "stronger",
        label: "Wzmocniony",
        cost: [{ resource: "energy", amount: 5 }],
        stays: { turns: 5 },
      },
    ],
    stays: { single: true, turns: 4 },
  },
  "ability:ziemia:zgruchotanie_terenu": {
    options: [
      {
        id: "usual",
        label: "Zwykle",
        cost: [{ resource: "energy", amount: 2 }],
        usual: true,
      },
      {
        id: "stronger",
        label: "Wzmocnione",
        cost: [{ resource: "energy", amount: 3 }],
      },
    ],
  },
  "ability:ziemia:szarza_duchow_ziemi": {
    options: [
      {
        id: "usual",
        label: "Zwykle",
        cost: [{ resource: "energy", amount: 3 }],
        usual: true,
      },
      {
        id: "stronger",
        label: "Wzmocnione",
        cost: [{ resource: "energy", amount: 4 }],
      },
    ],
  },
  "ability:ziemia:gniew_skal": {
    options: [
      {
        id: "usual",
        label: "Zwykle",
        cost: [{ resource: "energy", amount: 8 }],
        usual: true,
      },
      {
        id: "stronger",
        label: "Wzmocnione",
        cost: [{ resource: "energy", amount: 10 }],
      },
    ],
    stays: {},
  },
  "ability:ziemia:cisniecie_glazem": {
    options: [
      {
        id: "usual",
        label: "Zwykle",
        cost: [{ resource: "energy", amount: 3 }],
        usual: true,
      },
      {
        id: "stronger",
        label: "Wzmocnione",
        cost: [{ resource: "energy", amount: 4 }],
      },
    ],
  },
  "ability:vrykule_nadmorskie_klany:atak_lupiezcy": {
    verb: "Wzmocnij",
    takes: [{ resource: "lupienie", amount: 5 }],
  },
  "ability:forma_drzewca:drewniany_mot": { byHand: ["1 obudzona Sadzonka"] },
  "ability:furia:wielocios": {
    options: [
      {
        id: "oneHanded",
        label: "Jednoręczna",
        cost: [{ resource: "rage", amount: 3 }],
        usual: true,
      },
      {
        id: "twoHanded",
        label: "Dwuręczna",
        cost: [{ resource: "rage", amount: 5 }],
        usual: true,
      },
      {
        id: "oneHandedBoth",
        label: "Obie jednoręczne",
        cost: [{ resource: "rage", amount: 6 }],
      },
      {
        id: "twoHandedBoth",
        label: "Obie dwuręczne",
        cost: [{ resource: "rage", amount: 10 }],
      },
    ],
  },
  "ability:furia:szal_zemsty": {
    verb: "Atakuj",
    certain: false,
    limits: [{ times: 1, every: 1, unit: "turn" }],
  },
  "ability:furia:krwawy_szal": {
    fullOnFail: true,
    limits: [{ times: 1, every: 1, unit: "turn" }],
  },
  "ability:strzelectwo:zabojczy_strzal": {
    options: [
      {
        id: "usual",
        label: "Zwykle",
        cost: [{ resource: "energy", amount: 10 }],
        usual: true,
      },
      {
        id: "spirit",
        label: "Po Duchowym Strzale",
        cost: [{ resource: "energy", amount: 9 }],
      },
    ],
  },
  "ability:strzelectwo:wielostrzal": {
    takes: [{ resource: "amunicja", amount: 2 }],
  },
  "ability:strzelectwo:szybki_ostrzal": {
    takes: [{ resource: "amunicja", amount: 4 }],
  },
  "ability:strzelectwo:potrojny_wielostrzal": {
    verb: "Dopłać",
    certain: false,
    cost: [{ resource: "energy", amount: 1 }],
  },
  "ability:walka:postawa_defensywna": {
    stays: { turns: 1 },
    limits: [{ times: 1, every: 1, unit: "turn" }],
  },
  "ability:chodzacy_po_wietrze:polaczenie_duszy": {
    verb: "Przemień",
    limits: [{ times: 1, every: 1, unit: "turn" }],
  },
  "ability:chodzacy_po_wietrze:ognista_piesc": { againOnFail: true },
  "ability:chodzacy_po_wietrze:chodzenie_po_powietrzu": {
    verb: "Dopłać",
    cost: [{ resource: "stamina", amount: 1 }],
  },
  "ability:gorzelnik:szybki_lyk": { stays: { turns: 1 } },
  "ability:gorzelnik:nie_odplywamy": {
    verb: "Przerzuć",
    cost: [{ resource: "preparation", amount: 1 }],
  },
  "ability:gorzelnik:dar_byka": {
    verb: "Atakuj",
    certain: false,
    limits: [{ times: 1, every: 1, unit: "turn" }],
  },
  "ability:powietrze:tarcza_blyskawic": { stays: { turns: 1 } },
  "ability:woda:tarcza_orzezwiajacych_wod": {
    stays: { turns: 1 },
    limits: [{ times: 1, every: 1, unit: "turn" }],
  },
  "ability:ochrona:konsekracja": { stays: { turns: 2 } },
  "ability:ochrona:ochrona_przed_falszywymi_bogami": {
    stays: { turns: 2 },
    limits: [{ times: 1, every: 1, unit: "hour" }],
  },
  "ability:ochrona:modlitwa_obroncy": {
    stays: { single: true },
    limits: [{ times: 1, every: 1, unit: "turn" }],
  },
  "ability:ochrona:charyzmatyczna_osobowosc": {
    verb: "Przerzuć",
    certain: true,
    limits: [{ times: 1, every: 1, unit: "hour" }],
  },
  "ability:odnowienie:rytual_przejrzystosci": {
    certain: false,
    cost: [
      { resource: "energy", amount: 2 },
      { resource: "preparation", amount: 1 },
    ],
    takes: [{ resource: "pyl-magiczny", amount: 1 }],
  },
  "ability:wielka_ksiega_grzybow:legendarna_grzybica_stop": {
    verb: "Dopłać",
    cost: [{ resource: "preparation", amount: 1 }],
  },
  "ability:wielka_ksiega_grzybow:grzybiczy_promien": {
    options: [
      {
        id: "usual",
        label: "Zwykle",
        cost: [{ resource: "energy", amount: 3 }],
        usual: true,
      },
      { id: "spent", label: "Po wydaniu 7 Energii", cost: [] },
    ],
  },
  "ability:powietrze:totem_furii_wichru": { stays: { single: true, turns: 2 } },
  "ability:powietrze:ped_wiatru": { stays: { turns: 3 } },
  "ability:powietrze:tarcza_wichrow": {
    options: [
      {
        id: "usual",
        label: "Zwykle",
        cost: [{ resource: "energy", amount: 1 }],
        usual: true,
      },
      {
        id: "roof",
        label: "Pod dachem",
        cost: [{ resource: "energy", amount: 2 }],
      },
    ],
  },
  "ability:powietrze:rozwidlona_blyskawica": {
    options: [
      {
        id: "usual",
        label: "Zwykle",
        cost: [{ resource: "energy", amount: 2 }],
        usual: true,
      },
      {
        id: "roof",
        label: "Pod dachem",
        cost: [{ resource: "energy", amount: 3 }],
      },
    ],
  },
  "ability:powietrze:pocisk_blyskawic": {
    options: [
      {
        id: "usual",
        label: "Zwykle",
        cost: [{ resource: "energy", amount: 1 }],
        usual: true,
      },
      {
        id: "roof",
        label: "Pod dachem",
        cost: [{ resource: "energy", amount: 2 }],
      },
    ],
  },
  "ability:powietrze:lancuch_blyskawic": {
    options: [
      {
        id: "usual",
        label: "Zwykle",
        cost: [{ resource: "energy", amount: 4 }],
        usual: true,
      },
      {
        id: "roof",
        label: "Pod dachem",
        cost: [{ resource: "energy", amount: 5 }],
      },
    ],
  },
  "ability:powietrze:burza_z_piorunami": {
    options: [
      {
        id: "usual",
        label: "Zwykle",
        cost: [{ resource: "energy", amount: 6 }],
        usual: true,
      },
      {
        id: "storm",
        label: "W burzy",
        cost: [{ resource: "energy", amount: 3 }],
        stays: { turns: 5, upkeep: [{ resource: "energy", amount: 1 }] },
      },
    ],
  },
  "ability:woda:kontrola_wody": {
    actions: [
      {
        at: "Możesz sprawić, że woda na polu",
        verb: "Zmień",
        cost: [{ resource: "energy", amount: 1 }],
      },
      {
        at: "Możesz sprawić, że woda o objętości",
        verb: "Rozstąp",
        stays: { minutes: 1 },
        cost: [{ resource: "energy", amount: 1 }],
      },
      {
        at: "Możesz sprawić, by woda",
        verb: "Skropl",
        cost: [{ resource: "energy", amount: 1 }],
      },
    ],
  },
  "ability:woda:totem_zyciodajny": { stays: { single: true, turns: 3 } },
  "ability:woda:totem_uzdrawiajacej_glebi": {
    stays: { single: true, turns: 4 },
  },
  "ability:powietrze:blyskawica": {
    options: [
      {
        id: "usual",
        label: "Zwykle",
        cost: [{ resource: "energy", amount: 4 }],
        usual: true,
      },
      {
        id: "storm",
        label: "W burzy",
        cost: [{ resource: "energy", amount: 2 }],
      },
    ],
  },
  "ability:woda:pocisk_wody": {
    options: [
      {
        id: "usual",
        label: "Zwykle",
        cost: [{ resource: "energy", amount: 1 }],
        usual: true,
      },
      {
        id: "dry",
        label: "Na pustyni",
        cost: [{ resource: "energy", amount: 2 }],
      },
    ],
  },
  "ability:woda:leczacy_deszcz": {
    options: [
      {
        id: "usual",
        label: "Zwykle",
        cost: [{ resource: "energy", amount: 8 }],
        usual: true,
      },
      {
        id: "rain",
        label: "W deszczu",
        cost: [{ resource: "energy", amount: 6 }],
      },
    ],
    stays: { turns: 3 },
  },
  "ability:czarna_ksiega_smierci:glod_ostrza": {
    cost: [{ resource: "runicPower", amount: 2 }],
  },
  "ability:czarna_ksiega_smierci:oczy_ciemnosci": {
    stays: { single: true, minutes: 10 },
  },
  "ability:czarna_ksiega_smierci:ozywienie_zwlok": {
    per: { label: "Zwłoki", max: "2+1/20 SPT" },
  },
  // Own interpretation: it says only what else each body costs, so it is paid and tested as „Ożywienie Zwłok”.
  "ability:czarna_ksiega_smierci:mroczna_sztuka_kontroli_zmarlych": {
    calls: true,
    certain: false,
    cost: [
      { resource: "energy", amount: 2 },
      { resource: "runicPower", amount: 2 },
    ],
    per: { label: "Zwłoki", max: "1+1/5 poziomu" },
    byHand: ["−2 maksymalnej Energii za każde zwłoki"],
    stays: {},
  },
  "ability:czarna_ksiega_smierci:walka_oburacz": {
    certain: false,
    limits: [{ times: 1, every: 1, unit: "turn" }],
    verb: "Atakuj",
  },
  "ability:czarna_ksiega_smierci:zamarzniete_pustkowia": {
    stays: {
      turns: 4,
      single: true,
      upkeep: [{ amount: 1, resource: "runicPower" }],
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
  // Own interpretation: it says only what else each body costs, so it is paid and tested as „Ożywienie Zwłok”.
  "ability:zakazana_ksiega_nekromancji:mroczna_sztuka_kontroli_zmarlych": {
    calls: true,
    certain: false,
    cost: [{ resource: "energy", amount: 4 }],
    per: { label: "Zwłoki", max: "1+1/5 poziomu" },
    byHand: ["−2 maksymalnej Energii za każde zwłoki"],
    stays: {},
  },
  "ability:zakazana_ksiega_nekromancji:kamien_duszy": {
    actions: [
      {
        at: "Zamykasz energię życiową",
        verb: "Wytwórz",
        makes: { thing: "kamien-duszy" },
        certain: true,
        byHand: ["istota rozumna posiadająca duszę"],
      },
      {
        at: "Można go użyć",
        verb: "Odnów",
        certain: true,
        takes: [{ resource: "kamien-duszy", amount: 1 }],
      },
    ],
  },
  "ability:zakazana_ksiega_nekromancji:filakterium": {
    actions: [
      {
        at: "Wykonanie Filakterium",
        verb: "Wytwórz",
        certain: true,
        options: [
          {
            id: "hearts",
            label: "Serca Magii",
            cost: [{ resource: "serce-magii", amount: 2 }],
          },
          {
            id: "crystals",
            label: "Kryształy Magiczne",
            cost: [{ resource: "krysztal-magiczny", amount: 6 }],
          },
        ],
        byHand: ["czyste złoto warte 25 złotych monet"],
      },
      {
        at: "Filakterium rozładowuje się",
        verb: "Doładuj",
        certain: true,
        options: [
          {
            id: "hearts",
            label: "Serce Magii",
            cost: [{ resource: "serce-magii", amount: 1 }],
          },
          {
            id: "crystals",
            label: "Kryształy Magiczne",
            cost: [{ resource: "krysztal-magiczny", amount: 2 }],
          },
        ],
      },
    ],
  },
  "ability:zakazana_ksiega_nekromancji:straz_przyboczna": "none",
  "ability:zakazana_ksiega_nekromancji:ozywiona_reka": {
    per: { label: "Istoty", max: 1 },
    cost: [{ resource: "energy", amount: 1 }],
    stays: { single: true },
  },
  "ability:zakazana_ksiega_nekromancji:kosciany_wierzchowiec": {
    per: { label: "Istoty", max: 1 },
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
        makes: { thing: "krwawy-fetysz" },
        certain: true,
        byHand: ["materiały warte 5 srebra", "kropla krwi istoty"],
      },
      {
        at: "Kiedy istota, której krew",
        verb: "Zamień",
        certain: true,
        takes: [{ resource: "krwawy-fetysz", amount: 1 }],
      },
    ],
  },
  "talent:lowca_demonow:25:absorbcja_mocy": {
    cost: [{ resource: "preparation", amount: 1 }],
  },
  "talent:krwowego_kultysty:5:pole_krwi": { stays: { turns: 3 } },
  "ability:ksiega_tajemnic_alchemicznych:herbalizm": {
    cost: [{ resource: "preparation", amount: 1 }],
    isAlchemy: true,
    certain: false,
    verb: "Szukaj",
  },
  "ability:ksiega_inskrypcji:zwoj_zakletej_energii_magicznej": {
    takes: [{ resource: "zwoj-energii", amount: 1 }],
    stays: { turns: 3 },
    limits: [{ times: 1, every: 1, unit: "hour" }],
  },
  "ability:ksiega_inskrypcji:zwoj_magicznego_swiatla": {
    byHand: ["1 z 4 użyć arkusza"],
    stays: { minutes: 120 },
  },
  "ability:ksiega_inskrypcji:zwoj_oslony_magicznej": {
    takes: [{ resource: "zwoj-oslony", amount: 1 }],
    stays: { single: true, turns: 10 },
  },
  "ability:ksiega_inskrypcji:zwoj_ochrony_lokacji": {
    per: { label: "Istoty", max: 1 },
    verb: "Aktywuj",
    calls: true,
    castTurns: 2,
    takes: [{ resource: "zwoj-ochrony", amount: 1 }],
  },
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
    verb: "Przenieś",
    cost: [{ resource: "preparation", amount: 1 }],
    limits: [{ times: "1+1/20 poziomu", every: 1, unit: "day" }],
  },
  "ability:ksiega_zmierzchu:przywolanie_zywiolaka": { stays: { turns: 11 } },
  "ability:ksiega_zmierzchu:przywolanie_furiata": {
    options: [
      {
        id: "usual",
        label: "Zwykle",
        cost: [{ resource: "preparation", amount: 2 }],
        usual: true,
      },
      {
        id: "area",
        label: "Na obszarze żywiołu",
        cost: [{ resource: "preparation", amount: 1 }],
      },
    ],
    stays: {},
    byHand: [
      "ustawia Energię na 50% wartości maksymalnej na cały czas rzucania",
    ],
  },
  "ability:ksiega_moczarow:witalnosc_moczarow": { stays: { turns: 4 } },
  "ability:ksiega_technologii:znawca_metali": {
    cost: [{ resource: "preparation", amount: 1 }],
    certain: false,
    per: { label: "Okresy po 3 godziny" },
  },
  "ability:ksiega_tarczownika:fala_pokoju": { stays: { turns: 2 } },
  // Kept up without a price: the turn of the use and 3 next ones.
  "ability:ksiega_tarczownika:sciana_mocy": {
    stays: { single: true, turns: 4 },
    limits: [{ times: 1, every: 10, unit: "minute" }],
  },
  "talent:paladyn:20:grzmotniecie": { stays: null },
  "talent:paladyn:25:ladunek_antymagiczny": {
    takes: [{ resource: "tarcza-antymagiczna", amount: "all", least: 4 }],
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
        cost: [{ resource: "energy", amount: 1 }],
        stays: { turns: 2 },
      },
      {
        at: "Pasywna",
        verb: "Ogranicz",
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
    takes: [{ resource: "gold", amount: 1 }],
  },
  "ability:suplement_przedsiebiorcy_akcje:nielegalne_pieniadze": {
    verb: "Rozpocznij",
    certain: true,
    stays: { minutes: 480 },
    takes: [{ resource: "silver", amount: 50 }],
  },
  "ability:suplement_magicznych_wynalazkow_super_chodziwo_fr33z:tryb_subzero": {
    takes: [{ resource: "lodowe-sople", amount: 1 }],
    per: { label: "Pola", max: 6 },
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
        once: [
          { resource: "energy", amount: 7 },
          { resource: "pyl-magiczny", amount: 1 },
        ],
      },
      {
        id: "3",
        label: "Stopień 3",
        cost: [{ resource: "energy", amount: 3 }],
        once: [
          { resource: "energy", amount: 10 },
          { resource: "krysztal-magiczny", amount: 1 },
        ],
      },
    ],
    per: { label: "Istoty" },

    stays: { minutes: 1, single: true },
  },
  "pathOption:szaman:goblinska_szkola_szamanizmu:16:uklad_scalonych_zywiolow": {
    cost: [{ resource: "scrap", amount: 1 }],
    per: { label: "Pozostałe tury" },
    once: [{ resource: "preparation", amount: 1 }],
  },
};
