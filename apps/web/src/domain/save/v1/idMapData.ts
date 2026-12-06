/**
 * Frozen v1 data for the save migrator only. Never regenerate; never import
 * from sheet code.
 * Frozen v1 to handbook ID map. No longer regenerated.
 */

export type V1IdMapCategory =
  | "races"
  | "origins"
  | "classes"
  | "classPaths"
  | "schools"
  | "abilities"
  | "skills"
  | "pathLevels"
  | "talentTiers"
  | "talents"
  | "recipes"
  | "ingredients";

export type V1IdMap = Readonly<
  Record<V1IdMapCategory, Readonly<Record<string, string>>>
> & {
  readonly pathOptions: Readonly<Record<string, readonly string[]>>;
  readonly unmatched: readonly string[];
};

export const V1_ID_MAP: V1IdMap = {
  races: {
    aqir: "race:aqir",
    arakkoa: "race:arakkoa",
    centaury: "race:centaury",
    draenei: "race:draenei",
    eteryczni: "race:eteryczni",
    furbolgi: "race:furbolgi",
    gnolle: "race:gnolle",
    gnomy: "race:gnomy",
    gobliny: "race:gobliny",
    grummle: "race:grummle",
    hozeni: "race:hozeni",
    jinyu: "race:jinyu",
    koboldy: "race:koboldy",
    kolcobestie: "race:kolcobestie",
    krasnoludy: "race:krasnoludy",
    krolestwo_gilneas: "race:krolestwo_gilneas",
    ludzie: "race:ludzie",
    mogu: "race:mogu",
    murloki: "race:murloki",
    nagi: "race:nagi",
    nieumarli: "race:nieumarli",
    niffeni: "race:niffeni",
    nocne_elfy: "race:nocne_elfy",
    ogry: "race:ogry",
    orkowie: "race:orkowie",
    pandareni: "race:pandareni",
    plemie_mrocznej_wloczni: "race:trolle_mrocznej_wloczni",
    plemiona_trolli: "race:plemiona_trolli",
    saurokowie: "race:saurokowie",
    sethrakowie: "race:sethrakowie",
    smoczy_sluzebnicy: "race:smoczy_sluzebnicy",
    taureni: "race:taureni",
    tol_vir: "race:tolvir",
    tortollanie: "race:tortollanie",
    trolle_zandalari: "race:trolle_zandalari",
    tuskarrowie: "race:tuskarrowie",
    vrykule: "race:vrykule",
    vulpera: "race:vulpera",
    wysokie_elfy: "race:wysokie_elfy",
    zarodnikowce: "race:zarodnikowce",
  },
  origins: {
    aqir__mantydzi: "origin:aqir:mantydzi",
    aqir__nerubianie: "origin:aqir:nerubianie",
    arakkoa__przeklety_arakkoa: "origin:arakkoa:przeklety_arakkoa",
    arakkoa__wysocy_arakkoa: "origin:arakkoa:wysocy_arakkoa",
    draenei__armia_swiatlosci: "origin:draenei:armia_swiatlosci",
    draenei__draenei_z_exodaru: "origin:draenei:draenei_z_exodaru",
    draenei__zlamani: "origin:draenei:zlamani",
    gnomy__gnomy_gnomereganu: "origin:gnomy:gnomy_gnomeregan",
    gnomy__gnomy_mechagonu: "origin:gnomy:gnomy_mechagon",
    jinyu__jinyu_z_pearlfin: "origin:jinyu:jinyu_z_pearlfin",
    krasnoludy__klan_czarnorytnych: "origin:krasnoludy:klan_czarnorytnych",
    krasnoludy__klan_dzikiego_mlota: "origin:krasnoludy:klan_dzikiego_mlota",
    krasnoludy__klan_miedziobrodych: "origin:krasnoludy:klan_miedziobrodych",
    krolestwo_gilneas__ludzie_z_gilneas:
      "origin:krolestwo_gilneas:ludzie_z_gilneas",
    krolestwo_gilneas__worgeni: "origin:krolestwo_gilneas:worgeni",
    ludzie__krolestwo_kul_tiras: "origin:ludzie:krolestwo_kultiras",
    ludzie__krolestwo_stormwind: "origin:ludzie:krolestwo_stormwind",
    ludzie__upadle_krolestwa: "origin:ludzie:upadle_krolestwa",
    nagi__syrena: "origin:nagi:syrena",
    nieumarli__porzuceni_nieumarle_umysly:
      "origin:nieumarli:porzuceni_mieszkancy_lordaeronu",
    nieumarli__porzuceni_umarle_elfy: "origin:nieumarli:porzuceni_umarle_elfy",
    nieumarli__san_layn: "origin:nieumarli:san_layn",
    nocne_elfy__kaldorei: "origin:nocne_elfy:kaldorei",
    nocne_elfy__wysoko_urodzeni: "origin:nocne_elfy:wysoko_urodzeni",
    ogry__mok_nathal: "origin:ogry:mok_nathal",
    ogry__ogry_wojownicy: "origin:ogry:ogry_wojownicy",
    ogry__ogrzy_magowie: "origin:ogry:ogrzy_magowie",
    orkowie__orkowie_hordy: "origin:orkowie:orkowie_hordy",
    orkowie__orkowie_mag_har: "origin:orkowie:orkowie_maghar",
    orkowie__spaczeni_orkowie: "origin:orkowie:spaczeni_orkowie",
    plemiona_trolli__trolle_amani: "origin:plemiona_trolli:trolle_amani",
    plemiona_trolli__trolle_drakkari: "origin:plemiona_trolli:trolle_drakkari",
    plemiona_trolli__trolle_farraki: "origin:plemiona_trolli:trolle_farraki",
    plemiona_trolli__trolle_gurubashi:
      "origin:plemiona_trolli:trolle_gurubashi",
    smoczy_sluzebnicy__dracthyr: "origin:smoczy_sluzebnicy:dracthyr",
    smoczy_sluzebnicy__drakonidzi: "origin:smoczy_sluzebnicy:drakonidzi",
    smoczy_sluzebnicy__smocze_pomioty:
      "origin:smoczy_sluzebnicy:smocze_pomioty",
    taureni__klan_krwawego_kopyta: "origin:taureni:klan_krwawego_kopyta",
    taureni__taunka: "origin:taureni:taunka",
    taureni__taureni_wysokogorscy: "origin:taureni:taureni_wysokogorscy",
    vrykule__klany_burzowych_szczytow:
      "origin:vrykule:klany_burzowych_szczytow",
    vrykule__nadmorskie_klany: "origin:vrykule:nadmorskie_klany",
    vrykule__vrykule_ymirjar: "origin:vrykule:ymirjar",
    wysokie_elfy__pakt_upadku: "origin:wysokie_elfy:krwawe_elfy_pakt_upadku",
    wysokie_elfy__swiatlo_studni:
      "origin:wysokie_elfy:krwawe_elfy_laska_slonca",
    wysokie_elfy__tajemna_czystosc:
      "origin:wysokie_elfy:wysokie_elfy_srebrne_przymierze",
  },
  classes: {
    czarnoksieznik: "class:czarnoksieznik",
    druid: "class:druid",
    kaplan: "class:kaplan",
    lotr: "class:lotr",
    lowca: "class:lowca",
    mag: "class:mag",
    majster: "class:majster",
    mnich: "class:mnich",
    paladyn: "class:paladyn",
    szaman: "class:szaman",
    wojownik: "class:wojownik",
  },
  classPaths: {
    czarnoksieznik_czarnoksieznik_czarnego_zniwa:
      "classPath:czarnoksieznik:czarnoksieznik_czarnego_zniwa",
    czarnoksieznik_czarownik_pustki:
      "classPath:czarnoksieznik:czarownik_pustki",
    czarnoksieznik_imp_onujacy_czarownik:
      "classPath:czarnoksieznik:imp_onujacy_czarownik",
    czarnoksieznik_lamacz_umyslow: "classPath:czarnoksieznik:lamacz_umyslow",
    czarnoksieznik_lowca_demonow: "classPath:czarnoksieznik:lowca_demonow",
    czarnoksieznik_nekrolita: "classPath:czarnoksieznik:nekrolita",
    czarnoksieznik_plugawiciel_krwi:
      "classPath:czarnoksieznik:plugawiciel_krwi",
    czarnoksieznik_prawnik_z_piekla_rodem:
      "classPath:czarnoksieznik:prawnik_z_piekla_rodem",
    czarnoksieznik_sluzebnik_legionu:
      "classPath:czarnoksieznik:sluzebnik_legionu",
    druid_adept_astromancji: "classPath:druid:adept_astromancji",
    druid_dinomanta: "classPath:druid:dinomanta",
    druid_druid_kla: "classPath:druid:druid_kla",
    druid_druid_plomieni: "classPath:druid:druid_plomieni",
    druid_grzybomanta: "classPath:druid:grzybomanta",
    druid_mieszkaniec_moczarow: "classPath:druid:mieszkaniec_moczarow",
    druid_mowca_lasu: "classPath:druid:mowca_lasu",
    druid_nauki_cenariusa: "classPath:druid:nauki_cenariusa",
    kaplan_kaplan_banku_swiatowego: "classPath:kaplan:kaplan_banku_swiatowego",
    kaplan_kaplan_dzikich_bogow: "classPath:kaplan:kaplan_dzikich_bogow",
    kaplan_kaplan_tytanow: "classPath:kaplan:kaplan_tytanow",
    kaplan_krwawy_apostol: "classPath:kaplan:krwawy_apostol",
    kaplan_kultysta_przedwiecznych_bogow:
      "classPath:kaplan:kultysta_przedwiecznych_bogow",
    kaplan_lowca_cieni: "classPath:kaplan:lowca_cieni",
    kaplan_mentalista: "classPath:kaplan:mentalista",
    kaplan_prorok: "classPath:kaplan:prorok",
    kaplan_wyznawca_swietego_swiatla:
      "classPath:kaplan:wyznawca_swietego_swiatla",
    kaplan_zawierzony_smokom: "classPath:kaplan:zawierzony_smokom",
    lotr_blazen: "classPath:lotr:blazen",
    lotr_bukanier: "classPath:lotr:bukanier",
    lotr_komandos: "classPath:lotr:komandos",
    lotr_przedsiebiorca: "classPath:lotr:przedsiebiorca",
    lotr_szybkostrzelny: "classPath:lotr:szybkostrzelny",
    lotr_truciciel: "classPath:lotr:truciciel",
    lotr_zawodowiec: "classPath:lotr:zawodowiec",
    lotr_zwadzca: "classPath:lotr:zwadzca",
    lowca_demoniczny_tropiciel: "classPath:lowca:demoniczny_tropiciel",
    lowca_jazda_partyzancka: "classPath:lowca:jazda_partyzancka",
    lowca_lowca_glow: "classPath:lowca:lowca_glow",
    lowca_lowca_grubego_zwierza: "classPath:lowca:lowca_grubego_zwierza",
    lowca_szalony_naukowiec: "classPath:lowca:szalony_naukowiec",
    lowca_wladca_bestii: "classPath:lowca:wladca_bestii",
    lowca_wybraniec_dzikich_ostepow:
      "classPath:lowca:wybraniec_dzikich_ostepow",
    mag_akolita_kultu_potepionych: "classPath:mag:akolita_kultu_potepionych",
    mag_alchemik: "classPath:mag:alchemik",
    mag_arkaniczny_animator: "classPath:mag:arkaniczny_animator",
    mag_dziedzic_tytanow: "classPath:mag:dziedzic_tytanow",
    mag_mag_dalaranu: "classPath:mag:mag_dalaranu",
    mag_mag_starszej_drogi: "classPath:mag:mag_starszej_drogi",
    mag_magiczne_ostrze: "classPath:mag:magiczne_ostrze",
    mag_spaczony_mag: "classPath:mag:spaczony_mag",
    mag_technomag: "classPath:mag:technomag",
    mag_zaklinacz_bojowy: "classPath:mag:zaklinacz_bojowy",
    majster_gnomia_inzynieria: "classPath:majster:gnomia_inzynieria",
    majster_goblinska_inzynieria: "classPath:majster:goblinska_inzynieria",
    majster_inzynieria_draenei: "classPath:majster:inzynieria_draenei",
    majster_inzynieria_mogu: "classPath:majster:inzynieria_mogu",
    majster_inzynieria_plagi: "classPath:majster:inzynieria_plagi",
    majster_inzynieria_plonacego_legionu:
      "classPath:majster:inzynieria_plonacego_legionu",
    majster_inzynieria_saperska: "classPath:majster:inzynieria_saperska",
    majster_krasnoludzka_inzynieria:
      "classPath:majster:krasnoludzka_inzynieria",
    majster_tytaniczna_inzynieria: "classPath:majster:tytaniczna_inzynieria",
    mnich_droga_cieni: "classPath:mnich:droga_cieni",
    mnich_droga_duszy: "classPath:mnich:droga_duszy",
    mnich_droga_niebian: "classPath:mnich:droga_niebian",
    mnich_droga_ostrza: "classPath:mnich:droga_ostrza",
    mnich_droga_piesci: "classPath:mnich:droga_piesci",
    mnich_droga_rownowagi: "classPath:mnich:droga_rownowagi",
    mnich_droga_ziol: "classPath:mnich:droga_ziol",
    paladyn_kleryk_kuzni: "classPath:paladyn:kleryk_kuzni",
    paladyn_obronca: "classPath:paladyn:obronca",
    paladyn_rycerz_srebrnej_dloni: "classPath:paladyn:rycerz_srebrnej_dloni",
    paladyn_sloncowierca: "classPath:paladyn:sloncowierca",
    paladyn_smoczy_czempion: "classPath:paladyn:smoczy_czempion",
    paladyn_tarczownik: "classPath:paladyn:tarczownik",
    szaman_bagienny_pustelnik: "classPath:szaman:bagienny_pustelnik",
    szaman_elementalista_kregu_ziemi:
      "classPath:szaman:elementalista_kregu_ziemi",
    szaman_kultysta_mlota_zmierzchu:
      "classPath:szaman:kultysta_mlota_zmierzchu",
    szaman_medrzec_glebin: "classPath:szaman:medrzec_glebin",
    szaman_mowca_duchow: "classPath:szaman:mowca_duchow",
    szaman_mroczny_szaman: "classPath:szaman:mroczny_szaman",
    szaman_prorok: "classPath:szaman:prorok",
    szaman_stroz_duchow_dziczy: "classPath:szaman:stroz_duchow_dziczy",
    szaman_szaman_bitewny: "classPath:szaman:szaman_bitewny",
    szaman_wiedzma: "classPath:szaman:wiedzma",
    szaman_zaklinacz_bojowy: "classPath:szaman:zaklinacz_bojowy",
    wojownik_berserker: "classPath:wojownik:berserker",
    wojownik_dziki_barbarzynca: "classPath:wojownik:dziki_barbarzynca",
    wojownik_gladiator: "classPath:wojownik:gladiator",
    wojownik_karczemny_awanturnik: "classPath:wojownik:karczemny_awanturnik",
    wojownik_kowal_wojenny: "classPath:wojownik:kowal_wojenny",
    wojownik_piesniarz_bitewny: "classPath:wojownik:piesniarz_bitewny",
    wojownik_pogromca: "classPath:wojownik:pogromca",
    wojownik_rycerz: "classPath:wojownik:rycerz",
    wojownik_wojownik_zywiolow: "classPath:wojownik:wojownik_zywiolow",
    wojownik_zolnierz_upadlych: "classPath:wojownik:zolnierz_upadlych",
    wojownik_zwojownik: "classPath:wojownik:zwojownik",
  },
  schools: {
    chodzacy_po_wietrze: "abilitySchool:chodzacy_po_wietrze",
    cien: "abilitySchool:cien",
    cierpienie: "abilitySchool:cierpienie",
    czarna_ksiega_smierci: "abilitySchool:czarna_ksiega_smierci",
    demonologia: "abilitySchool:demonologia",
    dyscyplina: "abilitySchool:dyscyplina",
    dzikosc: "abilitySchool:dzikosc",
    fortyfikacja: "abilitySchool:fortyfikacja",
    furia: "abilitySchool:furia",
    gorzelnik: "abilitySchool:gorzelnik",
    harmonia_zywiolow: "abilitySchool:harmonia_zywiolow",
    inzynieria_ogolna: "abilitySchool:inzynieria_ogolna",
    ksiega_dominacji: "abilitySchool:ksiega_dominacji",
    ksiega_harpunnika: "abilitySchool:ksiega_harpunnika",
    ksiega_kosmosu: "abilitySchool:ksiega_kosmosu",
    ksiega_krwi: "abilitySchool:ksiega_krwi",
    ksiega_magii_chaosu: "abilitySchool:ksiega_magii_chaosu",
    ksiega_manewrow_jezdzieckich: "abilitySchool:ksiega_manewrow_jezdzieckich",
    ksiega_mocy_tajemnych: "abilitySchool:ksiega_mocy_tajemnych",
    ksiega_moczarow: "abilitySchool:ksiega_moczarow",
    ksiega_mrozu: "abilitySchool:ksiega_mrozu",
    ksiega_ognia: "abilitySchool:ksiega_ognia",
    ksiega_paktow: "abilitySchool:ksiega_paktow",
    ksiega_pojedynkow: "abilitySchool:ksiega_pojedynkow",
    ksiega_tarczownika: "abilitySchool:ksiega_tarczownika",
    ksiega_technologii: "abilitySchool:ksiega_technologii",
    ksiega_zaklinania: "abilitySchool:ksiega_zaklinania",
    ksiega_zmierzchu: "abilitySchool:ksiega_zmierzchu",
    magia_uniwersalna: "abilitySchool:magia_uniwersalna",
    mistrzostwo_cieni: "abilitySchool:mistrzostwo_cieni",
    ochrona: "abilitySchool:ochrona",
    odnowienie: "abilitySchool:odnowienie",
    ogien: "abilitySchool:ogien",
    orez: "abilitySchool:orez",
    pomsta: "abilitySchool:pomsta",
    powietrze: "abilitySchool:powietrze",
    prawa_inskrypcji: "abilitySchool:ksiega_inskrypcji_krag_i",
    prawa_mikstur: "abilitySchool:ksiega_tajemnic_alchemicznych_krag_i",
    protekcja: "abilitySchool:protekcja",
    przetrwanie: "abilitySchool:przetrwanie",
    rownowaga: "abilitySchool:rownowaga",
    rozbiorka: "abilitySchool:rozbiorka",
    strzelectwo: "abilitySchool:strzelectwo",
    swiatlo: "abilitySchool:swiatlo",
    tkanie_mgiel: "abilitySchool:tkanie_mgiel",
    walka: "abilitySchool:walka",
    wielka_ksiega_grzybow: "abilitySchool:wielka_ksiega_grzybow",
    wladza_nad_zwierzetami: "abilitySchool:wladza_nad_zwierzetami",
    woda: "abilitySchool:woda",
    wsparcie: "abilitySchool:wsparcie",
    zabojstwo: "abilitySchool:zabojstwo",
    zakazana_ksiega_nekromancji: "abilitySchool:zakazana_ksiega_nekromancji",
    ziemia: "abilitySchool:ziemia",
    zniszczenie: "abilitySchool:zniszczenie",
  },
  abilities: {
    "class:talent:druid:bardzo_gwaltowny_wzrost":
      "talent:druid:25:bardzo_gwaltowny_wzrost",
    "class:talent:druid:druid_pazura": "talent:druid:10:druid_pazura",
    "class:talent:druid:drzewiec": "talent:druid:15:drzewiec",
    "class:talent:druid:dzikie_odnowienie": "talent:druid:25:dzikie_odnowienie",
    "class:talent:druid:kompost": "talent:druid:15:kompost",
    "class:talent:druid:konstelacja": "talent:druid:25:konstelacja",
    "class:talent:druid:naturalna_korelacja":
      "talent:druid:5:naturalna_korelacja",
    "class:talent:druid:niebieskie_dziecko":
      "talent:druid:20:niebieskie_dziecko",
    "class:talent:druid:oczy_ziemi": "talent:druid:15:oczy_ziemi",
    "class:talent:druid:oczyszczajace_wody":
      "talent:druid:5:oczyszczajace_wody",
    "class:talent:druid:odnowienie": "talent:druid:20:odnowienie",
    "class:talent:druid:oslona_dziczy": "talent:druid:20:oslona_dziczy",
    "class:talent:druid:potega_znakow": "talent:druid:25:potega_znakow",
    "class:talent:druid:straznik_rownowagi":
      "talent:druid:10:straznik_rownowagi",
    "class:talent:druid:symbioza": "talent:druid:5:symbioza",
    "class:talent:druid:wieksze_orzezwienie":
      "talent:druid:5:wieksze_orzezwienie",
    "class:talent:druid:wielki_uzdrowiciel":
      "talent:druid:10:wielki_uzdrowiciel",
    "class:talent:druid:zwierzeca_dusza": "talent:druid:20:zwierzeca_dusza",
    "class:talent:lotr:brudne_sztuczki": "talent:lotr:25:brudne_sztuczki",
    "class:talent:lotr:cichy_ale_zabojczy": "talent:lotr:10:cichy_ale_zabojczy",
    "class:talent:lotr:czesty_konsument": "talent:lotr:5:czesty_konsument",
    "class:talent:lotr:dziedzictwo_zlodzieja":
      "talent:lotr:5:dziedzictwo_zlodzieja",
    "class:talent:lotr:grupowe_ukrycie": "talent:lotr:15:grupowe_ukrycie",
    "class:talent:lotr:komfort_przede_wszystkim":
      "talent:lotr:25:komfort_przede_wszystkim",
    "class:talent:lotr:mistrz_uderzenia": "talent:lotr:25:mistrz_uderzenia",
    "class:talent:lotr:mistrz_zasadzki": "talent:lotr:15:mistrz_zasadzki",
    "class:talent:lotr:nadbieg": "talent:lotr:20:nadbieg",
    "class:talent:lotr:najwiekszy_szermierz":
      "talent:lotr:10:najwiekszy_szermierz_na_calym_azeroth",
    "class:talent:lotr:patroszacy_strzal": "talent:lotr:5:patroszacy_strzal",
    "class:talent:lotr:pewny_krok_i_reka_na_spluwie":
      "talent:lotr:20:pewny_krok_i_reka_na_spluwie",
    "class:talent:lotr:popychadlo": "talent:lotr:15:popychadlo",
    "class:talent:lotr:przewaga": "talent:lotr:20:przewaga",
    "class:talent:lotr:skupienie_cieni": "talent:lotr:25:skupienie_cieni",
    "class:talent:lotr:szybka_trutka": "talent:lotr:15:szybka_trutka",
    "class:talent:lotr:treningi_sprawnosciowe":
      "talent:lotr:5:treningi_sprawnosciowe",
    "class:talent:lotr:zabojca_cieni": "talent:lotr:10:zabojca_cieni",
    "class:talent:wojownik:bohaterski_wizerunek":
      "talent:wojownik:5:bohaterski_wizerunek",
    "class:talent:wojownik:drugi_oddech": "talent:wojownik:25:drugi_oddech",
    "class:talent:wojownik:empatyczny_gniew":
      "talent:wojownik:20:empatyczny_gniew",
    "class:talent:wojownik:heroiczna_szarza":
      "talent:wojownik:20:heroiczna_szarza",
    "class:talent:wojownik:krzykacz": "talent:wojownik:5:krzykacz",
    "class:talent:wojownik:prawdziwy_berserker":
      "talent:wojownik:25:prawdziwy_berserker",
    "class:talent:wojownik:rozbicie_czaszki":
      "talent:wojownik:20:rozbicie_czaszki",
    "class:talent:wojownik:smiala_szarza": "talent:wojownik:15:smiala_szarza",
    "class:talent:wojownik:smiertelnie_spokojny":
      "talent:wojownik:25:smiertelnie_spokojny",
    "class:talent:wojownik:smoczy_ryk": "talent:wojownik:15:smoczy_ryk",
    "class:talent:wojownik:specjalizacja_furia":
      "talent:wojownik:10:specjalizacja_furia",
    "class:talent:wojownik:specjalizacja_orez":
      "talent:wojownik:10:specjalizacja_orez",
    "class:talent:wojownik:specjalizacja_protekcja":
      "talent:wojownik:10:specjalizacja_protekcja",
    "class:talent:wojownik:straszliwy_okrzyk":
      "talent:wojownik:5:straszliwy_okrzyk",
    "class:talent:wojownik:szarze_za_szarzami":
      "talent:wojownik:25:szarze_za_szarzami",
    "class:talent:wojownik:tratujaca_szarza":
      "talent:wojownik:5:tratujaca_szarza",
    "class:talent:wojownik:triumfalny_okrzyk":
      "talent:wojownik:20:triumfalny_okrzyk",
    "class:talent:wojownik:utrzymanie_pozycji":
      "talent:wojownik:15:utrzymanie_pozycji",
    "class:talent:wojownik:zapas_gniewu": "talent:wojownik:15:zapas_gniewu",
    "origin:aqir:bonusy_dodatkowe:pajeczyna_smierci":
      "ability:aqir_nerubianie:pajeczyna_smierci",
    "origin:aqir:mantydzi:metamorfoza": "ability:aqir_mantydzi:metamorfoza",
    "origin:arakkoa:przeklety_arakkoa:zycie_w_cieniach":
      "ability:arakkoa_przeklety_arakkoa:zycie_w_cieniach",
    "origin:arakkoa:wysocy_arakkoa:dzieci_niebios":
      "ability:arakkoa_wysocy_arakkoa:dzieci_niebios",
    "origin:draenei:armia_swiatlosci:gniew_naaru_aktywna":
      "ability:draenei_armia_swiatlosci:gniew_naaru",
    "origin:draenei:draenei_z_exodaru:dar_naaru_aktywna":
      "ability:draenei_draenei_z_exodaru:dar_naaru",
    "origin:draenei:zlamani:sciezka_przez_cienie_aktywna":
      "ability:draenei_zlamani:sciezka_przez_cienie",
    "origin:gnomy:gnomy_gnomereganu:blyskotliwosc":
      "ability:gnomy_gnomy_gnomeregan:blyskotliwosc",
    "origin:gnomy:gnomy_gnomereganu:spelniony_geniusz":
      "ability:gnomy_gnomy_gnomeregan:spelniony_geniusz",
    "origin:gnomy:gnomy_mechagonu:analiza_bitewna":
      "ability:gnomy_gnomy_mechagon:analiza_bitewna",
    "origin:jinyu:jinyu_z_pearlfin:nemezis_z_glebin":
      "ability:jinyu_ankoanie:nemezis_z_glebin",
    "origin:jinyu:jinyu_z_pearlfin:taniec_ostrzy":
      "ability:jinyu_ankoanie:taniec_ostrzy",
    "origin:jinyu:jinyu_z_pearlfin:walczacy_o_przetrwanie":
      "ability:jinyu_ankoanie:walczacy_o_przetrwanie",
    "origin:jinyu:origin_1:harmonia_wod": "ability:jinyu:harmonia_wod",
    "origin:jinyu:origin_1:jak_ryba_w_wodzie":
      "ability:jinyu:jak_ryba_w_wodzie",
    "origin:jinyu:origin_1:magia_zrodel":
      "ability:jinyu_jinyu_z_pearlfin:magia_zrodel",
    "origin:jinyu:origin_1:strumien_swiadomosci":
      "ability:jinyu_jinyu_z_pearlfin:strumien_swiadomosci",
    "origin:krasnoludy:klan_czarnorytnych:ognista_krew":
      "ability:krasnoludy_klan_czarnorytnych:ognista_krew",
    "origin:krasnoludy:klan_dzikiego_mlota:tatuaze_burzy":
      "ability:krasnoludy_klan_dzikiego_mlota:tatuaze_burzy",
    "origin:krasnoludy:klan_miedziobrodych:forma_z_kamienia_aktywna":
      "ability:krasnoludy_klan_miedziobrodych:forma_z_kamienia",
    "origin:krolestwo_gilneas:ludzie_z_gilneas:determinacja":
      "ability:krolestwo_gilneas_ludzie_z_gilneas:determinacja",
    "origin:krolestwo_gilneas:worgeni:forma_wilka":
      "ability:krolestwo_gilneas_worgeni:forma_wilka",
    "origin:krolestwo_gilneas:worgeni:klatwa_wilka":
      "ability:krolestwo_gilneas_worgeni:klatwa_wilka",
    "origin:ludzie:krolestwo_kul_tiras:walka_w_sztormach":
      "ability:ludzie_krolestwo_kultiras:walka_w_sztormach",
    "origin:ludzie:krolestwo_stormwind:za_przymierze_aktywna":
      "ability:ludzie_krolestwo_stormwind:za_przymierze",
    "origin:ludzie:upadle_krolestwa:silni_duchem":
      "ability:ludzie_upadle_krolestwa:silni_duchem",
    "origin:ludzie:upadle_krolestwa:zemsta":
      "ability:ludzie_upadle_krolestwa:zemsta",
    "origin:nagi:origin_1:blask_azshary": "ability:nagi_syrena:blask_azshary",
    "origin:nagi:origin_1:czarodziela": "ability:nagi:czarodziela",
    "origin:nagi:origin_1:magia_w_zylach": "ability:nagi_syrena:magia_w_zylach",
    "origin:nagi:origin_1:postrach_wod": "ability:nagi:postrach_wod",
    "origin:nagi:origin_1:wezowe_cialo": "ability:nagi_syrena:wezowe_cialo",
    "origin:nagi:syrena:sila_nazjatar": "ability:nagi_myrmidon:sila_nazjatar",
    "origin:nagi:syrena:wezowe_cialo": "ability:nagi_syrena:wezowe_cialo",
    "origin:nieumarli:bonusy_dodatkowe:nieczysta_regeneracja":
      "ability:nieumarli_san_layn:nieczysta_regeneracja",
    "origin:nieumarli:origin_1:krzyk_banshee":
      "ability:nieumarli_porzuceni_umarle_elfy:krzyk_banshee",
    "origin:nieumarli:san_layn:determinacja":
      "ability:nieumarli_porzuceni_mieszkancy_lordaeronu:determinacja",
    "origin:nocne_elfy:kaldorei:nocne_istoty":
      "ability:nocne_elfy_kaldorei:nocne_istoty",
    "origin:nocne_elfy:kaldorei:nocni_lowcy":
      "ability:nocne_elfy_kaldorei:nocni_lowcy",
    "origin:nocne_elfy:wysoko_urodzeni:magia_w_zylach":
      "ability:nocne_elfy_wysoko_urodzeni:magia_w_zylach",
    "origin:nocne_elfy:wysoko_urodzeni:sztuczki":
      "ability:nocne_elfy_wysoko_urodzeni:sztuczki",
    "origin:ogry:mok_nathal:szal_bitewny":
      "ability:ogry_mok_nathal:szal_bitewny",
    "origin:ogry:ogry_wojownicy:chodzace_miesnie":
      "ability:ogry_ogry_wojownicy:chodzace_miesnie",
    "origin:ogry:ogry_wojownicy:potezne_grzmotniecie":
      "ability:ogry_ogry_wojownicy:potezne_grzmotniecie",
    "origin:ogry:ogrzy_magowie:glowa_do_magii":
      "ability:ogry_ogrzy_magowie:glowa_do_magii",
    "origin:orkowie:bonusy_dodatkowe:buzujaca_krew":
      "ability:orkowie_spaczeni_orkowie:buzujaca_krew",
    "origin:orkowie:orkowie_hordy:lok_tar_ogar":
      "ability:orkowie_orkowie_hordy:lok_tar_ogar",
    "origin:orkowie:orkowie_mag_har:ochrona_przodkow":
      "ability:orkowie_orkowie_maghar:ochrona_przodkow",
    "origin:orkowie:orkowie_mag_har:szal_bitewny":
      "ability:orkowie:szal_bitewny",
    "origin:plemiona_trolli:trolle_amani:pomscic_zul_jina_aktywna":
      "ability:plemiona_trolli_trolle_amani:pomscic_zul_jina",
    "origin:plemiona_trolli:trolle_drakkari:upor_polnocy":
      "ability:plemiona_trolli_trolle_drakkari:upor_polnocy",
    "origin:plemiona_trolli:trolle_farraki:bogowie_piaskow":
      "ability:plemiona_trolli_trolle_farraki:bogowie_piaskow",
    "origin:plemiona_trolli:trolle_gurubashi:berserker":
      "ability:plemiona_trolli_trolle_gurubashi:berserker",
    "origin:smoczy_sluzebnicy:dracthyr:smocze_skrzydla":
      "ability:smoczy_sluzebnicy_dracthyr:smocze_skrzydla",
    "origin:smoczy_sluzebnicy:drakonidzi:smocze_luski":
      "ability:smoczy_sluzebnicy_drakonidzi:smocze_luski",
    "origin:smoczy_sluzebnicy:smocze_pomioty:drakoniczna_wiedza":
      "ability:smoczy_sluzebnicy_smocze_pomioty:drakoniczna_wiedza",
    "origin:smoczy_sluzebnicy:smocze_pomioty:istota_czteronozna":
      "ability:smoczy_sluzebnicy_smocze_pomioty:istota_czteronozna",
    "origin:taureni:bonusy_dodatkowe:rozgrzanie":
      "ability:taureni_taunka:rozgrzanie",
    "origin:taureni:klan_krwawego_kopyta:krzepa":
      "ability:taureni_klan_krwawego_kopyta:krzepa",
    "origin:taureni:taureni_wysokogorscy:dar_cenariusa":
      "ability:taureni_taureni_wysokogorscy:dar_cenariusa",
    "origin:taureni:taureni_wysokogorscy:duch_echo_re":
      "ability:taureni_taureni_wysokogorscy:duch_eche_ro",
    "origin:vrykule:bonusy_dodatkowe:przegnily_umysl":
      "ability:vrykule_ymirjar:przegnily_umysl",
    "origin:vrykule:bonusy_dodatkowe:wola_nieumarlego":
      "ability:vrykule_ymirjar:wola_nieumarlego",
    "origin:vrykule:klany_burzowych_szczytow:gniew_thorima":
      "ability:vrykule_klany_burzowych_szczytow:gniew_thorima",
    "origin:vrykule:nadmorskie_klany:atak_lupiezcy":
      "ability:vrykule_nadmorskie_klany:atak_lupiezcy",
    "origin:wysokie_elfy:bonusy_dodatkowe:tajemna_czystosc":
      "ability:wysokie_elfy_wysokie_elfy_srebrne_przymierze:tajemna_czystosc",
    "origin:wysokie_elfy:origin_1:pakt_upadku":
      "ability:wysokie_elfy_krwawe_elfy_pakt_upadku:pakt_upadku",
    "origin:wysokie_elfy:origin_2:swiatlo_studni":
      "ability:wysokie_elfy_krwawe_elfy_laska_slonca:swiatlo_studni",
    "path:czarnoksieznik:plugawiciel_krwi:demoniczna_krew":
      "pathOption:czarnoksieznik:plugawiciel_krwi:12:demoniczna_krew",
    "path:czarnoksieznik:plugawiciel_krwi:demony_z_krwi":
      "pathOption:czarnoksieznik:plugawiciel_krwi:3:demony_z_krwi",
    "path:czarnoksieznik:plugawiciel_krwi:fel_w_zylach":
      "pathOption:czarnoksieznik:plugawiciel_krwi:23:fel_w_zylach",
    "path:czarnoksieznik:plugawiciel_krwi:kula_krwi":
      "pathOption:czarnoksieznik:plugawiciel_krwi:12:kula_krwi",
    "path:czarnoksieznik:plugawiciel_krwi:oblakana_magia_krwi":
      "pathOption:czarnoksieznik:plugawiciel_krwi:1:oblakana_magia_krwi",
    "path:czarnoksieznik:plugawiciel_krwi:rozbryzg":
      "pathOption:czarnoksieznik:plugawiciel_krwi:9:rozbryzg",
    "path:czarnoksieznik:plugawiciel_krwi:skaziciel":
      "pathOption:czarnoksieznik:plugawiciel_krwi:9:skaziciel",
    "path:czarnoksieznik:plugawiciel_krwi:wypalenie_krwi":
      "pathOption:czarnoksieznik:plugawiciel_krwi:17:wypalenie_krwi",
    "path:czarnoksieznik:plugawiciel_krwi:wyssanie_krwi":
      "pathOption:czarnoksieznik:plugawiciel_krwi:3:wyssanie_krwi",
    "path:czarnoksieznik:plugawiciel_krwi:zasilenie_zyciem":
      "pathOption:czarnoksieznik:plugawiciel_krwi:1:zasilenie_zyciem",
    "path:druid:druid_kla:druidyczny_sen":
      "pathOption:druid:druid_kla:9:druidyczny_sen",
    "path:druid:druid_kla:dusiciel": "pathOption:druid:druid_kla:9:dusiciel",
    "path:druid:druid_kla:grom_z_jasnego_nieba":
      "pathOption:druid:druid_kla:4:grom_z_jasnego_nieba",
    "path:druid:druid_kla:gruczoly_jadowe":
      "pathOption:druid:druid_kla:17:gruczoly_jadowe",
    "path:druid:druid_kla:moc_natury":
      "pathOption:druid:druid_kla:1:moc_natury",
    "path:druid:druid_kla:objecia_koszmaru":
      "pathOption:druid:druid_kla:22:objecia_koszmaru",
    "path:druid:druid_kla:oczyszczony_druid_kla":
      "pathOption:druid:druid_kla:22:oczyszczony_druid_kla",
    "path:druid:druid_kla:paraliz": "pathOption:druid:druid_kla:17:paraliz",
    "path:druid:druid_kla:placzace_weze":
      "pathOption:druid:druid_kla:4:placzace_weze",
    "path:druid:druid_kla:weze_to_musza_byc_weze":
      "pathOption:druid:druid_kla:12:weze_to_musza_byc_weze",
    "path:druid:druid_kla:wezowe_formy":
      "pathOption:druid:druid_kla:1:wezowe_formy",
    "path:druid:druid_kla:zwinne_wicie":
      "pathOption:druid:druid_kla:12:zwinne_wicie",
    "path:lotr:truciciel:dlugotrwale_trucizny":
      "pathOption:lotr:truciciel:9:wytrzymale_trucizny",
    "path:lotr:truciciel:dodatkowe_mikstury_1":
      "pathOption:lotr:truciciel:4:2_wybrane_mikstury_pierwszego_poziomu",
    "path:lotr:truciciel:dodatkowe_mikstury_2_3":
      "pathOption:lotr:truciciel:16:2_wybrane_mikstury_drugiego_poziomu",
    "path:lotr:truciciel:lepsze_trucizny":
      "pathOption:lotr:truciciel:13:lepsze_trucizny",
    "path:lotr:truciciel:niesamowity_konsument":
      "pathOption:lotr:truciciel:21:niesamowity_konsument",
    "path:lotr:truciciel:prawdziwy_alchemik":
      "pathOption:lotr:truciciel:13:prawdziwy_alchemik",
    "path:lotr:truciciel:przygotowany_truciciel":
      "pathOption:lotr:truciciel:21:przygotowany_truciciel",
    "path:lotr:truciciel:trwale_trucizny":
      "pathOption:lotr:truciciel:1:trwale_trucizny",
    "path:lotr:truciciel:wytrwaly_zielarz":
      "pathOption:lotr:truciciel:9:wytrwaly_zielarz",
    "path:lotr:truciciel:zatruta_precyzja":
      "pathOption:lotr:truciciel:16:zatruta_precyzja",
    "path:lotr:truciciel:zestaw_malego_alchemika":
      "pathOption:lotr:truciciel:4:zestaw_malego_alchemika",
    "path:wojownik:gladiator:dodatkowy_gniew_na_start":
      "pathOption:wojownik:gladiator:11:opt_2",
    "path:wojownik:gladiator:mistrz_areny":
      "pathOption:wojownik:gladiator:16:mistrz_areny",
    "path:wojownik:gladiator:ostrze_gniewu":
      "pathOption:wojownik:gladiator:22:ostrze_gniewu",
    "path:wojownik:gladiator:rozdzierajace_uderzenia":
      "pathOption:wojownik:gladiator:22:rozdzierajace_uderzenia",
    "path:wojownik:gladiator:specjalizacja_blizniacze_ostrza":
      "pathOption:wojownik:gladiator:7:specjalizacja_blizniacze_ostrza",
    "path:wojownik:gladiator:specjalizacja_bron_drzewcowa":
      "pathOption:wojownik:gladiator:4:specjalizacja_bron_drzewcowa",
    "path:wojownik:gladiator:specjalizacja_miecze":
      "pathOption:wojownik:gladiator:4:specjalizacja_miecze",
    "path:wojownik:gladiator:specjalizacja_mloty":
      "pathOption:wojownik:gladiator:4:specjalizacja_mloty",
    "path:wojownik:gladiator:specjalizacja_tarcze":
      "pathOption:wojownik:gladiator:7:specjalizacja_tarcze",
    "path:wojownik:gladiator:specjalizacja_topory":
      "pathOption:wojownik:gladiator:4:specjalizacja_topory",
    "path:wojownik:gladiator:specjalizacja_wielkie_ostrze":
      "pathOption:wojownik:gladiator:7:specjalizacja_wielkie_ostrze",
    "path:wojownik:gladiator:ulubieniec_tlumu":
      "pathOption:wojownik:gladiator:7:ulubieniec_tlumu",
    "race:aqir:dzieci_pustki": "ability:aqir:dzieci_pustki",
    "race:aqir:wyslannik_przedwiecznych_bogow":
      "ability:aqir:wyslannik_przedwiecznych_bogow",
    "race:arakkoa:poliglota": "ability:arakkoa:poliglota",
    "race:arakkoa:szybka_nauka": "ability:arakkoa:szybka_nauka",
    "race:draenei:meczenski_zywot": "ability:draenei:meczenski_zywot",
    "race:eteryczni:cialo_z_energii": "ability:eteryczni:cialo_z_energii",
    "race:eteryczni:miedzygwiezdni_handlarze":
      "ability:eteryczni:miedzygwiezdni_handlarze",
    "race:eteryczni:technomancja": "ability:eteryczni:technomancja",
    "race:furbolgi:dar_ursoca": "ability:furbolgi:dar_ursoca",
    "race:furbolgi:dar_ursola": "ability:furbolgi:dar_ursola",
    "race:furbolgi:gibka_malpa": "ability:hozeni:gibka_malpa",
    "race:furbolgi:malpia_ucieczka": "ability:hozeni:malpia_ucieczka",
    "race:furbolgi:zycie_na_drzewach": "ability:hozeni:zycie_na_drzewach",
    "race:gnomy:inzynieria_gnomow": "ability:gnomy:inzynieria_gnomow",
    "race:gnomy:mistrzowie_ucieczki": "ability:gnomy:mistrzowie_ucieczki",
    "race:grummle:farcik": "ability:grummle:farcik",
    "race:grummle:grummlo_plecak": "ability:grummle:grummlo_plecak",
    "race:koboldy:drapieznosc": "ability:gnolle:drapieznosc",
    "race:koboldy:lek_przed_ciemnoscia": "ability:koboldy:lek_przed_ciemnoscia",
    "race:koboldy:lupiezca": "ability:gnolle:lupiezca",
    "race:koboldy:swiecunia": "ability:koboldy:swiecunia",
    "race:koboldy:taktyka_stadna": "ability:gnolle:taktyka_stadna",
    "race:kolcobestie:atak_kopytami": "ability:centaury:atak_kopytami",
    "race:kolcobestie:dar_agamaggana": "ability:kolcobestie:dar_agamaggana",
    "race:kolcobestie:istota_czteronozna":
      "ability:centaury:istota_czteronozna",
    "race:kolcobestie:kolce": "ability:kolcobestie:kolce",
    "race:kolcobestie:konska_predkosc": "ability:centaury:konska_predkosc",
    "race:kolcobestie:przetrwanie_na_pustkowiach":
      "ability:kolcobestie:przetrwanie_na_pustkowiach",
    "race:kolcobestie:stepowy_lupiezca": "ability:centaury:stepowy_lupiezca",
    "race:kolcobestie:walka_zaczepna": "ability:centaury:walka_zaczepna",
    "race:krasnoludy:mocarna_glowa": "ability:krasnoludy:mocarna_glowa",
    "race:krasnoludy:pragnienie_odkryc": "ability:krasnoludy:pragnienie_odkryc",
    "race:krolestwo_gilneas:niestygnacy_gniew":
      "ability:krolestwo_gilneas:niestygnacy_gniew",
    "race:krolestwo_gilneas:widmo_wilka":
      "ability:krolestwo_gilneas:widmo_wilka",
    "race:ludzie:determinacja": "ability:ludzie:determinacja",
    "race:ludzie:wzajemna_nienawisc": "ability:ludzie:wzajemna_nienawisc",
    "race:murloki:dlugim_marszem_zycie_jest":
      "ability:murloki:dlugim_marszem_zycie_jest",
    "race:murloki:jak_ryba_w_wodzie": "ability:murloki:jak_ryba_w_wodzie",
    "race:murloki:sluz": "ability:murloki:sluz",
    "race:nieumarli:przegnily_umysl": "ability:nieumarli:przegnily_umysl",
    "race:nieumarli:wola_nieumarlego": "ability:nieumarli:wola_nieumarlego",
    "race:niffeni:rzut_smrodkiem": "ability:niffeni:rzut_smrodkiem",
    "race:niffeni:slepe_jak_krety": "ability:niffeni:slepe_jak_krety",
    "race:niffeni:tworca_tuneli": "ability:niffeni:tworca_tuneli",
    "race:nocne_elfy:dzieci_gwiazd": "ability:nocne_elfy:dzieci_gwiazd",
    "race:nocne_elfy:pamiec_wojny_starozytnych":
      "ability:nocne_elfy:pamiec_wojny_starozytnych",
    "race:ogry:maczuga_od_kolyski": "ability:ogry:maczuga_od_kolyski",
    "race:plemie_mrocznej_wloczni:czas_to_pieniadz":
      "ability:gobliny:czas_to_pieniadz",
    "race:plemie_mrocznej_wloczni:inzynieria_goblinow":
      "ability:gobliny:inzynieria_goblinow",
    "race:plemie_mrocznej_wloczni:niewyparzona_geba":
      "ability:gobliny:niewyparzona_geba",
    "race:plemie_mrocznej_wloczni:patroni_lowcow_cieni":
      "ability:trolle_mrocznej_wloczni:patroni_lowcow_cieni",
    "race:plemie_mrocznej_wloczni:trollowa_regeneracja":
      "ability:trolle_mrocznej_wloczni:trollowa_regeneracja",
    "race:plemiona_trolli:trollowa_regeneracja":
      "ability:plemiona_trolli:trollowa_regeneracja",
    "race:saurokowie:lud_brutali": "ability:saurokowie:lud_brutali",
    "race:saurokowie:zasadzka": "ability:saurokowie:zasadzka",
    "race:sethrakowie:dzieci_loa_blyskawic":
      "ability:sethrakowie:dzieci_loa_blyskawic",
    "race:sethrakowie:toksyna": "ability:sethrakowie:toksyna",
    "race:smoczy_sluzebnicy:dziedzictwo_porzadku":
      "ability:smoczy_sluzebnicy:dziedzictwo_porzadku",
    "race:smoczy_sluzebnicy:moc_aspektow":
      "ability:smoczy_sluzebnicy:moc_aspektow",
    "race:taureni:dluga_wedrowka": "ability:taureni:dluga_wedrowka",
    "race:tol_vir:dary_wielkiego_ra": "ability:tolvir:dary_wielkiego_ra",
    "race:tol_vir:dziedzictwo_tytanow": "ability:mogu:dziedzictwo_tytanow",
    "race:tol_vir:istota_czteronozna": "ability:tolvir:istota_czteronozna",
    "race:tol_vir:kraina_stworcow": "ability:tolvir:kraina_stworcow",
    "race:tol_vir:na_cztery_lapy": "ability:tolvir:na_cztery_lapy",
    "race:tol_vir:potega_krola_grzmotu": "ability:mogu:potega_krola_grzmotu",
    "race:tol_vir:tytaniczni_straznicy": "ability:tolvir:tytaniczni_straznicy",
    "race:tortollanie:mistrzowie_zwojow":
      "ability:tortollanie:mistrzowie_zwojow",
    "race:tortollanie:pancerna_skorupa": "ability:tortollanie:pancerna_skorupa",
    "race:tortollanie:zolw_dotarl_do_wody":
      "ability:tortollanie:zolw_dotarl_do_wody",
    "race:trolle_zandalari:kraina_bogow":
      "ability:plemiona_trolli_trolle_zandalari:kraina_bogow",
    "race:trolle_zandalari:trollowa_regeneracja":
      "ability:plemiona_trolli_trolle_zandalari:trollowa_regeneracja",
    "race:tuskarrowie:dusza_podroznika": "ability:pandareni:dusza_podroznika",
    "race:tuskarrowie:lowy_w_sniezycy": "ability:tuskarrowie:lowy_w_sniezycy",
    "race:tuskarrowie:przetrwanie_w_chlodzie":
      "ability:tuskarrowie:przetrwanie_w_chlodzie",
    "race:tuskarrowie:wielki_apetyt": "ability:pandareni:wielki_apetyt",
    "race:tuskarrowie:znamienici_wielorybnicy":
      "ability:tuskarrowie:znamienici_wielorybnicy",
    "race:vrykule:heroiczna_saga": "ability:vrykule:heroiczna_saga",
    "race:vulpera:lis_pustyni": "ability:vulpera_voldunai:lis_pustyni",
    "race:vulpera:mistrzowie_przetrwania":
      "ability:vulpera_voldunai:mistrzowie_przetrwania",
    "race:vulpera:wszystko_sie_upchnie":
      "ability:vulpera_voldunai:wszystko_sie_upchnie",
    "race:wysokie_elfy:magia_w_zylach": "ability:wysokie_elfy:magia_w_zylach",
    "race:wysokie_elfy:magiczne_zmysly": "ability:wysokie_elfy:magiczne_zmysly",
    "race:zarodnikowce:magia_zarodnikow":
      "ability:zarodnikowce:magia_zarodnikow",
    "race:zarodnikowce:rozsianie_zarodnikow":
      "ability:zarodnikowce:rozsianie_zarodnikow",
    "race:zarodnikowce:znajomosc_botaniki":
      "ability:zarodnikowce:znajomosc_botaniki",
    "school:chodzacy_po_wietrze:blyskajace_ostrze":
      "ability:chodzacy_po_wietrze:blyskajace_ostrze",
    "school:chodzacy_po_wietrze:chodzenie_po_powietrzu":
      "ability:chodzacy_po_wietrze:chodzenie_po_powietrzu",
    "school:chodzacy_po_wietrze:cios_reki_wloczni":
      "ability:chodzacy_po_wietrze:cios_reki_wloczni",
    "school:chodzacy_po_wietrze:grad_piesci":
      "ability:chodzacy_po_wietrze:grad_piesci",
    "school:chodzacy_po_wietrze:kopniecia_obracajacego_sie_zurawia":
      "ability:chodzacy_po_wietrze:kopniecia_obracajacego_sie_zurawia",
    "school:chodzacy_po_wietrze:kopniecie_jak_latajacy_smok":
      "ability:chodzacy_po_wietrze:kopniecie_jak_latajacy_smok",
    "school:chodzacy_po_wietrze:kopniecie_wschodzacego_slonca":
      "ability:chodzacy_po_wietrze:kopniecie_wschodzacego_slonca",
    "school:chodzacy_po_wietrze:ognista_piesc":
      "ability:chodzacy_po_wietrze:ognista_piesc",
    "school:chodzacy_po_wietrze:pancerz_wiatru":
      "ability:chodzacy_po_wietrze:pancerz_wiatru",
    "school:chodzacy_po_wietrze:polaczenie_duszy":
      "ability:chodzacy_po_wietrze:polaczenie_duszy",
    "school:chodzacy_po_wietrze:precyzja_ciecia":
      "ability:chodzacy_po_wietrze:precyzja_ciecia",
    "school:chodzacy_po_wietrze:przeminelo_z_trafieniem_krytycznym":
      "ability:chodzacy_po_wietrze:przeminelo_z_trafieniem_krytycznym",
    "school:chodzacy_po_wietrze:ruch_to_zdrowie":
      "ability:chodzacy_po_wietrze:ruch_to_zdrowie",
    "school:chodzacy_po_wietrze:statuetka_bialego_tygrysa":
      "ability:chodzacy_po_wietrze:statuetka_bialego_tygrysa",
    "school:chodzacy_po_wietrze:turlanie_sie":
      "ability:chodzacy_po_wietrze:turlanie_sie",
    "school:chodzacy_po_wietrze:wiatry_krytyczne":
      "ability:chodzacy_po_wietrze:wiatry_krytyczne",
    "school:cien:bomba_umyslu": "ability:cien:bomba_umyslu",
    "school:cien:cien_wejrzenie_w_cienie": "ability:cien:wejrzenie_w_cienie",
    "school:cien:cienisty_stwor": "ability:cien:cienisty_stwor",
    "school:cien:cisza": "ability:cien:cisza",
    "school:cien:dyspersja": "ability:cien:dyspersja",
    "school:cien:forma_cienia": "ability:cien:forma_cienia",
    "school:cien:kontrola_cieni": "ability:cien:kontrola_cieni",
    "school:cien:kradziez_mysli": "ability:cien:kradziez_mysli",
    "school:cien:krzyk_umyslow": "ability:cien:krzyk_umyslow",
    "school:cien:macki_pustki": "ability:cien:macki_pustki",
    "school:cien:mroczne_wizje": "ability:cien:mroczne_wizje",
    "school:cien:objecia_wampiryzmu": "ability:cien:objecia_wampiryzmu",
    "school:cien:pocisk_pustki": "ability:cien:pocisk_pustki",
    "school:cien:siec_mysli": "ability:cien:siec_mysli",
    "school:cien:slowo_cienia_bol": "ability:cien:slowo_cienia_bol",
    "school:cien:slowo_cienia_pustka": "ability:cien:slowo_cienia_pustka",
    "school:cien:slowo_cienia_smierc": "ability:cien:slowo_cienia_smierc",
    "school:cien:slowo_cienia_widmo_spoza_czasu":
      "ability:cien:slowo_cienia_widmo_spoza_czasu",
    "school:cien:szalenstwo_cieni": "ability:cien:szalenstwo_cieni",
    "school:cien:uderzenie_umyslu": "ability:cien:uderzenie_umyslu",
    "school:cien:uderzenie_wizji": "ability:cien:uderzenie_wizji",
    "school:cien:uzdrowienie_cieni": "ability:cien:uzdrowienie_cieni",
    "school:cien:zanikanie": "ability:cien:zanikanie",
    "school:cierpienie:agonia": "ability:cierpienie:agonia",
    "school:cierpienie:aura_zepsucia": "ability:cierpienie:aura_zepsucia",
    "school:cierpienie:chmura_cierpienia":
      "ability:cierpienie:chmura_cierpienia",
    "school:cierpienie:cierpienie_podstawy_korzystania_z_rozdzek_i_kosturow":
      "ability:cierpienie:podstawy_korzystania_z_rozdzek_i_kosturow",
    "school:cierpienie:cierpienie_studnia_dusz":
      "ability:cierpienie:studnia_dusz",
    "school:cierpienie:dusza_spaczona_magia_otchlani":
      "ability:cierpienie:dusza_spaczona_magia_otchlani",
    "school:cierpienie:gra_chaosu": "ability:cierpienie:gra_chaosu",
    "school:cierpienie:kamien_zycia": "ability:cierpienie:kamien_zycia",
    "school:cierpienie:nawiedzenie": "ability:cierpienie:nawiedzenie",
    "school:cierpienie:niestabilne_cierpienie":
      "ability:cierpienie:niestabilne_cierpienie",
    "school:cierpienie:oczy_inkwizytora": "ability:cierpienie:oczy_inkwizytora",
    "school:cierpienie:pietno_zepsucia": "ability:cierpienie:pietno_zepsucia",
    "school:cierpienie:pryzmat_spaczenia":
      "ability:cierpienie:pryzmat_spaczenia",
    "school:cierpienie:upiorna_osobliwosc":
      "ability:cierpienie:upiorna_osobliwosc",
    "school:cierpienie:wyssanie_duszy": "ability:cierpienie:wyssanie_duszy",
    "school:cierpienie:wyssanie_zycia": "ability:cierpienie:wyssanie_zycia",
    "school:cierpienie:zepsuta_dusza": "ability:cierpienie:zepsuta_dusza",
    "school:cierpienie:zepsuta_sciezka": "ability:cierpienie:zepsuta_sciezka",
    "school:cierpienie:ziarno_zepsucia": "ability:cierpienie:ziarno_zepsucia",
    "school:czarna_ksiega_smierci:cios_rycerza_smierci":
      "ability:czarna_ksiega_smierci:cios_rycerza_smierci",
    "school:czarna_ksiega_smierci:cios_smierci":
      "ability:czarna_ksiega_smierci:cios_smierci",
    "school:czarna_ksiega_smierci:czarna_ksiega_smierci_mroczna_sztuka_kontroli_zmarlych":
      "ability:czarna_ksiega_smierci:mroczna_sztuka_kontroli_zmarlych",
    "school:czarna_ksiega_smierci:czarna_ksiega_smierci_oczy_ciemnosci":
      "ability:czarna_ksiega_smierci:oczy_ciemnosci",
    "school:czarna_ksiega_smierci:czarna_ksiega_smierci_ozywienie_zwlok":
      "ability:czarna_ksiega_smierci:ozywienie_zwlok",
    "school:czarna_ksiega_smierci:czarna_ksiega_smierci_studnia_dusz":
      "ability:czarna_ksiega_smierci:studnia_dusz",
    "school:czarna_ksiega_smierci:czarna_ksiega_smierci_walka_oburacz":
      "ability:czarna_ksiega_smierci:walka_oburacz",
    "school:czarna_ksiega_smierci:glod_ostrza":
      "ability:czarna_ksiega_smierci:glod_ostrza",
    "school:czarna_ksiega_smierci:krwawy_pakt":
      "ability:czarna_ksiega_smierci:krwawy_pakt",
    "school:czarna_ksiega_smierci:moc_runiczna":
      "ability:czarna_ksiega_smierci:moc_runiczna",
    "school:czarna_ksiega_smierci:mroczne_porazenie":
      "ability:czarna_ksiega_smierci:mroczne_porazenie",
    "school:czarna_ksiega_smierci:natarcie_lodowca":
      "ability:czarna_ksiega_smierci:natarcie_lodowca",
    "school:czarna_ksiega_smierci:nieczysta_aura":
      "ability:czarna_ksiega_smierci:nieczysta_aura",
    "school:czarna_ksiega_smierci:ostateczne_unicestwienie":
      "ability:czarna_ksiega_smierci:ostateczne_unicestwienie",
    "school:czarna_ksiega_smierci:reka_cieni":
      "ability:czarna_ksiega_smierci:reka_cieni",
    "school:czarna_ksiega_smierci:runy_smierci":
      "ability:czarna_ksiega_smierci:runy_smierci",
    "school:czarna_ksiega_smierci:sciezka_mrozu":
      "ability:czarna_ksiega_smierci:sciezka_mrozu",
    "school:czarna_ksiega_smierci:sekrety_zza_grobu":
      "ability:czarna_ksiega_smierci:sekrety_zza_grobu",
    "school:czarna_ksiega_smierci:tarcza_antymagiczna":
      "ability:czarna_ksiega_smierci:tarcza_antymagiczna",
    "school:czarna_ksiega_smierci:unicestwienie":
      "ability:czarna_ksiega_smierci:unicestwienie",
    "school:czarna_ksiega_smierci:wir_smierci":
      "ability:czarna_ksiega_smierci:wir_smierci",
    "school:czarna_ksiega_smierci:wstega_smierci":
      "ability:czarna_ksiega_smierci:wstega_smierci",
    "school:czarna_ksiega_smierci:zamarzniete_pustkowia":
      "ability:czarna_ksiega_smierci:zamarzniete_pustkowia",
    "school:czarna_ksiega_smierci:zbeszczeszczajace_objecia":
      "ability:czarna_ksiega_smierci:zbeszczeszczajace_objecia",
    "school:demonologia:demoniczna_sila": "ability:demonologia:demoniczna_sila",
    "school:demonologia:demoniczne_przejscie":
      "ability:demonologia:demoniczne_przejscie",
    "school:demonologia:demoniczny_pocisk":
      "ability:demonologia:demoniczny_pocisk",
    "school:demonologia:imp_lozja": "ability:demonologia:imp_lozja",
    "school:demonologia:mistrzostwo_przywolania_pomniejszego_demona":
      "ability:demonologia:mistrzostwo_przywolania_pomniejszego_demona",
    "school:demonologia:oko_kilrogga": "ability:demonologia:oko_kilrogga",
    "school:demonologia:ponury_pakt": "ability:demonologia:ponury_pakt",
    "school:demonologia:ponury_rumak": "ability:demonologia:ponury_rumak",
    "school:demonologia:przywolanie_impa_kawalerzysty":
      "ability:demonologia:przywolanie_impa_kawalerzysty",
    "school:demonologia:przywolanie_impow":
      "ability:demonologia:przywolanie_impow",
    "school:demonologia:przywolanie_pomniejszego_demona":
      "ability:demonologia:przywolanie_pomniejszego_demona",
    "school:demonologia:przywolanie_wiekszego_demona":
      "ability:demonologia:przywolanie_wiekszego_demona",
    "school:demonologia:przyzwanie_poteznego_infernala":
      "ability:demonologia:przyzwanie_poteznego_infernala",
    "school:demonologia:rytual_komunikacji_z_wirujaca_otchlania":
      "ability:demonologia:rytual_komunikacji_z_wirujaca_otchlania",
    "school:demonologia:wybuchowa_imp_reza":
      "ability:demonologia:wybuchowa_imp_reza",
    "school:dyscyplina:blogoslawiona_gorliwosc":
      "ability:dyscyplina:blogoslawiona_gorliwosc",
    "school:dyscyplina:duchowe_przewodzenie":
      "ability:dyscyplina:duchowe_przewodzenie",
    "school:dyscyplina:dyscyplina_podstawy_korzystania_z_rozdzek_i_kosturow":
      "ability:dyscyplina:podstawy_korzystania_z_rozdzek_i_kosturow",
    "school:dyscyplina:dyscyplina_samodyscyplina":
      "ability:dyscyplina:samodyscyplina",
    "school:dyscyplina:kontrola_nad_soba":
      "ability:dyscyplina:kontrola_nad_soba",
    "school:dyscyplina:krzyz_plomieni": "ability:dyscyplina:krzyz_plomieni",
    "school:dyscyplina:odnowienie": "ability:dyscyplina:odnowienie",
    "school:dyscyplina:pokuta": "ability:dyscyplina:pokuta",
    "school:dyscyplina:sila_ducha": "ability:dyscyplina:sila_ducha",
    "school:dyscyplina:slowo_mocy_bariera":
      "ability:dyscyplina:slowo_mocy_bariera",
    "school:dyscyplina:slowo_mocy_hart": "ability:dyscyplina:slowo_mocy_hart",
    "school:dyscyplina:slowo_mocy_nagana":
      "ability:dyscyplina:slowo_mocy_nagana",
    "school:dyscyplina:slowo_mocy_tarcza":
      "ability:dyscyplina:slowo_mocy_tarcza",
    "school:dyscyplina:slowo_mocy_zapal": "ability:dyscyplina:slowo_mocy_zapal",
    "school:dyscyplina:umocnienie": "ability:dyscyplina:umocnienie",
    "school:dyscyplina:wieksza_pokuta": "ability:dyscyplina:wieksza_pokuta",
    "school:dyscyplina:zarzut": "ability:dyscyplina:zarzut",
    "school:dyscyplina:znak_pokutnika": "ability:dyscyplina:znak_pokutnika",
    "school:dzikosc:dzika_furia": "ability:dzikosc:dzika_furia",
    "school:dzikosc:dzika_regeneracja": "ability:dzikosc:dzika_regeneracja",
    "school:dzikosc:dziki_ryk": "ability:dzikosc:dziki_ryk",
    "school:dzikosc:dzikosc": "ability:dzikosc:dzikosc",
    "school:dzikosc:dzikosc_zamaszysty_cios": "ability:dzikosc:zamaszysty_cios",
    "school:dzikosc:forma_jelenia": "ability:dzikosc:forma_jelenia",
    "school:dzikosc:forma_kota": "ability:dzikosc:forma_kota",
    "school:dzikosc:forma_morsa": "ability:dzikosc:forma_morsa",
    "school:dzikosc:forma_niedzwiedzia": "ability:dzikosc:forma_niedzwiedzia",
    "school:dzikosc:forma_wrony": "ability:dzikosc:forma_wrony",
    "school:dzikosc:jednosc_z_natura": "ability:dzikosc:jednosc_z_natura",
    "school:dzikosc:mocarne_uderzenie": "ability:dzikosc:mocarne_uderzenie",
    "school:dzikosc:mowca_zwierzat": "ability:dzikosc:mowca_zwierzat",
    "school:dzikosc:pazur": "ability:dzikosc:pazur",
    "school:dzikosc:prowokujacy_ryk": "ability:dzikosc:prowokujacy_ryk",
    "school:dzikosc:tarcza_zywej_kory": "ability:dzikosc:tarcza_zywej_kory",
    "school:dzikosc:wejscie_w_cienie": "ability:dzikosc:wejscie_w_cienie",
    "school:dzikosc:zelaznokora_skora": "ability:dzikosc:zelaznokora_skora",
    "school:dzikosc:znak_klow_i_pazurow": "ability:dzikosc:znak_klow_i_pazurow",
    "school:fortyfikacja:barykada_kuloodporna":
      "ability:fortyfikacja:barykada_kuloodporna",
    "school:fortyfikacja:cios_techniczny":
      "ability:fortyfikacja:cios_techniczny",
    "school:fortyfikacja:ekspertyza_obrony":
      "ability:fortyfikacja:ekspertyza_obrony",
    "school:fortyfikacja:ekspertyza_w_tworzeniu_barykad":
      "ability:fortyfikacja:ekspertyza_w_tworzeniu_barykad",
    "school:fortyfikacja:energia_w_defensywie":
      "ability:fortyfikacja:energia_w_defensywie",
    "school:fortyfikacja:generacja_pedu": "ability:fortyfikacja:generacja_pedu",
    "school:fortyfikacja:mechanizm_stacja_fortyfikacji":
      "ability:fortyfikacja:mechanizm_stacja_fortyfikacji",
    "school:fortyfikacja:podstawy_obrony":
      "ability:fortyfikacja:podstawy_obrony",
    "school:fortyfikacja:pole_prowokujace":
      "ability:fortyfikacja:pole_prowokujace",
    "school:fortyfikacja:projekt_mech_plecak":
      "ability:fortyfikacja:projekt_mech_plecak",
    "school:fortyfikacja:przelamanie_defensywy":
      "ability:fortyfikacja:przelamanie_defensywy",
    "school:fortyfikacja:technologia_opancerzenia":
      "ability:fortyfikacja:technologia_opancerzenia",
    "school:fortyfikacja:tryby_generatora_personalnego":
      "ability:fortyfikacja:tryby_generatora_personalnego",
    "school:fortyfikacja:uderzenie_pneumatyczne":
      "ability:fortyfikacja:uderzenie_pneumatyczne",
    "school:fortyfikacja:ufortyfikowane_stacje":
      "ability:fortyfikacja:ufortyfikowane_stacje",
    "school:fortyfikacja:wojna_okopowa": "ability:fortyfikacja:wojna_okopowa",
    "school:fortyfikacja:zasieki": "ability:fortyfikacja:zasieki",
    "school:furia:demoralizujacy_okrzyk": "ability:furia:demoralizujacy_okrzyk",
    "school:furia:furia_gniew": "ability:furia:gniew",
    "school:furia:furia_walka_oburacz": "ability:furia:walka_oburacz",
    "school:furia:gniewne_uderzenia": "ability:furia:gniewne_uderzenia",
    "school:furia:grad_ciosow": "ability:furia:grad_ciosow",
    "school:furia:krwawy_szal": "ability:furia:krwawy_szal",
    "school:furia:kulturystyka": "ability:furia:kulturystyka",
    "school:furia:masywne_ciecie": "ability:orez:masywne_ciecie",
    "school:furia:podwojna_satysfakcja": "ability:furia:podwojna_satysfakcja",
    "school:furia:pragnienie_juchy": "ability:furia:pragnienie_juchy",
    "school:furia:pragnienie_zmiazdzenia":
      "ability:furia:pragnienie_zmiazdzenia",
    "school:furia:rozplatanie": "ability:furia:rozplatanie",
    "school:furia:stan_berserkera": "ability:furia:stan_berserkera",
    "school:furia:szal_zemsty": "ability:furia:szal_zemsty",
    "school:furia:ulepszony_stan_berserkera":
      "ability:furia:ulepszony_stan_berserkera",
    "school:furia:uscisk_giganta": "ability:furia:uscisk_giganta",
    "school:furia:wielocios": "ability:furia:wielocios",
    "school:gorzelnik:antalek": "ability:gorzelnik:antalek",
    "school:gorzelnik:bycze_zycie": "ability:gorzelnik:bycze_zycie",
    "school:gorzelnik:cios_gasimy_swiatlo":
      "ability:gorzelnik:cios_gasimy_swiatlo",
    "school:gorzelnik:czysty_umysl_brak_zmartwien":
      "ability:gorzelnik:czysty_umysl_brak_zmartwien",
    "school:gorzelnik:dar_byka": "ability:gorzelnik:dar_byka",
    "school:gorzelnik:dlugi_zasieg": "ability:gorzelnik:dlugi_zasieg",
    "school:gorzelnik:lotnik_na_podwojnym_gazie":
      "ability:gorzelnik:lotnik_na_podwojnym_gazie",
    "school:gorzelnik:mityczna_glowa": "ability:gorzelnik:mityczna_glowa",
    "school:gorzelnik:napojenie": "ability:gorzelnik:napojenie",
    "school:gorzelnik:nie_odplywamy": "ability:gorzelnik:nie_odplywamy",
    "school:gorzelnik:niekonczacy_sie_antalek":
      "ability:gorzelnik:niekonczacy_sie_antalek",
    "school:gorzelnik:obrot_na_druga_nozke":
      "ability:gorzelnik:obrot_na_druga_nozke",
    "school:gorzelnik:ognisty_oddech": "ability:gorzelnik:ognisty_oddech",
    "school:gorzelnik:oplucie_gorzalka": "ability:gorzelnik:oplucie_gorzalka",
    "school:gorzelnik:przeskok": "ability:gorzelnik:przeskok",
    "school:gorzelnik:rownowaga_gorzelnika":
      "ability:gorzelnik:rownowaga_gorzelnika",
    "school:gorzelnik:statuetka_czarnego_wolu":
      "ability:gorzelnik:statuetka_czarnego_wolu",
    "school:gorzelnik:styl_pijanego_mistrza":
      "ability:gorzelnik:styl_pijanego_mistrza",
    "school:gorzelnik:szybki_lyk": "ability:gorzelnik:szybki_lyk",
    "school:gorzelnik:trzep_przez_leb": "ability:gorzelnik:trzep_przez_leb",
    "school:gorzelnik:uzdrawiajacy_eliksir":
      "ability:gorzelnik:uzdrawiajacy_eliksir",
    "school:harmonia_zywiolow:blaganie_do_zywiolow":
      "ability:harmonia_zywiolow:blaganie_do_zywiolow",
    "school:harmonia_zywiolow:duch_przodkow":
      "ability:harmonia_zywiolow:duch_przodkow",
    "school:harmonia_zywiolow:duch_wilka":
      "ability:harmonia_zywiolow:duch_wilka",
    "school:harmonia_zywiolow:harmonia_zywiolow_przywolanie_zywiolaka":
      "ability:harmonia_zywiolow:przywolanie_zywiolaka",
    "school:harmonia_zywiolow:harmonia_zywiolow_zaklinanie":
      "ability:harmonia_zywiolow:zaklinanie",
    "school:harmonia_zywiolow:harmonia_zywiolow_zasoby_rytualne":
      "ability:harmonia_zywiolow:zasoby_rytualne",
    "school:harmonia_zywiolow:moc_duchow":
      "ability:harmonia_zywiolow:moc_duchow",
    "school:harmonia_zywiolow:moc_i_sila":
      "ability:harmonia_zywiolow:moc_i_sila",
    "school:harmonia_zywiolow:orez_zywiolow":
      "ability:harmonia_zywiolow:orez_zywiolow",
    "school:harmonia_zywiolow:pierwotne_wyladowanie":
      "ability:harmonia_zywiolow:pierwotne_wyladowanie",
    "school:harmonia_zywiolow:piesn_zywiolow":
      "ability:harmonia_zywiolow:piesn_zywiolow",
    "school:harmonia_zywiolow:pocisk_zywiolow":
      "ability:harmonia_zywiolow:pocisk_zywiolow",
    "school:harmonia_zywiolow:prowokujaca_oslona":
      "ability:harmonia_zywiolow:prowokujaca_oslona",
    "school:harmonia_zywiolow:rytual_komunikacji":
      "ability:harmonia_zywiolow:rytual_komunikacji",
    "school:harmonia_zywiolow:totemiczna_synergia":
      "ability:harmonia_zywiolow:totemiczna_synergia",
    "school:harmonia_zywiolow:zly_urok": "ability:harmonia_zywiolow:zly_urok",
    "school:harmonia_zywiolow:znak_zywiolow":
      "ability:harmonia_zywiolow:znak_zywiolow",
    "school:inzynieria_ogolna:ekspercka_naprawa_metalu":
      "ability:inzynieria_ogolna:ekspercka_naprawa_metalu",
    "school:inzynieria_ogolna:mecha_zwierzak":
      "ability:inzynieria_ogolna:mecha_zwierzak",
    "school:inzynieria_ogolna:mistrz_recyklingu":
      "ability:inzynieria_ogolna:mistrz_recyklingu",
    "school:inzynieria_ogolna:naprawa_metalu":
      "ability:inzynieria_ogolna:naprawa_metalu",
    "school:inzynieria_ogolna:natychmiastowa_generacja_czesci":
      "ability:inzynieria_ogolna:natychmiastowa_generacja_czesci",
    "school:inzynieria_ogolna:podkrecenie_stacji":
      "ability:inzynieria_ogolna:podkrecenie_stacji",
    "school:inzynieria_ogolna:recykling_golemow":
      "ability:inzynieria_ogolna:recykling_golemow",
    "school:inzynieria_ogolna:wiekszy_zlom":
      "ability:inzynieria_ogolna:wiekszy_zlom",
    "school:inzynieria_ogolna:zaawansowana_robotyka":
      "ability:inzynieria_ogolna:zaawansowana_robotyka",
    "school:inzynieria_ogolna:zawodowy_inzynier":
      "ability:inzynieria_ogolna:zawodowy_inzynier",
    "school:inzynieria_ogolna:zlom": "ability:inzynieria_ogolna:zlom",
    "school:ksiega_dominacji:krytyk_wewnetrzny":
      "ability:ksiega_dominacji:krytyk_wewnetrzny",
    "school:ksiega_dominacji:kryzys_egzystencjalny":
      "ability:ksiega_dominacji:kryzys_egzystencjalny",
    "school:ksiega_dominacji:manipulacja_podswiadomoscia":
      "ability:ksiega_dominacji:manipulacja_podswiadomoscia",
    "school:ksiega_dominacji:mentalne_wyzwolenie":
      "ability:ksiega_dominacji:mentalne_wyzwolenie",
    "school:ksiega_dominacji:nadciagajaca_zaglada":
      "ability:ksiega_dominacji:nadciagajaca_zaglada",
    "school:ksiega_dominacji:natarcie_umyslu":
      "ability:ksiega_dominacji:natarcie_umyslu",
    "school:ksiega_dominacji:okropne_urojenie":
      "ability:ksiega_dominacji:okropne_urojenie",
    "school:ksiega_dominacji:psychiczny_atak":
      "ability:ksiega_dominacji:psychiczny_atak",
    "school:ksiega_dominacji:smierc_ego": "ability:ksiega_dominacji:smierc_ego",
    "school:ksiega_dominacji:wsparcie_mentalne":
      "ability:ksiega_dominacji:wsparcie_mentalne",
    "school:ksiega_dominacji:zamglenie_umyslu":
      "ability:ksiega_dominacji:zamglenie_umyslu",
    "school:ksiega_harpunnika:furia_pogromcy":
      "ability:ksiega_harpunnika:furia_pogromcy",
    "school:ksiega_harpunnika:harpun_i_tarcza":
      "ability:ksiega_harpunnika:harpun_i_tarcza",
    "school:ksiega_harpunnika:mistrzowski_rzut":
      "ability:ksiega_harpunnika:mistrzowski_rzut",
    "school:ksiega_harpunnika:poskromienie_wroga":
      "ability:ksiega_harpunnika:poskromienie_wroga",
    "school:ksiega_harpunnika:rzut_harpunem":
      "ability:ksiega_harpunnika:rzut_harpunem",
    "school:ksiega_harpunnika:zasoby_morz":
      "ability:ksiega_harpunnika:zasoby_morz",
    "school:ksiega_kosmosu:kolapsar": "ability:ksiega_kosmosu:kolapsar",
    "school:ksiega_kosmosu:manipulacja_energia_prozni":
      "ability:ksiega_kosmosu:manipulacja_energia_prozni",
    "school:ksiega_kosmosu:plaszcz_mglawicy":
      "ability:ksiega_kosmosu:plaszcz_mglawicy",
    "school:ksiega_kosmosu:podroze_przez_wielka_ciemnosc_miedzy_swiatami":
      "ability:ksiega_kosmosu:podroze_przez_wielka_ciemnosc_miedzy_swiatami",
    "school:ksiega_kosmosu:supernowa": "ability:ksiega_kosmosu:supernowa",
    "school:ksiega_kosmosu:ucielesnienie_magii_tajemnej":
      "ability:ksiega_kosmosu:ucielesnienie_magii_tajemnej",
    "school:ksiega_kosmosu:wywyzszenie_konstelara":
      "ability:ksiega_kosmosu:wywyzszenie_konstelara",
    "school:ksiega_krwi:choroba_hemolityczna":
      "ability:ksiega_krwi:choroba_hemolityczna",
    "school:ksiega_krwi:desperacka_regeneracja":
      "ability:ksiega_krwi:desperacka_regeneracja",
    "school:ksiega_krwi:infekcja": "ability:ksiega_krwi:infekcja",
    "school:ksiega_krwi:krwawa_forma": "ability:ksiega_krwi:krwawa_forma",
    "school:ksiega_krwi:krwawa_schizma": "ability:ksiega_krwi:krwawa_schizma",
    "school:ksiega_krwi:krwawe_duchy": "ability:ksiega_krwi:krwawe_duchy",
    "school:ksiega_krwi:krwawe_ozywienie":
      "ability:ksiega_krwi:krwawe_ozywienie",
    "school:ksiega_krwi:krwawe_zwierciadlo":
      "ability:ksiega_krwi:krwawe_zwierciadlo",
    "school:ksiega_krwi:krwawy_fetysz": "ability:ksiega_krwi:krwawy_fetysz",
    "school:ksiega_krwi:krwawy_strumien": "ability:ksiega_krwi:krwawy_strumien",
    "school:ksiega_krwi:nova_krwi": "ability:ksiega_krwi:nova_krwi",
    "school:ksiega_krwi:orez_rytualny_pralata":
      "ability:ksiega_krwi:orez_rytualny_pralata",
    "school:ksiega_krwi:pocisk_krwi": "ability:ksiega_krwi:pocisk_krwi",
    "school:ksiega_krwi:sciezka_krwawych_bostw":
      "ability:ksiega_krwi:sciezka_krwawych_bostw",
    "school:ksiega_krwi:slowo_krwi_karmazynowa_oslona":
      "ability:ksiega_krwi:slowo_krwi_karmazynowa_oslona",
    "school:ksiega_krwi:slowo_krwi_karmazynowa_zaraza":
      "ability:ksiega_krwi:slowo_krwi_karmazynowa_zaraza",
    "school:ksiega_krwi:slowo_krwi_rowna_wymiana":
      "ability:ksiega_krwi:slowo_krwi_rowna_wymiana",
    "school:ksiega_krwi:zlodziej_mojo": "ability:ksiega_krwi:zlodziej_mojo",
    "school:ksiega_magii_chaosu:aura_plomieni":
      "ability:ksiega_magii_chaosu:aura_plomieni",
    "school:ksiega_magii_chaosu:ciecia_chaosu":
      "ability:ksiega_magii_chaosu:ciecia_chaosu",
    "school:ksiega_magii_chaosu:demoniczny_ped":
      "ability:ksiega_magii_chaosu:demoniczny_ped",
    "school:ksiega_magii_chaosu:demoniczny_skok":
      "ability:ksiega_magii_chaosu:demoniczny_skok",
    "school:ksiega_magii_chaosu:esencja_demona":
      "ability:ksiega_magii_chaosu:esencja_demona",
    "school:ksiega_magii_chaosu:klatwa_slabosci":
      "ability:ksiega_magii_chaosu:klatwa_slabosci",
    "school:ksiega_magii_chaosu:ksiega_magii_chaosu_walka_oburacz":
      "ability:ksiega_magii_chaosu:walka_oburacz",
    "school:ksiega_magii_chaosu:mrok_z_wnetrza":
      "ability:ksiega_magii_chaosu:mrok_z_wnetrza",
    "school:ksiega_magii_chaosu:nova_spaczenia":
      "ability:ksiega_magii_chaosu:nova_spaczenia",
    "school:ksiega_magii_chaosu:ostrza_wyrzeczen":
      "ability:ksiega_magii_chaosu:ostrza_wyrzeczen",
    "school:ksiega_magii_chaosu:ostrzal_spaczonej_magii":
      "ability:ksiega_magii_chaosu:ostrzal_spaczonej_magii",
    "school:ksiega_magii_chaosu:promien_zaglady":
      "ability:ksiega_magii_chaosu:promien_zaglady",
    "school:ksiega_magii_chaosu:serce_demona":
      "ability:ksiega_magii_chaosu:serce_demona",
    "school:ksiega_magii_chaosu:slad_duszy":
      "ability:ksiega_magii_chaosu:slad_duszy",
    "school:ksiega_magii_chaosu:szarza_nienawisci":
      "ability:ksiega_magii_chaosu:szarza_nienawisci",
    "school:ksiega_magii_chaosu:wieczne_lowy":
      "ability:ksiega_magii_chaosu:wieczne_lowy",
    "school:ksiega_magii_chaosu:wola_lamiaca_przeznaczenie":
      "ability:ksiega_magii_chaosu:wola_lamiaca_przeznaczenie",
    "school:ksiega_magii_chaosu:wypalone_oczy":
      "ability:ksiega_magii_chaosu:wypalone_oczy",
    "school:ksiega_magii_chaosu:wzmocnienie_postrzegania":
      "ability:ksiega_magii_chaosu:wzmocnienie_postrzegania",
    "school:ksiega_manewrow_jezdzieckich:cwal":
      "ability:ksiega_manewrow_jezdzieckich:cwal",
    "school:ksiega_manewrow_jezdzieckich:galop":
      "ability:ksiega_manewrow_jezdzieckich:galop",
    "school:ksiega_manewrow_jezdzieckich:jezdziecka_koordynacja":
      "ability:ksiega_manewrow_jezdzieckich:jezdziecka_koordynacja",
    "school:ksiega_manewrow_jezdzieckich:jezdziecki_unik":
      "ability:ksiega_manewrow_jezdzieckich:jezdziecki_unik",
    "school:ksiega_manewrow_jezdzieckich:klus":
      "ability:ksiega_manewrow_jezdzieckich:klus",
    "school:ksiega_manewrow_jezdzieckich:pelne_oddanie":
      "ability:ksiega_manewrow_jezdzieckich:pelne_oddanie",
    "school:ksiega_manewrow_jezdzieckich:skok_przez_gnoma":
      "ability:ksiega_manewrow_jezdzieckich:skok_przez_gnoma",
    "school:ksiega_manewrow_jezdzieckich:swoboda_w_siodle":
      "ability:ksiega_manewrow_jezdzieckich:swoboda_w_siodle",
    "school:ksiega_manewrow_jezdzieckich:wiernosc":
      "ability:ksiega_manewrow_jezdzieckich:wiernosc",
    "school:ksiega_manewrow_jezdzieckich:zaufanie":
      "ability:ksiega_manewrow_jezdzieckich:zaufanie",
    "school:ksiega_mocy_tajemnych:blysk": "ability:ksiega_mocy_tajemnych:blysk",
    "school:ksiega_mocy_tajemnych:ciasteczka_magiczne":
      "ability:ksiega_mocy_tajemnych:ciasteczka_magiczne",
    "school:ksiega_mocy_tajemnych:ewokacja":
      "ability:ksiega_mocy_tajemnych:ewokacja",
    "school:ksiega_mocy_tajemnych:ksiega_mocy_tajemnych_podstawy_korzystania_z_rozdzek_i_kosturow":
      "ability:ksiega_mocy_tajemnych:podstawy_korzystania_z_rozdzek_i_kosturow",
    "school:ksiega_mocy_tajemnych:mistrzostwo_energii":
      "ability:ksiega_mocy_tajemnych:mistrzostwo_energii",
    "school:ksiega_mocy_tajemnych:oslona_mocy_tajemnych":
      "ability:ksiega_mocy_tajemnych:oslona_mocy_tajemnych",
    "school:ksiega_mocy_tajemnych:polimorfia":
      "ability:ksiega_mocy_tajemnych:polimorfia",
    "school:ksiega_mocy_tajemnych:portal":
      "ability:ksiega_mocy_tajemnych:portal",
    "school:ksiega_mocy_tajemnych:pryzmat_arkanum":
      "ability:ksiega_mocy_tajemnych:pryzmat_arkanum",
    "school:ksiega_mocy_tajemnych:przyspieszenie_fazowe":
      "ability:ksiega_mocy_tajemnych:przyspieszenie_fazowe",
    "school:ksiega_mocy_tajemnych:skupienie_magii":
      "ability:ksiega_mocy_tajemnych:skupienie_magii",
    "school:ksiega_mocy_tajemnych:tajemna_eksplozja":
      "ability:ksiega_mocy_tajemnych:tajemna_eksplozja",
    "school:ksiega_mocy_tajemnych:tajemne_mistrzostwo":
      "ability:ksiega_mocy_tajemnych:tajemne_mistrzostwo",
    "school:ksiega_mocy_tajemnych:tajemne_pociski":
      "ability:ksiega_mocy_tajemnych:tajemne_pociski",
    "school:ksiega_mocy_tajemnych:tajemny_wybuch":
      "ability:ksiega_mocy_tajemnych:tajemny_wybuch",
    "school:ksiega_mocy_tajemnych:teleportacja":
      "ability:ksiega_mocy_tajemnych:teleportacja",
    "school:ksiega_mocy_tajemnych:wieksze_tajemne_pociski":
      "ability:ksiega_mocy_tajemnych:wieksze_tajemne_pociski",
    "school:ksiega_mocy_tajemnych:zaklecie_spowalniajace":
      "ability:ksiega_mocy_tajemnych:zaklecie_spowalniajace",
    "school:ksiega_mocy_tajemnych:zebranie_magii":
      "ability:ksiega_mocy_tajemnych:zebranie_magii",
    "school:ksiega_moczarow:bagienna_fala":
      "ability:ksiega_moczarow:bagienna_fala",
    "school:ksiega_moczarow:bagienna_wola_walki":
      "ability:ksiega_moczarow:bagienna_wola_walki",
    "school:ksiega_moczarow:bagienny_podmuch":
      "ability:ksiega_moczarow:bagienny_podmuch",
    "school:ksiega_moczarow:bagno_nie_traci":
      "ability:ksiega_moczarow:bagno_nie_traci",
    "school:ksiega_moczarow:blotnisty_gejzer":
      "ability:ksiega_moczarow:blotnisty_gejzer",
    "school:ksiega_moczarow:forma_krokoliszka":
      "ability:ksiega_moczarow:forma_krokoliszka",
    "school:ksiega_moczarow:forma_zaby": "ability:ksiega_moczarow:forma_zaby",
    "school:ksiega_moczarow:glebia_mulu": "ability:ksiega_moczarow:glebia_mulu",
    "school:ksiega_moczarow:kompost": "ability:ksiega_moczarow:kompost",
    "school:ksiega_moczarow:krew_orzezwia_moczary":
      "ability:ksiega_moczarow:krew_orzezwia_moczary",
    "school:ksiega_moczarow:krew_uzdrawia_moczary":
      "ability:ksiega_moczarow:krew_uzdrawia_moczary",
    "school:ksiega_moczarow:sila_stwora": "ability:ksiega_moczarow:sila_stwora",
    "school:ksiega_moczarow:totemy_duchow_natury":
      "ability:ksiega_moczarow:totemy_duchow_natury",
    "school:ksiega_moczarow:wiekszy_zwierzecy_totem":
      "ability:ksiega_moczarow:wiekszy_zwierzecy_totem",
    "school:ksiega_moczarow:witalnosc_moczarow":
      "ability:ksiega_moczarow:witalnosc_moczarow",
    "school:ksiega_mrozu:lodowa_kula": "ability:ksiega_mrozu:lodowa_kula",
    "school:ksiega_mrozu:lodowa_lanca": "ability:ksiega_mrozu:lodowa_lanca",
    "school:ksiega_mrozu:lodowa_tarcza": "ability:ksiega_mrozu:lodowa_tarcza",
    "school:ksiega_mrozu:lodowe_pociski": "ability:ksiega_mrozu:lodowe_pociski",
    "school:ksiega_mrozu:lodowe_sople": "ability:ksiega_mrozu:lodowe_sople",
    "school:ksiega_mrozu:lodowe_wlocznie":
      "ability:ksiega_mrozu:lodowe_wlocznie",
    "school:ksiega_mrozu:lodowy_blok": "ability:ksiega_mrozu:lodowy_blok",
    "school:ksiega_mrozu:lodowy_pocisk": "ability:ksiega_mrozu:lodowy_pocisk",
    "school:ksiega_mrozu:nova_mrozu": "ability:ksiega_mrozu:nova_mrozu",
    "school:ksiega_mrozu:pierscien_lodu": "ability:ksiega_mrozu:pierscien_lodu",
    "school:ksiega_mrozu:podmuch_zimna": "ability:ksiega_mrozu:podmuch_zimna",
    "school:ksiega_mrozu:rozbicie_zamrozenia":
      "ability:ksiega_mrozu:rozbicie_zamrozenia",
    "school:ksiega_mrozu:wzmocnione_spowolnienie":
      "ability:ksiega_mrozu:wzmocnione_spowolnienie",
    "school:ksiega_mrozu:zamarzniecie": "ability:ksiega_mrozu:zamarzniecie",
    "school:ksiega_mrozu:zamiec": "ability:ksiega_mrozu:zamiec",
    "school:ksiega_mrozu:zywiolak_mrozu": "ability:ksiega_mrozu:zywiolak_mrozu",
    "school:ksiega_ognia:deszcz_meteorow":
      "ability:ksiega_ognia:deszcz_meteorow",
    "school:ksiega_ognia:ksiega_ognia_ognista_tarcza":
      "ability:ksiega_ognia:ognista_tarcza",
    "school:ksiega_ognia:ksiega_ognia_ognisty_cios":
      "ability:ksiega_ognia:ognisty_cios",
    "school:ksiega_ognia:ksiega_ognia_runa_ognia":
      "ability:ksiega_ognia:runa_ognia",
    "school:ksiega_ognia:ksiega_ognia_spopielenie":
      "ability:ksiega_ognia:spopielenie",
    "school:ksiega_ognia:kula_ognia": "ability:ksiega_ognia:kula_ognia",
    "school:ksiega_ognia:nagrzewanie": "ability:ksiega_ognia:nagrzewanie",
    "school:ksiega_ognia:ogniste_pociski":
      "ability:ksiega_ognia:ogniste_pociski",
    "school:ksiega_ognia:ostrze_zywego_ognia":
      "ability:ksiega_ognia:ostrze_zywego_ognia",
    "school:ksiega_ognia:piromania": "ability:ksiega_ognia:piromania",
    "school:ksiega_ognia:pirowybuch": "ability:ksiega_ognia:pirowybuch",
    "school:ksiega_ognia:plomien_feniksa":
      "ability:ksiega_ognia:plomien_feniksa",
    "school:ksiega_ognia:plomienne_ostrze":
      "ability:ksiega_ognia:plomienne_ostrze",
    "school:ksiega_ognia:podpalenie": "ability:ksiega_ognia:podpalenie",
    "school:ksiega_ognia:przyzwanie_feniksa":
      "ability:ksiega_ognia:przyzwanie_feniksa",
    "school:ksiega_ognia:uderzenie_plomieni":
      "ability:ksiega_ognia:uderzenie_plomieni",
    "school:ksiega_ognia:wypalenie_rany": "ability:ksiega_ognia:wypalenie_rany",
    "school:ksiega_paktow:duchowe_transakcje":
      "ability:ksiega_paktow:duchowe_transakcje",
    "school:ksiega_paktow:obrot_kruczkow_prawnych":
      "ability:ksiega_paktow:obrot_kruczkow_prawnych",
    "school:ksiega_paktow:umowa_mniejszy_usmiech_losu":
      "ability:ksiega_paktow:umowa_mniejszy_usmiech_losu",
    "school:ksiega_paktow:umowa_nieczysta_tarcza":
      "ability:ksiega_paktow:umowa_nieczysta_tarcza",
    "school:ksiega_paktow:umowa_nieodparty_czar":
      "ability:ksiega_paktow:umowa_nieodparty_czar",
    "school:ksiega_paktow:umowa_nieskrepowanie":
      "ability:ksiega_paktow:umowa_nieskrepowanie",
    "school:ksiega_paktow:umowa_obietnica_mniejszej_ochrony":
      "ability:ksiega_paktow:umowa_obietnica_mniejszej_ochrony",
    "school:ksiega_paktow:umowa_ochrona_osobista":
      "ability:ksiega_paktow:umowa_ochrona_osobista",
    "school:ksiega_paktow:umowa_pomniejsza_zmiana_wygladu":
      "ability:ksiega_paktow:umowa_pomniejsza_zmiana_wygladu",
    "school:ksiega_paktow:umowa_pomniejsze_wsparcie_fortuny":
      "ability:ksiega_paktow:umowa_pomniejsze_wsparcie_fortuny",
    "school:ksiega_paktow:umowa_zmiana_wygladu":
      "ability:ksiega_paktow:umowa_zmiana_wygladu",
    "school:ksiega_pojedynkow:bron_na_kazda_okazje":
      "ability:ksiega_pojedynkow:bron_na_kazda_okazje",
    "school:ksiega_pojedynkow:cios_w_gardlo":
      "ability:ksiega_pojedynkow:cios_w_gardlo",
    "school:ksiega_pojedynkow:ekspercka_walka_oburacz":
      "ability:ksiega_pojedynkow:ekspercka_walka_oburacz",
    "school:ksiega_pojedynkow:finta": "ability:ksiega_pojedynkow:finta",
    "school:ksiega_pojedynkow:ksiega_pojedynkow_samodyscyplina":
      "ability:ksiega_pojedynkow:samodyscyplina",
    "school:ksiega_pojedynkow:ksiega_pojedynkow_walka_oburacz":
      "ability:ksiega_pojedynkow:walka_oburacz",
    "school:ksiega_pojedynkow:ksiega_pojedynkow_zamaszysty_cios":
      "ability:ksiega_pojedynkow:zamaszyste_uderzenie",
    "school:ksiega_pojedynkow:natarcie": "ability:ksiega_pojedynkow:natarcie",
    "school:ksiega_pojedynkow:pozycja_bojowa":
      "ability:ksiega_pojedynkow:pozycja_bojowa",
    "school:ksiega_pojedynkow:pozycja_obronna":
      "ability:ksiega_pojedynkow:pozycja_obronna",
    "school:ksiega_pojedynkow:rytm_walki":
      "ability:ksiega_pojedynkow:rytm_walki",
    "school:ksiega_pojedynkow:temperament":
      "ability:ksiega_pojedynkow:temperament",
    "school:ksiega_pojedynkow:w_slaby_punkt":
      "ability:ksiega_pojedynkow:w_slaby_punkt",
    "school:ksiega_pojedynkow:walecznosc":
      "ability:ksiega_pojedynkow:walecznosc",
    "school:ksiega_pojedynkow:wytracenie_z_rownowagi":
      "ability:ksiega_pojedynkow:wytracenie_z_rownowagi",
    "school:ksiega_tarczownika:defensywne_nastawienie":
      "ability:ksiega_tarczownika:defensywne_nastawienie",
    "school:ksiega_tarczownika:fala_pokoju":
      "ability:ksiega_tarczownika:fala_pokoju",
    "school:ksiega_tarczownika:krytyczna_obrona":
      "ability:ksiega_tarczownika:krytyczna_obrona",
    "school:ksiega_tarczownika:ksiega_tarczownika_ognista_tarcza":
      "ability:ksiega_tarczownika:ognista_tarcza",
    "school:ksiega_tarczownika:niegodziwe_narzedzia_dwie_tarcze_sprawiedliwosci":
      "ability:ksiega_tarczownika:niegodziwe_narzedzia_dwie_tarcze_sprawiedliwosci",
    "school:ksiega_tarczownika:niegodziwe_narzedzia_wielka_tarcza_opieki":
      "ability:ksiega_tarczownika:niegodziwe_narzedzia_wielka_tarcza_opieki",
    "school:ksiega_tarczownika:powidok_potegi":
      "ability:ksiega_tarczownika:powidok_potegi",
    "school:ksiega_tarczownika:przekazanie_ochrony":
      "ability:ksiega_tarczownika:przekazanie_ochrony",
    "school:ksiega_tarczownika:przeplyw_mocy":
      "ability:ksiega_tarczownika:przeplyw_mocy",
    "school:ksiega_tarczownika:sciana_mocy":
      "ability:ksiega_tarczownika:sciana_mocy",
    "school:ksiega_tarczownika:sciezka_tarczy":
      "ability:ksiega_tarczownika:sciezka_tarczy",
    "school:ksiega_tarczownika:skrzydla_sprawiedliwosci":
      "ability:ksiega_tarczownika:skrzydla_sprawiedliwosci",
    "school:ksiega_tarczownika:swiatlo_pokory":
      "ability:ksiega_tarczownika:swiatlo_pokory",
    "school:ksiega_tarczownika:swietliste_polaczenie":
      "ability:ksiega_tarczownika:swietliste_polaczenie",
    "school:ksiega_tarczownika:swietliste_przechwycenie":
      "ability:ksiega_tarczownika:swietliste_przechwycenie",
    "school:ksiega_tarczownika:w_miejscu_ucisnionych":
      "ability:ksiega_tarczownika:w_miejscu_ucisnionych",
    "school:ksiega_tarczownika:wigor_tarczownika":
      "ability:ksiega_tarczownika:wigor_tarczownika",
    "school:ksiega_tarczownika:zakonczenie_konfliktu":
      "ability:ksiega_tarczownika:zakonczenie_konfliktu",
    "school:ksiega_technologii:majster": "ability:ksiega_technologii:majster",
    "school:ksiega_technologii:znawca_metali":
      "ability:ksiega_technologii:znawca_metali",
    "school:ksiega_zaklinania:ksiega_zaklinania_odczarowanie":
      "ability:ksiega_zaklinania:odczarowanie",
    "school:ksiega_zmierzchu:dziedzictwo_czarnego_imperium":
      "ability:ksiega_zmierzchu:dziedzictwo_czarnego_imperium",
    "school:ksiega_zmierzchu:granica_poczytalnosci":
      "ability:ksiega_zmierzchu:granica_poczytalnosci",
    "school:ksiega_zmierzchu:inkantacja_wezwania":
      "ability:ksiega_zmierzchu:inkantacja_wezwania",
    "school:ksiega_zmierzchu:krzyki_zywiolow":
      "ability:ksiega_zmierzchu:krzyki_zywiolow",
    "school:ksiega_zmierzchu:ksiega_zmierzchu_przywolanie_zywiolaka":
      "ability:ksiega_zmierzchu:przywolanie_zywiolaka",
    "school:ksiega_zmierzchu:ksiega_zmierzchu_zaklinanie":
      "ability:ksiega_zmierzchu:zaklinanie",
    "school:ksiega_zmierzchu:ksiega_zmierzchu_zasoby_rytualne":
      "ability:ksiega_zmierzchu:zasoby_rytualne",
    "school:ksiega_zmierzchu:nagiecie_woli_zywiolow":
      "ability:ksiega_zmierzchu:nagiecie_woli_zywiolow",
    "school:ksiega_zmierzchu:przywolanie_furiata":
      "ability:ksiega_zmierzchu:przywolanie_furiata",
    "school:ksiega_zmierzchu:wypietrzenie":
      "ability:ksiega_zmierzchu:wypietrzenie",
    "school:ksiega_zmierzchu:wyzwolone_zywiolaki":
      "ability:ksiega_zmierzchu:wyzwolone_zywiolaki",
    "school:ksiega_zmierzchu:znak_czarnego_imperium":
      "ability:ksiega_zmierzchu:znak_czarnego_imperium",
    "school:magia_uniwersalna:iluzja": "ability:magia_uniwersalna:iluzja",
    "school:magia_uniwersalna:lewitacja": "ability:magia_uniwersalna:lewitacja",
    "school:magia_uniwersalna:magia_uniwersalna_kontrola_plomieni":
      "ability:magia_uniwersalna:kontrola_plomieni",
    "school:magia_uniwersalna:magia_uniwersalna_kontrola_wiatru":
      "ability:magia_uniwersalna:kontrola_wiatru",
    "school:magia_uniwersalna:magia_uniwersalna_kontrola_wody":
      "ability:magia_uniwersalna:kontrola_wody",
    "school:magia_uniwersalna:magia_uniwersalna_swietlik":
      "ability:magia_uniwersalna:swietlik",
    "school:magia_uniwersalna:magia_uniwersalna_zaklinanie":
      "ability:magia_uniwersalna:zaklinanie",
    "school:magia_uniwersalna:naprawa": "ability:magia_uniwersalna:naprawa",
    "school:magia_uniwersalna:plecak_bez_dna":
      "ability:magia_uniwersalna:plecak_bez_dna",
    "school:magia_uniwersalna:rozproszenie":
      "ability:magia_uniwersalna:rozproszenie",
    "school:magia_uniwersalna:specjalizacja_w_iluzjach":
      "ability:magia_uniwersalna:specjalizacja_w_iluzjach",
    "school:magia_uniwersalna:telekineza":
      "ability:magia_uniwersalna:telekineza",
    "school:magia_uniwersalna:ukazanie_mysli":
      "ability:magia_uniwersalna:ukazanie_mysli",
    "school:magia_uniwersalna:utworzenie_krysztalow_komunikacji":
      "ability:magia_uniwersalna:utworzenie_krysztalow_komunikacji",
    "school:magia_uniwersalna:utworzenie_krysztalu_many":
      "ability:magia_uniwersalna:utworzenie_krysztalu_many",
    "school:magia_uniwersalna:wyczarowanie_jedzenia":
      "ability:magia_uniwersalna:wyczarowanie_jedzenia",
    "school:magia_uniwersalna:wyczarowanie_napoju":
      "ability:magia_uniwersalna:wyczarowanie_napoju",
    "school:mistrzostwo_cieni:cienista_dlon":
      "ability:mistrzostwo_cieni:cienista_dlon",
    "school:mistrzostwo_cieni:cieniste_rozprucie":
      "ability:mistrzostwo_cieni:cieniste_rozprucie",
    "school:mistrzostwo_cieni:cios_w_plecy":
      "ability:mistrzostwo_cieni:cios_w_plecy",
    "school:mistrzostwo_cieni:gwiazdy_cieni":
      "ability:mistrzostwo_cieni:gwiazdy_cieni",
    "school:mistrzostwo_cieni:kolekcjoner_kosci":
      "ability:mistrzostwo_cieni:kolekcjoner_kosci",
    "school:mistrzostwo_cieni:kombinacja":
      "ability:mistrzostwo_cieni:kombinacja",
    "school:mistrzostwo_cieni:kradziez_cienia":
      "ability:mistrzostwo_cieni:kradziez_cienia",
    "school:mistrzostwo_cieni:mistrzostwo_cieni_oczy_ciemnosci":
      "ability:mistrzostwo_cieni:oczy_ciemnosci",
    "school:mistrzostwo_cieni:mroczne_serce":
      "ability:mistrzostwo_cieni:mroczne_serce",
    "school:mistrzostwo_cieni:ostrze_nocy":
      "ability:mistrzostwo_cieni:ostrze_nocy",
    "school:mistrzostwo_cieni:przejscie_przez_cienie":
      "ability:mistrzostwo_cieni:przejscie_przez_cienie",
    "school:mistrzostwo_cieni:smierc_z_wysoka": "ability:walka:smierc_z_wysoka",
    "school:mistrzostwo_cieni:szybki_i_ciemny":
      "ability:mistrzostwo_cieni:szybki_i_ciemny",
    "school:mistrzostwo_cieni:taniec_cieni":
      "ability:mistrzostwo_cieni:taniec_cieni",
    "school:mistrzostwo_cieni:wachlarz_ostrzy":
      "ability:mistrzostwo_cieni:wachlarz_ostrzy",
    "school:mistrzostwo_cieni:wachlarz_zatrutych_ostrzy":
      "ability:zabojstwo:wachlarz_zatrutych_ostrzy",
    "school:mistrzostwo_cieni:zabojcza_kombinacja":
      "ability:mistrzostwo_cieni:zabojcza_kombinacja",
    "school:mistrzostwo_cieni:zabojczy_wir": "ability:walka:zabojczy_wir",
    "school:mistrzostwo_cieni:zlowieszczy_cios":
      "ability:mistrzostwo_cieni:zlowieszczy_cios",
    "school:mistrzostwo_cieni:znak_zniwiarza":
      "ability:mistrzostwo_cieni:znak_zniwiarza",
    "school:mistrzostwo_cieni:znikniecie":
      "ability:mistrzostwo_cieni:znikniecie",
    "school:ochrona:blogoslawienstwo_wolnosci":
      "ability:ochrona:blogoslawienstwo_wolnosci",
    "school:ochrona:charyzmatyczna_osobowosc":
      "ability:ochrona:charyzmatyczna_osobowosc",
    "school:ochrona:dar_krolow": "ability:ochrona:dar_krolow",
    "school:ochrona:doskok": "ability:ochrona:doskok",
    "school:ochrona:konsekracja": "ability:ochrona:konsekracja",
    "school:ochrona:mlot_prawosci": "ability:ochrona:mlot_prawosci",
    "school:ochrona:modlitwa_obroncy": "ability:ochrona:modlitwa_obroncy",
    "school:ochrona:niezachwiana_wiara": "ability:ochrona:niezachwiana_wiara",
    "school:ochrona:niezachwiany_obronca":
      "ability:ochrona:niezachwiany_obronca",
    "school:ochrona:niezlamany_duch": "ability:ochrona:niezlamany_duch",
    "school:ochrona:obronca_ucisnionych": "ability:ochrona:obronca_ucisnionych",
    "school:ochrona:ochrona_podstawy_obrony": "ability:ochrona:podstawy_obrony",
    "school:ochrona:ochrona_przed_falszywymi_bogami":
      "ability:ochrona:ochrona_przed_falszywymi_bogami",
    "school:ochrona:przelamanie_ochrony": "ability:ochrona:przelamanie_ochrony",
    "school:ochrona:swiatlo_mnie_broni": "ability:ochrona:swiatlo_mnie_broni",
    "school:ochrona:swiety_cel_tyra": "ability:ochrona:swiety_cel_tyra",
    "school:ochrona:tarcza_swiatlosci": "ability:ochrona:tarcza_swiatlosci",
    "school:ochrona:ulepszona_tarcza_swiatlosci":
      "ability:ochrona:ulepszona_tarcza_swiatlosci",
    "school:ochrona:ustapienie_przed_prawda":
      "ability:ochrona:ustapienie_przed_prawda",
    "school:ochrona:uswiecony_grunt": "ability:ochrona:uswiecony_grunt",
    "school:ochrona:wieksza_modlitwa_obroncy":
      "ability:ochrona:wieksza_modlitwa_obroncy",
    "school:ochrona:wiekszy_dar_krolow": "ability:ochrona:wiekszy_dar_krolow",
    "school:odnowienie:cierniste_pociski":
      "ability:odnowienie:cierniste_pociski",
    "school:odnowienie:dar_dzikich_ostepow":
      "ability:odnowienie:dar_dzikich_ostepow",
    "school:odnowienie:dar_natury": "ability:odnowienie:dar_natury",
    "school:odnowienie:gwaltowny_wzrost": "ability:odnowienie:gwaltowny_wzrost",
    "school:odnowienie:krag_zycia": "ability:odnowienie:krag_zycia",
    "school:odnowienie:nasionka": "ability:odnowienie:nasionka",
    "school:odnowienie:nasycenie": "ability:odnowienie:nasycenie",
    "school:odnowienie:odnowienie_zycia": "ability:odnowienie:odnowienie_zycia",
    "school:odnowienie:omen_przejrzystosci":
      "ability:odnowienie:omen_przejrzystosci",
    "school:odnowienie:opieka_lasu": "ability:odnowienie:opieka_lasu",
    "school:odnowienie:oplatujace_korzenie":
      "ability:odnowienie:oplatujace_korzenie",
    "school:odnowienie:orzezwiajaca_moc_natury":
      "ability:odnowienie:orzezwiajaca_moc_natury",
    "school:odnowienie:orzezwienie": "ability:odnowienie:orzezwienie",
    "school:odnowienie:sadzonki": "ability:odnowienie:sadzonki",
    "school:odnowienie:strefa_korzeni": "ability:odnowienie:strefa_korzeni",
    "school:odnowienie:strefa_orzezwienia":
      "ability:odnowienie:strefa_orzezwienia",
    "school:odnowienie:ukojenie": "ability:odnowienie:ukojenie",
    "school:odnowienie:uzdrawiajacy_dotyk":
      "ability:odnowienie:uzdrawiajacy_dotyk",
    "school:odnowienie:zielone_usta": "ability:odnowienie:zielone_usta",
    "school:odnowienie:znak_natury": "ability:odnowienie:znak_natury",
    "school:odnowienie:zywe_korzenie": "ability:odnowienie:zywe_korzenie",
    "school:ogien:dar_sulfurona": "ability:ogien:dar_sulfurona",
    "school:ogien:emisariusz_ognia": "ability:ogien:emisariusz_ognia",
    "school:ogien:furia_krainy_ognia": "ability:ogien:furia_krainy_ognia",
    "school:ogien:nie_stoj_w_ogniu": "ability:ogien:nie_stoj_w_ogniu",
    "school:ogien:nova_magmy": "ability:ogien:nova_magmy",
    "school:ogien:ogien_kontrola_plomieni": "ability:ogien:kontrola_plomieni",
    "school:ogien:ogien_ognisty_cios": "ability:ogien:ognisty_cios",
    "school:ogien:ogien_runa_ognia": "ability:ogien:runa_ognia",
    "school:ogien:ogien_spopielenie": "ability:ogien:spopielenie",
    "school:ogien:ogniokol": "ability:ogien:ogniokol",
    "school:ogien:orez_ognistego_jezyka": "ability:ogien:orez_ognistego_jezyka",
    "school:ogien:plomienna_inwokacja": "ability:ogien:plomienna_inwokacja",
    "school:ogien:pocisk_ognia": "ability:ogien:pocisk_ognia",
    "school:ogien:pomniejszy_duch_ognia": "ability:ogien:pomniejszy_duch_ognia",
    "school:ogien:rozerwanie_magmy": "ability:ogien:rozerwanie_magmy",
    "school:ogien:totem_ognistego_jezyka":
      "ability:ogien:totem_ognistego_jezyka",
    "school:ogien:uderzenie_dzikich_plomieni":
      "ability:ogien:uderzenie_dzikich_plomieni",
    "school:ogien:wiecznie_plonaca_energia":
      "ability:ogien:wiecznie_plonaca_energia",
    "school:ogien:wulkan": "ability:ogien:wulkan",
    "school:orez:egzekucja": "ability:orez:egzekucja",
    "school:orez:heroiczny_cios": "ability:orez:heroiczny_cios",
    "school:orez:heroiczny_rzut": "ability:orez:heroiczny_rzut",
    "school:orez:heroiczny_skok": "ability:orez:heroiczny_skok",
    "school:orez:mistrz_pojedynkow": "ability:orez:mistrz_pojedynkow",
    "school:orez:nagla_smierc": "ability:orez:nagla_smierc",
    "school:orez:okrzyk_bitewny": "ability:orez:okrzyk_bitewny",
    "school:orez:orez_kontratak": "ability:orez:kontratak",
    "school:orez:orez_lamacz_mieczy": "ability:orez:lamacz_mieczy",
    "school:orez:pokonanie": "ability:orez:pokonanie",
    "school:orez:prawdziwa_szarza": "ability:orez:prawdziwa_szarza",
    "school:orez:stan_bitewny": "ability:orez:stan_bitewny",
    "school:orez:triumf": "ability:orez:triumf",
    "school:orez:ulepszony_stan_bitewny": "ability:orez:ulepszony_stan_bitewny",
    "school:orez:wir_ostrzy": "ability:orez:wir_ostrzy",
    "school:orez:wykorzystanie_slabosci": "ability:orez:wykorzystanie_slabosci",
    "school:orez:zabojczy_cios": "ability:orez:zabojczy_cios",
    "school:orez:zwycieski_zryw": "ability:orez:zwycieski_zryw",
    "school:pomsta:cios_krzyzowca": "ability:pomsta:cios_krzyzowca",
    "school:pomsta:egzorcysta": "ability:pomsta:egzorcysta",
    "school:pomsta:mlot_osadu": "ability:pomsta:mlot_osadu",
    "school:pomsta:moc_pomsty": "ability:pomsta:moc_pomsty",
    "school:pomsta:nawalnica_swiatla": "ability:pomsta:nawalnica_swiatla",
    "school:pomsta:niebianski_cel": "ability:pomsta:niebianski_cel",
    "school:pomsta:oko_za_oko": "ability:pomsta:oko_za_oko",
    "school:pomsta:orez_swiatlosci": "ability:pomsta:orez_swiatlosci",
    "school:pomsta:ostrze_sprawiedliwosci":
      "ability:pomsta:ostrze_sprawiedliwosci",
    "school:pomsta:piesc_sprawiedliwosci":
      "ability:pomsta:piesc_sprawiedliwosci",
    "school:pomsta:pomsta_kontratak": "ability:pomsta:kontratak",
    "school:pomsta:prawdziwy_krzyzowiec": "ability:pomsta:prawdziwy_krzyzowiec",
    "school:pomsta:przykladna_nagana": "ability:pomsta:przykladna_nagana",
    "school:pomsta:psalm_zemsty": "ability:pomsta:psalm_zemsty",
    "school:pomsta:swiete_porazenie": "ability:pomsta:swiete_porazenie",
    "school:pomsta:swiete_uderzenie": "ability:pomsta:swiete_uderzenie",
    "school:pomsta:uswiecony_gniew": "ability:pomsta:uswiecony_gniew",
    "school:pomsta:wierzchowiec_krzyzowca":
      "ability:pomsta:wierzchowiec_krzyzowca",
    "school:pomsta:zapal": "ability:pomsta:zapal",
    "school:powietrze:blyskawica": "ability:powietrze:blyskawica",
    "school:powietrze:burza_z_piorunami": "ability:powietrze:burza_z_piorunami",
    "school:powietrze:chodzenie_po_wietrze":
      "ability:powietrze:chodzenie_po_wietrze",
    "school:powietrze:dar_czterech_wiatrow":
      "ability:powietrze:dar_czterech_wiatrow",
    "school:powietrze:furia_burzy": "ability:powietrze:furia_burzy",
    "school:powietrze:furia_wichru": "ability:powietrze:furia_wichru",
    "school:powietrze:gniew_czterech_wiatrow":
      "ability:powietrze:gniew_czterech_wiatrow",
    "school:powietrze:grom": "ability:powietrze:grom",
    "school:powietrze:lancuch_blyskawic": "ability:powietrze:lancuch_blyskawic",
    "school:powietrze:natarcie_burzy": "ability:powietrze:natarcie_burzy",
    "school:powietrze:ped_wiatru": "ability:powietrze:ped_wiatru",
    "school:powietrze:pocisk_blyskawic": "ability:powietrze:pocisk_blyskawic",
    "school:powietrze:pomniejszy_duch_powietrza":
      "ability:powietrze:pomniejszy_duch_powietrza",
    "school:powietrze:powietrze_kontrola_wiatru":
      "ability:powietrze:kontrola_wiatru",
    "school:powietrze:prowadzace_wiatry": "ability:powietrze:prowadzace_wiatry",
    "school:powietrze:rozwidlona_blyskawica":
      "ability:powietrze:rozwidlona_blyskawica",
    "school:powietrze:rytual_znalezienia_wiatrem":
      "ability:powietrze:rytual_znalezienia_wiatrem",
    "school:powietrze:tarcza_blyskawic": "ability:powietrze:tarcza_blyskawic",
    "school:powietrze:tarcza_wichrow": "ability:powietrze:tarcza_wichrow",
    "school:powietrze:totem_furii_wichru":
      "ability:powietrze:totem_furii_wichru",
    "school:poziom_20:trujacy_jak_muchomor":
      "talent:druid:grzybomanta:20:trujacy_jak_muchomor",
    "school:prawa_inskrypcji:prawa_inskrypcji_odczarowanie":
      "ability:ksiega_inskrypcji:odczarowanie",
    "school:prawa_inskrypcji:tajemnica_dalaranu":
      "ability:ksiega_inskrypcji:tajemnica_dalaranu",
    "school:prawa_inskrypcji:zwoj_magicznego_swiatla":
      "ability:ksiega_inskrypcji:zwoj_magicznego_swiatla",
    "school:prawa_inskrypcji:zwoj_ochrony_lokacji":
      "ability:ksiega_inskrypcji:zwoj_ochrony_lokacji",
    "school:prawa_inskrypcji:zwoj_oslony_magicznej":
      "ability:ksiega_inskrypcji:zwoj_oslony_magicznej",
    "school:prawa_inskrypcji:zwoj_teleportacji":
      "ability:ksiega_inskrypcji:zwoj_teleportacji",
    "school:prawa_inskrypcji:zwoj_zakletej_energii_magicznej":
      "ability:ksiega_inskrypcji:zwoj_zakletej_energii_magicznej",
    "school:prawa_inskrypcji:zwoj_zapisania_najwyzszego_zaklecia":
      "ability:ksiega_inskrypcji:zwoj_zapisania_najwyzszego_zaklecia",
    "school:prawa_inskrypcji:zwoj_zapisania_pomniejszego_zaklecia":
      "ability:ksiega_inskrypcji:zwoj_zapisania_pomniejszego_zaklecia",
    "school:prawa_inskrypcji:zwoj_zapisania_ulepszenia":
      "ability:ksiega_inskrypcji:zwoj_zapisania_ulepszenia",
    "school:prawa_inskrypcji:zwoj_zapisania_wiekszego_zaklecia":
      "ability:ksiega_inskrypcji:zwoj_zapisania_wiekszego_zaklecia",
    "school:prawa_mikstur:doswiadczenie_polowe":
      "ability:ksiega_tajemnic_alchemicznych:doswiadczenie_polowe",
    "school:prawa_mikstur:herbalizm":
      "ability:ksiega_tajemnic_alchemicznych:herbalizm",
    "school:prawa_mikstur:specyficzne_wywary":
      "ability:ksiega_tajemnic_alchemicznych:specyficzne_wywary",
    "school:protekcja:blok_tarcza": "ability:protekcja:blok_tarcza",
    "school:protekcja:ciezki_metal": "ability:protekcja:ciezki_metal",
    "school:protekcja:dewastacja": "ability:protekcja:dewastacja",
    "school:protekcja:grzmotniecie_tarcza":
      "ability:protekcja:grzmotniecie_tarcza",
    "school:protekcja:ignorowanie_bolu": "ability:protekcja:ignorowanie_bolu",
    "school:protekcja:nawalnica_grzmotu": "ability:protekcja:nawalnica_grzmotu",
    "school:protekcja:okrzyk_obronny": "ability:protekcja:okrzyk_obronny",
    "school:protekcja:ostatni_bastion": "ability:protekcja:ostatni_bastion",
    "school:protekcja:pancerna_szarza": "ability:protekcja:pancerna_szarza",
    "school:protekcja:plomienna_obrona": "ability:protekcja:plomienna_obrona",
    "school:protekcja:potega_pancerza": "ability:protekcja:potega_pancerza",
    "school:protekcja:protekcja_podstawy_obrony":
      "ability:protekcja:podstawy_obrony",
    "school:protekcja:prowokujacy_okrzyk":
      "ability:protekcja:prowokujacy_okrzyk",
    "school:protekcja:stan_obronny": "ability:protekcja:stan_obronny",
    "school:protekcja:uderzenie_grzmotu": "ability:protekcja:uderzenie_grzmotu",
    "school:protekcja:ulepszony_stan_defensywny":
      "ability:protekcja:ulepszony_stan_obronny",
    "school:protekcja:walniecie": "ability:protekcja:walniecie",
    "school:protekcja:wiara_w_miesnie": "ability:protekcja:wiara_w_miesnie",
    "school:przetrwanie:aspekt_malpy": "ability:przetrwanie:aspekt_malpy",
    "school:przetrwanie:aspekt_zolwia": "ability:przetrwanie:aspekt_zolwia",
    "school:przetrwanie:cios_drapieznika":
      "ability:przetrwanie:cios_drapieznika",
    "school:przetrwanie:cios_mangusty": "ability:przetrwanie:cios_mangusty",
    "school:przetrwanie:elastyczna_taktyka":
      "ability:przetrwanie:elastyczna_taktyka",
    "school:przetrwanie:furia_mangusty": "ability:przetrwanie:furia_mangusty",
    "school:przetrwanie:jadowita_pulapka":
      "ability:przetrwanie:jadowita_pulapka",
    "school:przetrwanie:mistrz_pulapek_miotanych":
      "ability:przetrwanie:mistrz_pulapek_miotanych",
    "school:przetrwanie:odzyskanie_sil": "ability:przetrwanie:odzyskanie_sil",
    "school:przetrwanie:ognista_pulapka": "ability:przetrwanie:ognista_pulapka",
    "school:przetrwanie:plastyczne_podejscie":
      "ability:przetrwanie:wyposazenie_partyzanckie",
    "school:przetrwanie:pokrojenie": "ability:przetrwanie:pokrojenie",
    "school:przetrwanie:przetrwanie_kontratak": "ability:przetrwanie:kontratak",
    "school:przetrwanie:pulapki_bezpieczenstwa":
      "ability:przetrwanie:pulapki_bezpieczenstwa",
    "school:przetrwanie:pulapki_miotane": "ability:przetrwanie:pulapki_miotane",
    "school:przetrwanie:sztuka_praktycznych_pulapek":
      "ability:przetrwanie:sztuka_praktycznych_pulapek",
    "school:przetrwanie:uderzenie_raptora":
      "ability:przetrwanie:uderzenie_raptora",
    "school:przetrwanie:wyczucie_zagrozenia":
      "ability:przetrwanie:wyczucie_zagrozenia",
    "school:przetrwanie:zamrazajaca_pulapka":
      "ability:przetrwanie:zamrazajaca_pulapka",
    "school:przetrwanie:zaprzestanie_walki":
      "ability:przetrwanie:zaprzestanie_walki",
    "school:rownowaga:astrologia": "ability:rownowaga:astrologia",
    "school:rownowaga:filar_sloneczny": "ability:rownowaga:filar_sloneczny",
    "school:rownowaga:furia_nocy": "ability:rownowaga:furia_nocy",
    "school:rownowaga:gwiezdne_wplywy": "ability:rownowaga:gwiezdne_wplywy",
    "school:rownowaga:ksiezycowy_ogien": "ability:rownowaga:ksiezycowy_ogien",
    "school:rownowaga:niebieski_gniew": "ability:rownowaga:niebieski_gniew",
    "school:rownowaga:perfekcjonizm": "ability:rownowaga:perfekcjonizm",
    "school:rownowaga:przejscie_fazowe": "ability:rownowaga:przejscie_fazowe",
    "school:rownowaga:rownowaga_gniew": "ability:rownowaga:gniew",
    "school:rownowaga:rownowaga_swiata": "ability:rownowaga:rownowaga_swiata",
    "school:rownowaga:rownowaga_to_zycie":
      "ability:rownowaga:rownowaga_to_zycie",
    "school:rownowaga:sloneczny_blask": "ability:rownowaga:sloneczny_blask",
    "school:rownowaga:spadajace_gwiazdy": "ability:rownowaga:spadajace_gwiazdy",
    "school:rownowaga:tajemna_szczelina": "ability:rownowaga:tajemna_szczelina",
    "school:rownowaga:zacmienie": "ability:rownowaga:zacmienie",
    "school:rownowaga:znak_ksiezyca": "ability:rownowaga:znak_ksiezyca",
    "school:rozbiorka:arsenal": "ability:rozbiorka:arsenal",
    "school:rozbiorka:ekspert_od_materialow_wybuchowych":
      "ability:rozbiorka:ekspert_od_materialow_wybuchowych",
    "school:rozbiorka:energia_naboju": "ability:rozbiorka:energia_naboju",
    "school:rozbiorka:genialny_strzal": "ability:rozbiorka:genialny_strzal",
    "school:rozbiorka:ladunek_improwizowany":
      "ability:rozbiorka:ladunek_improwizowany",
    "school:rozbiorka:ladunek_krytyczny": "ability:rozbiorka:ladunek_krytyczny",
    "school:rozbiorka:mechanizm_stacja_z_uzbrojeniem":
      "ability:rozbiorka:mechanizm_stacja_z_uzbrojeniem",
    "school:rozbiorka:miny_przeciwpancerne":
      "ability:rozbiorka:miny_przeciwpancerne",
    "school:rozbiorka:miny_sterowane": "ability:rozbiorka:miny_sterowane",
    "school:rozbiorka:niszczycielskie_eksplozje":
      "ability:rozbiorka:niszczycielskie_eksplozje",
    "school:rozbiorka:obszarowa_rozbiorka":
      "ability:rozbiorka:obszarowa_rozbiorka",
    "school:rozbiorka:plan_wyburzenia": "ability:rozbiorka:plan_wyburzenia",
    "school:rozbiorka:pole_minowe": "ability:rozbiorka:pole_minowe",
    "school:rozbiorka:profesjonalne_miny":
      "ability:rozbiorka:profesjonalne_miny",
    "school:rozbiorka:satysfakcja_ze_zniszczenia":
      "ability:rozbiorka:satysfakcja_ze_zniszczenia",
    "school:rozbiorka:smykalka_do_materialow_wybuchowych":
      "ability:rozbiorka:smykalka_do_materialow_wybuchowych",
    "school:rozbiorka:specyfikacja_broni_karabin_maszynowy":
      "ability:rozbiorka:specyfikacja_broni_karabin_maszynowy",
    "school:rozbiorka:specyfikacja_broni_karabin_snajperski":
      "ability:rozbiorka:specyfikacja_broni_karabin_snajperski",
    "school:rozbiorka:taktyka_ostrzalu": "ability:rozbiorka:taktyka_ostrzalu",
    "school:rozbiorka:zmysl_dewastacji": "ability:rozbiorka:zmysl_dewastacji",
    "school:strzelectwo:aspekt_sokola": "ability:strzelectwo:aspekt_sokola",
    "school:strzelectwo:celne_oko": "ability:strzelectwo:celne_oko",
    "school:strzelectwo:ciagly_ogien": "ability:strzelectwo:ciagly_ogien",
    "school:strzelectwo:duchowe_mistrzostwo":
      "ability:strzelectwo:duchowe_mistrzostwo",
    "school:strzelectwo:duchowy_strzal": "ability:strzelectwo:duchowy_strzal",
    "school:strzelectwo:mierzony_strzal": "ability:strzelectwo:mierzony_strzal",
    "school:strzelectwo:ostrozne_celowanie":
      "ability:strzelectwo:ostrozne_celowanie",
    "school:strzelectwo:potrojny_wielostrzal":
      "ability:strzelectwo:potrojny_wielostrzal",
    "school:strzelectwo:rykoszet": "ability:strzelectwo:rykoszet",
    "school:strzelectwo:staly_grunt": "ability:strzelectwo:staly_grunt",
    "school:strzelectwo:strzal_w_tyl_glowy":
      "ability:strzelectwo:strzal_w_tyl_glowy",
    "school:strzelectwo:strzaly_mocy": "ability:strzelectwo:strzaly_mocy",
    "school:strzelectwo:szybki_ostrzal": "ability:strzelectwo:szybki_ostrzal",
    "school:strzelectwo:wielostrzal": "ability:strzelectwo:wielostrzal",
    "school:strzelectwo:wybuchowy_pocisk":
      "ability:strzelectwo:wybuchowy_pocisk",
    "school:strzelectwo:zabojczy_strzal": "ability:strzelectwo:zabojczy_strzal",
    "school:strzelectwo:zadlo_wiwerny": "ability:strzelectwo:zadlo_wiwerny",
    "school:strzelectwo:znak_lowcy": "ability:strzelectwo:znak_lowcy",
    "school:swiatlo:boska_gwiazda": "ability:swiatlo_kaplana:boska_gwiazda",
    "school:swiatlo:boski_hymn": "ability:swiatlo_kaplana:boski_hymn",
    "school:swiatlo:cenzura": "ability:swiatlo_kaplana:cenzura",
    "school:swiatlo:desperacka_modlitwa":
      "ability:swiatlo_kaplana:desperacka_modlitwa",
    "school:swiatlo:halo": "ability:swiatlo_kaplana:halo",
    "school:swiatlo:latarnia_swiatlosci": "ability:swiatlo:latarnia_swiatlosci",
    "school:swiatlo:modlitwy_o_powrot_do_zdrowia":
      "ability:swiatlo_kaplana:modlitwy_o_powrot_do_zdrowia",
    "school:swiatlo:nakladanie_rak": "ability:swiatlo:nakladanie_rak",
    "school:swiatlo:napelnienie_swiatlem":
      "ability:swiatlo:napelnienie_swiatlem",
    "school:swiatlo:nauki_milosierdzia": "ability:swiatlo:nauki_milosierdzia",
    "school:swiatlo:obdarowanie_wiara": "ability:swiatlo:obdarowanie_wiara",
    "school:swiatlo:oczyszczajaca_laska": "ability:swiatlo:oczyszczajaca_laska",
    "school:swiatlo:oczyszczenie": "ability:swiatlo:oczyszczenie",
    "school:swiatlo:oczyszczenie_2": "ability:swiatlo_kaplana:oczyszczenie",
    "school:swiatlo:pontyfikat": "ability:swiatlo_kaplana:pontyfikat",
    "school:swiatlo:porazenie": "ability:swiatlo_kaplana:porazenie",
    "school:swiatlo:skarbnica_wiary": "ability:swiatlo_kaplana:skarbnica_wiary",
    "school:swiatlo:skok_wiary": "ability:swiatlo_kaplana:skok_wiary",
    "school:swiatlo:swiatlo_meczennikow": "ability:swiatlo:swiatlo_meczennikow",
    "school:swiatlo:swiatlo_poranka": "ability:swiatlo:swiatlo_poranka",
    "school:swiatlo:swiatlo_swietlik": "ability:swiatlo_kaplana:swietlik",
    "school:swiatlo:swiatlosc_mym_obronca":
      "ability:swiatlo:swiatlosc_mym_obronca",
    "school:swiatlo:swieta_ochrona": "ability:swiatlo:swieta_ochrona",
    "school:swiatlo:swiete_slowo_blask":
      "ability:swiatlo_kaplana:swiete_slowo_blask",
    "school:swiatlo:swiete_slowo_nowina_uzdrowienia":
      "ability:swiatlo_kaplana:swiete_slowo_nowina_uzdrowienia",
    "school:swiatlo:swiete_slowo_pocieszenie":
      "ability:swiatlo_kaplana:swiete_slowo_pocieszenie",
    "school:swiatlo:swiete_slowo_ukojenie":
      "ability:swiatlo_kaplana:swiete_slowo_ukojenie",
    "school:swiatlo:swiete_slowo_umocnienie":
      "ability:swiatlo_kaplana:swiete_slowo_umocnienie",
    "school:swiatlo:swiete_swiatlo": "ability:swiatlo:swiete_swiatlo",
    "school:swiatlo:swiete_uniesienie": "ability:swiatlo:swiete_uniesienie",
    "school:swiatlo:swietlista_studnia":
      "ability:swiatlo_kaplana:swietlista_studnia",
    "school:swiatlo:swietliste_znaki": "ability:swiatlo:swietliste_znaki",
    "school:swiatlo:swiety_wstrzas": "ability:swiatlo:swiety_wstrzas",
    "school:swiatlo:szerzenie_slowa": "ability:swiatlo:szerzenie_slowa",
    "school:swiatlo:szybkie_uzdrowienie":
      "ability:swiatlo_kaplana:szybkie_uzdrowienie",
    "school:swiatlo:uswiecone_modlitwy": "ability:swiatlo:uswiecone_modlitwy",
    "school:swiatlo:uzdrowienie": "ability:swiatlo_kaplana:uzdrowienie",
    "school:swiatlo:zbawienie": "ability:swiatlo:zbawienie",
    "school:swiatlo:zbawienie_2": "ability:swiatlo_kaplana:wskrzeszenie",
    "school:tkanie_mgiel:chmurka": "ability:tkanie_mgiel:chmurka",
    "school:tkanie_mgiel:detoks": "ability:tkanie_mgiel:detoks",
    "school:tkanie_mgiel:dlon_nieba_stopa_ziemi":
      "ability:tkanie_mgiel:dlon_nieba_stopa_ziemi",
    "school:tkanie_mgiel:jednosc_z_wiatrem":
      "ability:tkanie_mgiel:jednosc_z_wiatrem",
    "school:tkanie_mgiel:ki_otoczenia": "ability:tkanie_mgiel:ki_otoczenia",
    "school:tkanie_mgiel:kokon_zycia": "ability:tkanie_mgiel:kokon_zycia",
    "school:tkanie_mgiel:lekarz_z_powolania":
      "ability:tkanie_mgiel:lekarz_z_powolania",
    "school:tkanie_mgiel:medytacja": "ability:tkanie_mgiel:medytacja",
    "school:tkanie_mgiel:mgla_wojny": "ability:tkanie_mgiel:mgla_wojny",
    "school:tkanie_mgiel:nauki_klasztorne":
      "ability:tkanie_mgiel:nauki_klasztorne",
    "school:tkanie_mgiel:odnawiajaca_mgla":
      "ability:tkanie_mgiel:odnawiajaca_mgla",
    "school:tkanie_mgiel:odpedzenie_szkody":
      "ability:tkanie_mgiel:odpedzenie_szkody",
    "school:tkanie_mgiel:odrodzenie_smoka_przyczajone_szczescie":
      "ability:tkanie_mgiel:odrodzenie_smoka_przyczajone_szczescie",
    "school:tkanie_mgiel:piesn_chi_ji": "ability:tkanie_mgiel:piesn_chi_ji",
    "school:tkanie_mgiel:pocisk_fali": "ability:tkanie_mgiel:pocisk_fali",
    "school:tkanie_mgiel:stala_fala_niebianskiego_przyplywu":
      "ability:tkanie_mgiel:stala_fala_niebianskiego_przyplywu",
    "school:tkanie_mgiel:statuetka_jadeitowego_smoka":
      "ability:tkanie_mgiel:statuetka_jadeitowego_smoka",
    "school:walka:ekspercki_kontratak": "ability:walka:ekspercki_kontratak",
    "school:walka:miedzy_oczy": "ability:walka:miedzy_oczy",
    "school:walka:mistrz_zwarcia": "ability:walka:mistrz_zwarcia",
    "school:walka:naplyw_adrenaliny": "ability:walka:naplyw_adrenaliny",
    "school:walka:nieczyste_zagrywki": "ability:walka:nieczyste_zagrywki",
    "school:walka:pchniecie": "ability:walka:pchniecie",
    "school:walka:postawa_defensywna": "ability:walka:postawa_defensywna",
    "school:walka:rzut_kosci": "ability:walka:rzut_kosci",
    "school:walka:smiala_inicjacja": "ability:walka:smiala_inicjacja",
    "school:walka:smialy_atak": "ability:walka:smialy_atak",
    "school:walka:sprint": "ability:walka:sprint",
    "school:walka:taniec_miecza": "ability:walka:taniec_miecza",
    "school:walka:walka_kontratak": "ability:walka:kontratak",
    "school:walka:walka_lamacz_mieczy": "ability:walka:lamacz_mieczy",
    "school:walka:wieksza_parada": "ability:walka:wieksza_parada",
    "school:wielka_ksiega_grzybow:grzyb_z_wnetrza":
      "ability:wielka_ksiega_grzybow:grzyb_z_wnetrza",
    "school:wielka_ksiega_grzybow:grzybica_stop":
      "ability:wielka_ksiega_grzybow:grzybica_stop",
    "school:wielka_ksiega_grzybow:grzybiczy_los":
      "ability:wielka_ksiega_grzybow:grzybiczy_los",
    "school:wielka_ksiega_grzybow:grzybiczy_promien":
      "ability:wielka_ksiega_grzybow:grzybiczy_promien",
    "school:wielka_ksiega_grzybow:grzybobranie":
      "ability:wielka_ksiega_grzybow:grzybobranie",
    "school:wielka_ksiega_grzybow:grzybowa_moc":
      "ability:wielka_ksiega_grzybow:grzybowa_moc",
    "school:wielka_ksiega_grzybow:grzybowa_nova":
      "ability:wielka_ksiega_grzybow:grzybowa_nova",
    "school:wielka_ksiega_grzybow:legendarna_grzybica_stop":
      "ability:wielka_ksiega_grzybow:legendarna_grzybica_stop",
    "school:wielka_ksiega_grzybow:przeznaczenie_grzybow":
      "ability:wielka_ksiega_grzybow:przeznaczenie_grzybow",
    "school:wielka_ksiega_grzybow:przywolanie_grzybowego_olbrzyma":
      "ability:wielka_ksiega_grzybow:przywolanie_grzybowego_olbrzyma",
    "school:wielka_ksiega_grzybow:talent_do_grzybow":
      "ability:wielka_ksiega_grzybow:talent_do_grzybow",
    "school:wielka_ksiega_grzybow:usypiajace_zarodniki":
      "ability:wielka_ksiega_grzybow:usypiajace_zarodniki",
    "school:wielka_ksiega_grzybow:zarodnikowy_pocisk":
      "ability:wielka_ksiega_grzybow:zarodnikowy_pocisk",
    "school:wielka_ksiega_grzybow:zgrzybialy_druid":
      "ability:wielka_ksiega_grzybow:zgrzybialy_osobnik",
    "school:wladza_nad_zwierzetami:aspekt_geparda":
      "ability:wladza_nad_zwierzetami:aspekt_geparda",
    "school:wladza_nad_zwierzetami:aspekty_bestii":
      "ability:wladza_nad_zwierzetami:aspekty_bestii",
    "school:wladza_nad_zwierzetami:drapieznik_doskonaly":
      "ability:wladza_nad_zwierzetami:drapieznik_doskonaly",
    "school:wladza_nad_zwierzetami:gniew_bestii":
      "ability:wladza_nad_zwierzetami:gniew_bestii",
    "school:wladza_nad_zwierzetami:rozkaz_szarzy":
      "ability:wladza_nad_zwierzetami:rozkaz_szarzy",
    "school:wladza_nad_zwierzetami:rozkaz_zabicia":
      "ability:wladza_nad_zwierzetami:rozkaz_zabicia",
    "school:wladza_nad_zwierzetami:skoordynowany_atak":
      "ability:wladza_nad_zwierzetami:skoordynowany_atak",
    "school:wladza_nad_zwierzetami:strzala_z_przyneta":
      "ability:wladza_nad_zwierzetami:strzala_z_przyneta",
    "school:wladza_nad_zwierzetami:sztuczka":
      "ability:wladza_nad_zwierzetami:sztuczka",
    "school:wladza_nad_zwierzetami:trik": "ability:wladza_nad_zwierzetami:trik",
    "school:wladza_nad_zwierzetami:wylizanie_ran":
      "ability:wladza_nad_zwierzetami:wylizanie_ran",
    "school:wladza_nad_zwierzetami:za_przykladem":
      "ability:wladza_nad_zwierzetami:za_przykladem",
    "school:wladza_nad_zwierzetami:zabkowany_strzal":
      "ability:wladza_nad_zwierzetami:zabkowany_strzal",
    "school:wladza_nad_zwierzetami:zwierzak_gruboskorny":
      "ability:wladza_nad_zwierzetami:zwierzak_gruboskorny",
    "school:wladza_nad_zwierzetami:zwierzecy_towarzysz":
      "ability:wladza_nad_zwierzetami:zwierzecy_towarzysz",
    "school:wladza_nad_zwierzetami:zwierzeta_pod_ochrona":
      "ability:wladza_nad_zwierzetami:zwierzeta_pod_ochrona",
    "school:woda:banka": "ability:woda:banka",
    "school:woda:dar_tronu_glebin": "ability:woda:dar_tronu_glebin",
    "school:woda:deszcz_i_pioruny": "ability:woda:deszcz_i_pioruny",
    "school:woda:duchowe_uzdrowienie": "ability:woda:duchowe_uzdrowienie",
    "school:woda:emisariusz_wody": "ability:woda:emisariusz_wody",
    "school:woda:hydrosfera": "ability:woda:hydrosfera",
    "school:woda:laska_kroczacego_z_duchami":
      "ability:woda:laska_kroczacego_z_duchami",
    "school:woda:lawina": "ability:woda:lawina",
    "school:woda:leczacy_deszcz": "ability:woda:leczacy_deszcz",
    "school:woda:orez_fal_oceanow": "ability:woda:orez_fal_oceanow",
    "school:woda:orez_laski_oceanow": "ability:woda:orez_laski_oceanow",
    "school:woda:pocisk_wody": "ability:woda:pocisk_wody",
    "school:woda:pomniejszy_duch_wody": "ability:woda:pomniejszy_duch_wody",
    "school:woda:przyplyw": "ability:woda:przyplyw",
    "school:woda:rytual_stworzenia_wody": "ability:woda:rytual_stworzenia_wody",
    "school:woda:strumien_gejzeru": "ability:woda:strumien_gejzeru",
    "school:woda:tarcza_orzezwiajacych_wod":
      "ability:woda:tarcza_orzezwiajacych_wod",
    "school:woda:totem_przeplywu_many": "ability:woda:totem_przeplywu_many",
    "school:woda:totem_uzdrawiajacej_glebi":
      "ability:woda:totem_uzdrawiajacej_glebi",
    "school:woda:totem_zyciodajny": "ability:woda:totem_zyciodajny",
    "school:woda:uzdrawiajaca_fala": "ability:woda:uzdrawiajaca_fala",
    "school:woda:uzdrowienie_przodkow": "ability:woda:uzdrowienie_przodkow",
    "school:woda:woda_kontrola_wody": "ability:woda:kontrola_wody",
    "school:woda:wodospad": "ability:woda:wodospad",
    "school:wsparcie:analiza_postepowania_leczniczego":
      "ability:wsparcie:analiza_postepowania_leczniczego",
    "school:wsparcie:awaryjny_defibrylator":
      "ability:wsparcie:awaryjny_defibrylator",
    "school:wsparcie:bariera_energii": "ability:wsparcie:bariera_energii",
    "school:wsparcie:defibrylacja": "ability:wsparcie:defibrylacja",
    "school:wsparcie:doczepy_rakietowe": "ability:wsparcie:doczepy_rakietowe",
    "school:wsparcie:elektrostymulacja": "ability:wsparcie:elektrostymulacja",
    "school:wsparcie:mechanizm_stacja_leczenia_obszarowego":
      "ability:wsparcie:mechanizm_stacja_leczenia_obszarowego",
    "school:wsparcie:mechanizm_stacja_profilaktyki_obrazen":
      "ability:wsparcie:mechanizm_stacja_profilaktyki_obrazen",
    "school:wsparcie:mechanizm_stacja_uzdrawiajaca":
      "ability:wsparcie:mechanizm_stacja_uzdrawiajaca",
    "school:wsparcie:oslepiajace_flary": "ability:wsparcie:oslepiajace_flary",
    "school:wsparcie:oslona_awaryjna": "ability:wsparcie:oslona_awaryjna",
    "school:wsparcie:perfekcyjne_zarzadzanie_czasem_i_srodkami_leczniczymi":
      "ability:wsparcie:perfekcyjne_zarzadzanie_czasem_i_srodkami_leczniczymi",
    "school:wsparcie:pocisk_oslepiajacy": "ability:wsparcie:pocisk_oslepiajacy",
    "school:wsparcie:procedury_leczenia_bojowego":
      "ability:wsparcie:procedury_leczenia_bojowego",
    "school:wsparcie:protokol_szokowego_uzdrowienia":
      "ability:wsparcie:protokol_szokowego_uzdrowienia",
    "school:wsparcie:stacja_intensywnej_terapii":
      "ability:wsparcie:stacja_intensywnej_terapii_nie_mozna_wykupic_jesli_wykupiono_stacja_mobilnego_leczeni",
    "school:wsparcie:stacja_mobilnego_leczenia":
      "ability:wsparcie:stacja_mobilnego_leczenia_nie_mozna_wykupic_jesli_wykupiono_stacja_intensywnej_terapi",
    "school:wsparcie:wyzsze_napiecia": "ability:wsparcie:wyzsze_napiecia",
    "school:zabojstwo:cios_ponizej_pasa": "ability:zabojstwo:cios_ponizej_pasa",
    "school:zabojstwo:dobijajacy_strzal": "ability:zabojstwo:dobijajacy_strzal",
    "school:zabojstwo:garota": "ability:zabojstwo:garota",
    "school:zabojstwo:krytyczne_podejscie":
      "ability:zabojstwo:krytyczne_podejscie",
    "school:zabojstwo:matactwo": "ability:zabojstwo:matactwo",
    "school:zabojstwo:plan_zapasowy": "ability:zabojstwo:plan_zapasowy",
    "school:zabojstwo:profesjonalny_zlodziej":
      "ability:zabojstwo:profesjonalny_zlodziej",
    "school:zabojstwo:przygotowanie": "ability:zabojstwo:przygotowanie",
    "school:zabojstwo:rozjatrzenie": "ability:zabojstwo:rozjatrzenie",
    "school:zabojstwo:skrytobojca": "ability:zabojstwo:skrytobojca",
    "school:zabojstwo:strzal_w_tyl_glowy":
      "ability:zabojstwo:strzal_w_tyl_glowy",
    "school:zabojstwo:substancja_usypiajaca":
      "ability:zabojstwo:substancja_usypiajaca",
    "school:zabojstwo:szczescie_zabojcy": "ability:zabojstwo:szczescie_zabojcy",
    "school:zabojstwo:trucizny_na_bronie":
      "ability:zabojstwo:trucizny_na_bronie",
    "school:zabojstwo:vendetta": "ability:zabojstwo:vendetta",
    "school:zabojstwo:wykrwawienie": "ability:zabojstwo:wykrwawienie",
    "school:zabojstwo:wypatroszenie": "ability:zabojstwo:wypatroszenie",
    "school:zabojstwo:zabojstwo_walka_oburacz":
      "ability:zabojstwo:walka_oburacz",
    "school:zabojstwo:znalezienie_slabosci":
      "ability:zabojstwo:znalezienie_slabosci",
    "school:zakazana_ksiega_nekromancji:armia_szkieletow":
      "ability:zakazana_ksiega_nekromancji:armia_szkieletow",
    "school:zakazana_ksiega_nekromancji:filakterium":
      "ability:zakazana_ksiega_nekromancji:filakterium",
    "school:zakazana_ksiega_nekromancji:kamien_duszy":
      "ability:zakazana_ksiega_nekromancji:kamien_duszy",
    "school:zakazana_ksiega_nekromancji:kolekcjoner_dusz":
      "ability:zakazana_ksiega_nekromancji:kolekcjoner_dusz",
    "school:zakazana_ksiega_nekromancji:kosciany_wierzchowiec":
      "ability:zakazana_ksiega_nekromancji:kosciany_wierzchowiec",
    "school:zakazana_ksiega_nekromancji:mroczne_wskrzeszenie":
      "ability:zakazana_ksiega_nekromancji:mroczne_wskrzeszenie",
    "school:zakazana_ksiega_nekromancji:niewrazliwosc_nieumarlych":
      "ability:zakazana_ksiega_nekromancji:niewrazliwosc_nieumarlych",
    "school:zakazana_ksiega_nekromancji:pocisk_cienia":
      "ability:zakazana_ksiega_nekromancji:pocisk_cienia",
    "school:zakazana_ksiega_nekromancji:pocisk_smierci":
      "ability:zakazana_ksiega_nekromancji:pocisk_smierci",
    "school:zakazana_ksiega_nekromancji:straz_przyboczna":
      "ability:zakazana_ksiega_nekromancji:straz_przyboczna",
    "school:zakazana_ksiega_nekromancji:tarcza_dusz":
      "ability:zakazana_ksiega_nekromancji:tarcza_dusz",
    "school:zakazana_ksiega_nekromancji:udreczone_fragmenty":
      "ability:zakazana_ksiega_nekromancji:udreczone_fragmenty",
    "school:zakazana_ksiega_nekromancji:wiezienie_ciala":
      "ability:zakazana_ksiega_nekromancji:wiezienie_ciala",
    "school:zakazana_ksiega_nekromancji:wir_krainy_cieni":
      "ability:zakazana_ksiega_nekromancji:wir_krainy_cieni",
    "school:zakazana_ksiega_nekromancji:zakazana_ksiega_nekromancji_mroczna_sztuka_kontroli_zmarlych":
      "ability:zakazana_ksiega_nekromancji:mroczna_sztuka_kontroli_zmarlych",
    "school:zakazana_ksiega_nekromancji:zakazana_ksiega_nekromancji_ozywienie_zwlok":
      "ability:zakazana_ksiega_nekromancji:ozywienie_zwlok",
    "school:zakazana_ksiega_nekromancji:zakazana_ksiega_nekromancji_studnia_dusz":
      "ability:zakazana_ksiega_nekromancji:studnia_dusz",
    "school:zakazana_ksiega_nekromancji:zakazana_ksiega_nekromancji_wejrzenie_w_cienie":
      "ability:zakazana_ksiega_nekromancji:wejrzenie_w_cienie",
    "school:ziemia:cisniecie_glazem": "ability:ziemia:cisniecie_glazem",
    "school:ziemia:dar_deepholm": "ability:ziemia:dar_deepholm",
    "school:ziemia:ekspercka_kontrola_ziemi":
      "ability:ziemia:ekspercka_kontrola_ziemi",
    "school:ziemia:emisariusz_ziemi": "ability:ziemia:emisariusz_ziemi",
    "school:ziemia:fortyfikacja": "ability:ziemia:fortyfikacja",
    "school:ziemia:gniew_skal": "ability:ziemia:gniew_skal",
    "school:ziemia:kamienny_grobowiec": "ability:ziemia:kamienny_grobowiec",
    "school:ziemia:kontrola_ziemi": "ability:ziemia:kontrola_ziemi",
    "school:ziemia:kruszyskalny_orez": "ability:ziemia:kruszyskalny_orez",
    "school:ziemia:pomniejszy_duch_ziemi":
      "ability:ziemia:pomniejszy_duch_ziemi",
    "school:ziemia:potega_ziemi": "ability:ziemia:potega_ziemi",
    "school:ziemia:rozdarcie": "ability:ziemia:rozdarcie",
    "school:ziemia:rozzarzone_skaly": "ability:ziemia:rozzarzone_skaly",
    "school:ziemia:sila_z_ziemi": "ability:ziemia:sila_z_ziemi",
    "school:ziemia:starozytna_sila": "ability:ziemia:starozytna_sila",
    "school:ziemia:szarza_duchow_ziemi": "ability:ziemia:szarza_duchow_ziemi",
    "school:ziemia:tarcza_ziemi": "ability:ziemia:tarcza_ziemi",
    "school:ziemia:totem_ziemiochwytny": "ability:ziemia:totem_ziemiochwytny",
    "school:ziemia:trzesienie_ziemi": "ability:ziemia:trzesienie_ziemi",
    "school:ziemia:ufortyfikowana_pozycja":
      "ability:ziemia:ufortyfikowana_pozycja",
    "school:ziemia:zgruchotanie_terenu": "ability:ziemia:zgruchotanie_terenu",
    "school:ziemia:ziemia_podstawy_obrony": "ability:ziemia:podstawy_obrony",
    "school:zniszczenie:adept_magii_upadku":
      "ability:zniszczenie:adept_magii_upadku",
    "school:zniszczenie:chaotyczny_smiech_demonow":
      "ability:zniszczenie:chaotyczny_smiech_demonow",
    "school:zniszczenie:dotyk_spaczenia": "ability:zniszczenie:dotyk_spaczenia",
    "school:zniszczenie:fala_fel": "ability:zniszczenie:fala_fel",
    "school:zniszczenie:inkantacja_do_chaosu":
      "ability:zniszczenie:inkantacja_do_chaosu",
    "school:zniszczenie:mroczny_portal": "ability:zniszczenie:mroczny_portal",
    "school:zniszczenie:niestabilna_teleportacja":
      "ability:zniszczenie:niestabilna_teleportacja",
    "school:zniszczenie:niestabilne_wyladowania":
      "ability:zniszczenie:niestabilne_wyladowania",
    "school:zniszczenie:niestabilnosc_dusz":
      "ability:zniszczenie:niestabilnosc_dusz",
    "school:zniszczenie:ogien_piekielny": "ability:zniszczenie:ogien_piekielny",
    "school:zniszczenie:ognisty_deszcz": "ability:zniszczenie:ognisty_deszcz",
    "school:zniszczenie:osmioramienna_gwiazda_chaosu":
      "ability:zniszczenie:osmioramienna_gwiazda_chaosu",
    "school:zniszczenie:pocisk_chaosu": "ability:zniszczenie:pocisk_chaosu",
    "school:zniszczenie:stozek_promieni_spaczenia":
      "ability:zniszczenie:stozek_promieni_spaczenia",
    "school:zniszczenie:wybuch_duszy": "ability:zniszczenie:wybuch_duszy",
    "school:zniszczenie:zaczerpniecie_zycia":
      "ability:zniszczenie:zaczerpniecie_zycia",
    "school:zniszczenie:zniszczenie_zaklinanie":
      "ability:zniszczenie:zaklinanie",
  },
  skills: {
    akrobatyka: "skill:akrobatyka",
    atletyka: "skill:atletyka",
    blefowanie: "skill:blefowanie",
    jezdziectwo: "skill:jezdziectwo",
    koncentracja: "skill:koncentracja",
    kuglarstwo: "skill:kuglarstwo",
    majsterkowanie: "skill:majsterkowanie",
    mbb: "skill:mistrzostwo_broni_bialej",
    mbs: "skill:mistrzostwo_broni_strzeleckiej",
    mistycyzm: "skill:mistycyzm",
    odgrywanie: "skill:odgrywanie_wystepy",
    "otwieranie-zamkow": "skill:otwieranie_zamkow",
    parada: "skill:parada",
    "pierwsza-pomoc": "skill:pierwsza_pomoc_medycyna",
    plywanie: "skill:plywanie",
    przekonywanie: "skill:przekonywanie_dyplomacja",
    przeszukiwanie: "skill:przeszukiwanie",
    rekodzielnictwo: "skill:rekodzielnictwo",
    sm: "skill:sztuka_magiczna",
    spostrzegawczosc: "skill:spostrzegawczosc",
    "sztuka-przetrwania": "skill:sztuka_przetrwania",
    "sztuki-walki": "skill:sztuki_walki",
    targowanie: "skill:targowanie",
    ukrycie: "skill:ukrycie",
    unik: "skill:unik",
    "wiedza-o-swiecie": "skill:wiedza_o_swiecie",
    "wyczucie-aury": "skill:wyczucie_aury",
    wytrzymalosc: "skill:wytrzymalosc",
    zastraszanie: "skill:zastraszanie_przesluchiwanie",
    "zbieranie-informacji": "skill:zbieranie_informacji",
    zegluga: "skill:zegluga_nawigacja",
  },
  pathLevels: {
    "czarnoksieznik_plugawiciel_krwi::1":
      "pathLevel:czarnoksieznik:plugawiciel_krwi:1",
    "czarnoksieznik_plugawiciel_krwi::12":
      "pathLevel:czarnoksieznik:plugawiciel_krwi:12",
    "czarnoksieznik_plugawiciel_krwi::17":
      "pathLevel:czarnoksieznik:plugawiciel_krwi:17",
    "czarnoksieznik_plugawiciel_krwi::23":
      "pathLevel:czarnoksieznik:plugawiciel_krwi:23",
    "czarnoksieznik_plugawiciel_krwi::3":
      "pathLevel:czarnoksieznik:plugawiciel_krwi:3",
    "czarnoksieznik_plugawiciel_krwi::9":
      "pathLevel:czarnoksieznik:plugawiciel_krwi:9",
    "druid_druid_kla::1": "pathLevel:druid:druid_kla:1",
    "druid_druid_kla::12": "pathLevel:druid:druid_kla:12",
    "druid_druid_kla::17": "pathLevel:druid:druid_kla:17",
    "druid_druid_kla::22": "pathLevel:druid:druid_kla:22",
    "druid_druid_kla::4": "pathLevel:druid:druid_kla:4",
    "druid_druid_kla::9": "pathLevel:druid:druid_kla:9",
    "lotr_truciciel::1": "pathLevel:lotr:truciciel:1",
    "lotr_truciciel::13": "pathLevel:lotr:truciciel:13",
    "lotr_truciciel::16": "pathLevel:lotr:truciciel:16",
    "lotr_truciciel::21": "pathLevel:lotr:truciciel:21",
    "lotr_truciciel::4": "pathLevel:lotr:truciciel:4",
    "lotr_truciciel::9": "pathLevel:lotr:truciciel:9",
    "wojownik_gladiator::1": "pathLevel:wojownik:gladiator:1",
    "wojownik_gladiator::11": "pathLevel:wojownik:gladiator:11",
    "wojownik_gladiator::16": "pathLevel:wojownik:gladiator:16",
    "wojownik_gladiator::22": "pathLevel:wojownik:gladiator:22",
    "wojownik_gladiator::4": "pathLevel:wojownik:gladiator:4",
    "wojownik_gladiator::7": "pathLevel:wojownik:gladiator:7",
  },
  talentTiers: {
    "druid::talent::10": "talentTier:druid:10",
    "druid::talent::15": "talentTier:druid:15",
    "druid::talent::20": "talentTier:druid:20",
    "druid::talent::25": "talentTier:druid:25",
    "druid::talent::5": "talentTier:druid:5",
    "lotr::talent::10": "talentTier:lotr:10",
    "lotr::talent::15": "talentTier:lotr:15",
    "lotr::talent::20": "talentTier:lotr:20",
    "lotr::talent::25": "talentTier:lotr:25",
    "lotr::talent::5": "talentTier:lotr:5",
    "wojownik::talent::10": "talentTier:wojownik:10",
    "wojownik::talent::15": "talentTier:wojownik:15",
    "wojownik::talent::20": "talentTier:wojownik:20",
    "wojownik::talent::25": "talentTier:wojownik:25",
    "wojownik::talent::5": "talentTier:wojownik:5",
  },
  talents: {
    "druid/bardzo_gwaltowny_wzrost": "talent:druid:25:bardzo_gwaltowny_wzrost",
    "druid/druid_pazura": "talent:druid:10:druid_pazura",
    "druid/drzewiec": "talent:druid:15:drzewiec",
    "druid/dzikie_odnowienie": "talent:druid:25:dzikie_odnowienie",
    "druid/kompost": "talent:druid:15:kompost",
    "druid/konstelacja": "talent:druid:25:konstelacja",
    "druid/naturalna_korelacja": "talent:druid:5:naturalna_korelacja",
    "druid/niebieskie_dziecko": "talent:druid:20:niebieskie_dziecko",
    "druid/oczy_ziemi": "talent:druid:15:oczy_ziemi",
    "druid/oczyszczajace_wody": "talent:druid:5:oczyszczajace_wody",
    "druid/odnowienie": "talent:druid:20:odnowienie",
    "druid/oslona_dziczy": "talent:druid:20:oslona_dziczy",
    "druid/potega_znakow": "talent:druid:25:potega_znakow",
    "druid/straznik_rownowagi": "talent:druid:10:straznik_rownowagi",
    "druid/symbioza": "talent:druid:5:symbioza",
    "druid/wieksze_orzezwienie": "talent:druid:5:wieksze_orzezwienie",
    "druid/wielki_uzdrowiciel": "talent:druid:10:wielki_uzdrowiciel",
    "druid/zwierzeca_dusza": "talent:druid:20:zwierzeca_dusza",
    "lotr/brudne_sztuczki": "talent:lotr:25:brudne_sztuczki",
    "lotr/cichy_ale_zabojczy": "talent:lotr:10:cichy_ale_zabojczy",
    "lotr/czesty_konsument": "talent:lotr:5:czesty_konsument",
    "lotr/dziedzictwo_zlodzieja": "talent:lotr:5:dziedzictwo_zlodzieja",
    "lotr/grupowe_ukrycie": "talent:lotr:15:grupowe_ukrycie",
    "lotr/komfort_przede_wszystkim": "talent:lotr:25:komfort_przede_wszystkim",
    "lotr/mistrz_uderzenia": "talent:lotr:25:mistrz_uderzenia",
    "lotr/mistrz_zasadzki": "talent:lotr:15:mistrz_zasadzki",
    "lotr/nadbieg": "talent:lotr:20:nadbieg",
    "lotr/najwiekszy_szermierz":
      "talent:lotr:10:najwiekszy_szermierz_na_calym_azeroth",
    "lotr/patroszacy_strzal": "talent:lotr:5:patroszacy_strzal",
    "lotr/pewny_krok_i_reka_na_spluwie":
      "talent:lotr:20:pewny_krok_i_reka_na_spluwie",
    "lotr/popychadlo": "talent:lotr:15:popychadlo",
    "lotr/przewaga": "talent:lotr:20:przewaga",
    "lotr/skupienie_cieni": "talent:lotr:25:skupienie_cieni",
    "lotr/szybka_trutka": "talent:lotr:15:szybka_trutka",
    "lotr/treningi_sprawnosciowe": "talent:lotr:5:treningi_sprawnosciowe",
    "lotr/zabojca_cieni": "talent:lotr:10:zabojca_cieni",
    "wojownik/bohaterski_wizerunek": "talent:wojownik:5:bohaterski_wizerunek",
    "wojownik/drugi_oddech": "talent:wojownik:25:drugi_oddech",
    "wojownik/empatyczny_gniew": "talent:wojownik:20:empatyczny_gniew",
    "wojownik/heroiczna_szarza": "talent:wojownik:20:heroiczna_szarza",
    "wojownik/krzykacz": "talent:wojownik:5:krzykacz",
    "wojownik/prawdziwy_berserker": "talent:wojownik:25:prawdziwy_berserker",
    "wojownik/rozbicie_czaszki": "talent:wojownik:20:rozbicie_czaszki",
    "wojownik/smiala_szarza": "talent:wojownik:15:smiala_szarza",
    "wojownik/smiertelnie_spokojny": "talent:wojownik:25:smiertelnie_spokojny",
    "wojownik/smoczy_ryk": "talent:wojownik:15:smoczy_ryk",
    "wojownik/specjalizacja_furia": "talent:wojownik:10:specjalizacja_furia",
    "wojownik/specjalizacja_orez": "talent:wojownik:10:specjalizacja_orez",
    "wojownik/specjalizacja_protekcja":
      "talent:wojownik:10:specjalizacja_protekcja",
    "wojownik/straszliwy_okrzyk": "talent:wojownik:5:straszliwy_okrzyk",
    "wojownik/szarze_za_szarzami": "talent:wojownik:25:szarze_za_szarzami",
    "wojownik/tratujaca_szarza": "talent:wojownik:5:tratujaca_szarza",
    "wojownik/triumfalny_okrzyk": "talent:wojownik:20:triumfalny_okrzyk",
    "wojownik/utrzymanie_pozycji": "talent:wojownik:15:utrzymanie_pozycji",
    "wojownik/zapas_gniewu": "talent:wojownik:15:zapas_gniewu",
  },
  recipes: {
    "recipe:0:chlodnik": "recipe:chlodnik",
    "recipe:0:mikstura_niewidzialnosci": "recipe:mikstura_niewidzialnosci",
    "recipe:0:mikstura_plonacej_bramy": "recipe:mikstura_plonacej_bramy_t",
    "recipe:0:mikstura_prawdziwego_spokoju":
      "recipe:mikstura_prawdziwego_spokoju",
    "recipe:0:mikstura_pustynnego_zaru": "recipe:mikstura_pustynnego_zaru_t",
    "recipe:0:mikstura_wewnetrznego_ciepla":
      "recipe:mikstura_wewnetrznego_ciepla",
    "recipe:0:mikstura_wewnetrznej_spojnosci":
      "recipe:mikstura_wewnetrznej_spojnosci",
    "recipe:0:mikstura_zlodowacenia": "recipe:mikstura_zlodowacenia_t",
    "recipe:1:butelka_magicznego_pylu": "recipe:butelka_magicznego_pylu_t",
    "recipe:1:mikstura_banki_wodnej": "recipe:mikstura_banki_wodnej",
    "recipe:1:mikstura_eksplozji": "recipe:mikstura_eksplozji_t",
    "recipe:1:mikstura_fotosyntezy": "recipe:mikstura_fotosyntezy",
    "recipe:1:mikstura_lepkiego_smaru": "recipe:mikstura_lepkiego_smaru_t",
    "recipe:1:mikstura_lewitacji": "recipe:mikstura_lewitacji",
    "recipe:1:mikstura_magicznego_oczyszczenia":
      "recipe:mikstura_magicznego_oczyszczenia_t",
    "recipe:1:mikstura_mgly": "recipe:mikstura_mgly_t",
    "recipe:1:mikstura_sliskiego_smaru": "recipe:mikstura_sliskiego_smaru_t",
    "recipe:1:mikstura_stalowego_zoladka": "recipe:mikstura_stalowego_zoladka",
    "recipe:1:mniejsza_mikstura_energii": "recipe:mniejsza_mikstura_energii",
    "recipe:1:mniejsza_mikstura_leczaca": "recipe:mniejsza_mikstura_leczaca",
    "recipe:1:prosta_trucizna": "recipe:prosta_trucizna",
    "recipe:1:srodek_przeczyszczajacy": "recipe:srodek_przeczyszczajacy",
    "recipe:1:srodek_usypiajacy": "recipe:srodek_usypiajacy",
    "recipe:2:butelka_feromonow": "recipe:butelka_feromonow_t",
    "recipe:2:butelka_skrystalizowanej_magii":
      "recipe:butelka_skrystalizowanej_magii_t",
    "recipe:2:mikstura_energii": "recipe:mikstura_energii",
    "recipe:2:mikstura_leczenia": "recipe:mikstura_leczaca",
    "recipe:2:mikstura_silnych_rak": "recipe:mikstura_silnych_rak",
    "recipe:2:mikstura_szybkich_nog": "recipe:mikstura_szybkich_nog",
    "recipe:2:mikstura_wyostrzenia_wzroku":
      "recipe:mikstura_wyostrzenia_wzroku",
    "recipe:2:mikstura_zmiany_aparycji": "recipe:mikstura_zmiany_aparycji",
    "recipe:2:mikstura_zmiany_rozmiaru": "recipe:mikstura_zmiany_rozmiaru",
    "recipe:2:niestabilna_mikstura": "recipe:niestabilna_mikstura_t",
    "recipe:2:piorun_w_kolbie": "recipe:piorun_w_kolbie_t",
    "recipe:3:mikstura_brutalnej_sily": "recipe:mikstura_brutalnej_sily",
    "recipe:3:mikstura_ekstremalnej_gibkosci":
      "recipe:mikstura_ekstremalnej_gibkosci",
    "recipe:3:mikstura_kwasu_spaczenia": "recipe:mikstura_kwasu_spaczenia_t",
    "recipe:3:mikstura_promienia": "recipe:mikstura_promienia_t",
    "recipe:3:mikstura_sokolego_oka": "recipe:mikstura_sokolego_oka",
    "recipe:3:silna_trucizna": "recipe:silna_trucizna",
    "recipe:3:wieksza_mikstura_energii": "recipe:wieksza_mikstura_energii",
    "recipe:3:wieksza_mikstura_leczenia": "recipe:wieksza_mikstura_leczenia",
  },
  ingredients: {
    "ingredient:czarny_lotos": "ingredient:czarny_lotos",
    "ingredient:czubek_lodowy": "ingredient:czubek_lodowy",
    "ingredient:duchowy_grzyb": "ingredient:duchowy_grzyb",
    "ingredient:dusichwast": "ingredient:dusichwast",
    "ingredient:dziki_zelaznokwiat": "ingredient:dziki_zelazno_kwiat",
    "ingredient:felwzrost": "ingredient:felwzrost",
    "ingredient:fioletowy_lotos": "ingredient:fioletowy_lotos",
    "ingredient:korzen_ziemny": "ingredient:korzen_ziemny",
    "ingredient:korzen_zyciodajny": "ingredient:korzen_zyciodajny",
    "ingredient:krew_krolow": "ingredient:krew_krolow",
    "ingredient:krolewski_mago_kwiat": "ingredient:krolewski_mago_kwiat",
    "ingredient:lisi_kwiat": "ingredient:lisi_kwiat",
    "ingredient:ognik_kwiecisty": "ingredient:ognik_kwiecisty",
    "ingredient:platki_marzen": "ingredient:platki_marzen",
    "ingredient:rog_wrzosca": "ingredient:rog_wrzosca",
    "ingredient:sine_ziele": "ingredient:sine_ziele",
    "ingredient:sloneczna_trawa": "ingredient:sloneczna_trawa",
    "ingredient:ziolo_pokoju": "ingredient:ziolo_pokoju",
    "ingredient:zloty_kolec": "ingredient:zloty_kolec",
  },
  pathOptions: {
    "czarnoksieznik_plugawiciel_krwi/plugawiciel-demoniczna-krew": [
      "pathOption:czarnoksieznik:plugawiciel_krwi:12:demoniczna_krew",
    ],
    "czarnoksieznik_plugawiciel_krwi/plugawiciel-demony-z-krwi": [
      "pathOption:czarnoksieznik:plugawiciel_krwi:3:demony_z_krwi",
    ],
    "czarnoksieznik_plugawiciel_krwi/plugawiciel-fel-w-zylach": [
      "pathOption:czarnoksieznik:plugawiciel_krwi:23:fel_w_zylach",
    ],
    "czarnoksieznik_plugawiciel_krwi/plugawiciel-krwi-podstawy": [
      "pathOption:czarnoksieznik:plugawiciel_krwi:1:oblakana_magia_krwi",
      "pathOption:czarnoksieznik:plugawiciel_krwi:1:zasilenie_zyciem",
      "pathOption:czarnoksieznik:plugawiciel_krwi:1:opt_3",
    ],
    "czarnoksieznik_plugawiciel_krwi/plugawiciel-kula-krwi": [
      "pathOption:czarnoksieznik:plugawiciel_krwi:12:kula_krwi",
    ],
    "czarnoksieznik_plugawiciel_krwi/plugawiciel-rozbryzg": [
      "pathOption:czarnoksieznik:plugawiciel_krwi:9:rozbryzg",
    ],
    "czarnoksieznik_plugawiciel_krwi/plugawiciel-skaziciel": [
      "pathOption:czarnoksieznik:plugawiciel_krwi:9:skaziciel",
    ],
    "czarnoksieznik_plugawiciel_krwi/plugawiciel-wypalenie-krwi": [
      "pathOption:czarnoksieznik:plugawiciel_krwi:17:wypalenie_krwi",
    ],
    "czarnoksieznik_plugawiciel_krwi/plugawiciel-wyssanie-krwi": [
      "pathOption:czarnoksieznik:plugawiciel_krwi:3:wyssanie_krwi",
    ],
    "druid_druid_kla/druid-kla-druidyczny-sen": [
      "pathOption:druid:druid_kla:9:druidyczny_sen",
    ],
    "druid_druid_kla/druid-kla-dusiciel": [
      "pathOption:druid:druid_kla:9:dusiciel",
    ],
    "druid_druid_kla/druid-kla-formy-i-moc": [
      "pathOption:druid:druid_kla:1:wezowe_formy",
      "pathOption:druid:druid_kla:1:moc_natury",
      "pathOption:druid:druid_kla:1:5_int_2_agy_2_spt",
    ],
    "druid_druid_kla/druid-kla-grom-z-jasnego-nieba": [
      "pathOption:druid:druid_kla:4:grom_z_jasnego_nieba",
    ],
    "druid_druid_kla/druid-kla-gruczoly-jadowe": [
      "pathOption:druid:druid_kla:17:gruczoly_jadowe",
    ],
    "druid_druid_kla/druid-kla-objecia-koszmaru": [
      "pathOption:druid:druid_kla:22:objecia_koszmaru",
    ],
    "druid_druid_kla/druid-kla-oczyszczony-druid-kla": [
      "pathOption:druid:druid_kla:22:oczyszczony_druid_kla",
    ],
    "druid_druid_kla/druid-kla-paraliz": [
      "pathOption:druid:druid_kla:17:paraliz",
    ],
    "druid_druid_kla/druid-kla-placzace-weze": [
      "pathOption:druid:druid_kla:4:placzace_weze",
    ],
    "druid_druid_kla/druid-kla-weze-to-musza-byc-weze": [
      "pathOption:druid:druid_kla:12:weze_to_musza_byc_weze",
    ],
    "druid_druid_kla/druid-kla-zwinne-wicie": [
      "pathOption:druid:druid_kla:12:zwinne_wicie",
    ],
    "lotr_truciciel/truciciel-dlugotrwale-trucizny": [
      "pathOption:lotr:truciciel:9:wytrzymale_trucizny",
    ],
    "lotr_truciciel/truciciel-lepsze-trucizny": [
      "pathOption:lotr:truciciel:13:lepsze_trucizny",
    ],
    "lotr_truciciel/truciciel-niesamowity-konsument": [
      "pathOption:lotr:truciciel:21:niesamowity_konsument",
    ],
    "lotr_truciciel/truciciel-podstawy": [
      "pathOption:lotr:truciciel:1:podstawy_alchemii",
      "pathOption:lotr:truciciel:1:otrzymujesz_zdolnosc_trucizny_na_bronie_z",
      "pathOption:lotr:truciciel:1:trwale_trucizny",
      "pathOption:lotr:truciciel:1:3_agy_4_int",
    ],
    "lotr_truciciel/truciciel-prawdziwy-alchemik": [
      "pathOption:lotr:truciciel:13:prawdziwy_alchemik",
    ],
    "lotr_truciciel/truciciel-przygotowany-truciciel": [
      "pathOption:lotr:truciciel:21:przygotowany_truciciel",
    ],
    "lotr_truciciel/truciciel-wytrwaly-zielarz": [
      "pathOption:lotr:truciciel:9:wytrwaly_zielarz",
    ],
    "lotr_truciciel/truciciel-zatruta-precyzja-i-premie": [
      "pathOption:lotr:truciciel:16:zatruta_precyzja",
      "pathOption:lotr:truciciel:16:2_do_trzech_wybranych_cech",
      "pathOption:lotr:truciciel:16:2_wybrane_mikstury_drugiego_poziomu",
      "pathOption:lotr:truciciel:16:1_wybrana_mikstura_trzeciego_poziomu_nawet",
    ],
    "lotr_truciciel/truciciel-zestaw-malego-alchemika": [
      "pathOption:lotr:truciciel:4:zestaw_malego_alchemika",
      "pathOption:lotr:truciciel:4:2_wybrane_mikstury_pierwszego_poziomu",
    ],
    "wojownik_gladiator/awanturnik": [
      "pathOption:wojownik:gladiator:1:awanturnik",
    ],
    "wojownik_gladiator/blizniacze-ostrza": [
      "pathOption:wojownik:gladiator:7:specjalizacja_blizniacze_ostrza",
    ],
    "wojownik_gladiator/bonus-gniew-start": [
      "pathOption:wojownik:gladiator:11:opt_2",
    ],
    "wojownik_gladiator/minus1zycia-plus5cecha": [
      "pathOption:wojownik:gladiator:11:opt_3",
    ],
    "wojownik_gladiator/mistrz-areny-plus2str-plus2cha": [
      "pathOption:wojownik:gladiator:16:mistrz_areny",
      "pathOption:wojownik:gladiator:16:opt_2",
    ],
    "wojownik_gladiator/niewolnik": [
      "pathOption:wojownik:gladiator:1:niewolnik",
    ],
    "wojownik_gladiator/ostrze-gniewu": [
      "pathOption:wojownik:gladiator:22:ostrze_gniewu",
    ],
    "wojownik_gladiator/plus2-cecha": [
      "pathOption:wojownik:gladiator:11:opt_1",
    ],
    "wojownik_gladiator/plus4-cha": ["pathOption:wojownik:gladiator:11:opt_4"],
    "wojownik_gladiator/rozdzierajace-uderzenia": [
      "pathOption:wojownik:gladiator:22:rozdzierajace_uderzenia",
    ],
    "wojownik_gladiator/spec-drzewcowa": [
      "pathOption:wojownik:gladiator:4:specjalizacja_bron_drzewcowa",
    ],
    "wojownik_gladiator/spec-miecze": [
      "pathOption:wojownik:gladiator:4:specjalizacja_miecze",
    ],
    "wojownik_gladiator/spec-mloty": [
      "pathOption:wojownik:gladiator:4:specjalizacja_mloty",
    ],
    "wojownik_gladiator/spec-tarcze": [
      "pathOption:wojownik:gladiator:7:specjalizacja_tarcze",
    ],
    "wojownik_gladiator/spec-topory": [
      "pathOption:wojownik:gladiator:4:specjalizacja_topory",
    ],
    "wojownik_gladiator/ulubieniec-tlumu": [
      "pathOption:wojownik:gladiator:7:ulubieniec_tlumu",
    ],
    "wojownik_gladiator/wielkie-ostrze": [
      "pathOption:wojownik:gladiator:7:specjalizacja_wielkie_ostrze",
    ],
    "wojownik_gladiator/zawodowiec": [
      "pathOption:wojownik:gladiator:1:zawodowiec",
    ],
  },
  unmatched: [
    "abilities:school:poziom_20:3_aspekt_dziczy",
    "abilities:school:wladza_nad_zwierzetami:oswojenie",
    "abilities:school:wzmocnienia_przedmiotow_kleryka_kuzni:nazwa_kowal",
    "abilities:school:wzmocnienia_przedmiotow_kleryka_kuzni:nazwa_zaklinanie",
    "origins:aqir__bonusy_dodatkowe",
    "origins:jinyu__origin_1",
    "origins:nagi__origin_1",
    "origins:nieumarli__bonusy_dodatkowe",
    "origins:nieumarli__origin_1",
    "origins:orkowie__bonusy_dodatkowe",
    "origins:taureni__bonusy_dodatkowe",
    "origins:vrykule__bonusy_dodatkowe",
    "origins:wysokie_elfy__bonusy_dodatkowe",
    "origins:wysokie_elfy__origin_1",
    "origins:wysokie_elfy__origin_2",
    "schools:poziom_20",
    "schools:wzmocnienia_przedmiotow_kleryka_kuzni",
  ],
};
