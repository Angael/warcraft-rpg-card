/**
 * Why: the app counts a lot by itself, so an owned entry whose effect the player has to count says so, with what is
 * left to do. Reviewed over the whole catalog (2026-12-24), in three kinds:
 * - `POINTS`: points of the character's own that come or go by themselves, on a turn or an event the app cannot see
 *   (what comes from the flow of turns alone is counted: packages/campaign › renewalRules.ts);
 * - `CHARGES`: charges and pools of an ability with no place on the sheet;
 * - `SHEET_NUMBERS`: standing bonuses to numbers the sheet shows, which it does not add: they hang on what is worn,
 *   on items the app does not know, on a companion, or need a pool of their own. A bonus that is always on is never
 *   here: it belongs in the entry's grants, also when it grows with another number (`per`).
 * Not here, because the player already has them in hand: costs and effects of activated abilities, optional extra
 * costs, uses per day, situational bonuses to a roll or damage, and what only allies or summoned beings get.
 * An effect that becomes a handbook grant or a renewal rule leaves the list. Keyed by handbook entry id.
 * Use in: ManualMark. Keep out: rule texts (the handbook has them).
 */
export interface ManualEntry {
  /** The part that is the player's, when the app counts the rest of the entry. */
  part?: string;
  hint: string;
}

const POINTS: readonly string[] = [
  "ability:wysokie_elfy_wysokie_elfy_srebrne_przymierze:tajemna_czystosc",
  "ability:orkowie_spaczeni_orkowie:buzujaca_krew",
  "ability:taureni_taunka:rozgrzanie",
  "ability:plemiona_trolli:trollowa_regeneracja",
  "ability:trolle_mrocznej_wloczni:trollowa_regeneracja",
  "ability:plemiona_trolli_trolle_zandalari:trollowa_regeneracja",
  "ability:plemiona_trolli_trolle_farraki:ueetay_no_mueh_zala",
  "ability:nieumarli:wola_nieumarlego",
  "ability:vrykule_ymirjar:wola_nieumarlego",
  "ability:nieumarli_san_layn:nieczysta_regeneracja",
  "ability:ludzie_upadle_krolestwa:silni_duchem",
  "ability:jinyu:harmonia_wod",
  "ability:jinyu_jinyu_z_pearlfin:magia_zrodel",
  "ability:smoczy_sluzebnicy:dziedzictwo_porzadku",
  "ability:vrykule:heroiczna_saga",
  "pathOption:wojownik:rycerz:8:dowodzenie",
  "pathOption:wojownik:gladiator:22:ostrze_gniewu",
  "pathOption:wojownik:berserker:3:rzez",
  "pathOption:wojownik:pogromca:14:okrzyk_pogromcy",
  "pathOption:wojownik:pogromca:14:cel_gniewu",
  "pathOption:wojownik:wojownik_zywiolow:4:dary_zywiolow",
  "pathOption:wojownik:wojownik_zywiolow:13:wieksze_dary_zywiolow",
  "pathOption:wojownik:dziki_barbarzynca:4:mordercze_wycie",
  "pathOption:wojownik:karczemny_awanturnik:18:karczemna_bojka",
  "pathOption:paladyn:rycerz_srebrnej_dloni:11:sprawiedliwosc_i_pomsta",
  "pathOption:paladyn:kleryk_kuzni:13:cierpliwosc_i_skupienie",
  "pathOption:paladyn:rycerz_smierci:11:moc_krwi",
  "pathOption:paladyn:rycerz_smierci:22:obieg_mocy",
  "pathOption:lowca:lowca_glow:1:zacieklosc",
  "pathOption:lotr:zawodowiec:18:kontrakt",
  "pathOption:lotr:msciciel:3:obronca_ucisnionych",
  "pathOption:lotr:msciciel:17:zemsta",
  "pathOption:lotr:szybkostrzelny:3:motywacja",
  "pathOption:lotr:bukanier:23:usmiech_losu",
  "pathOption:kaplan:wyznawca_swietego_swiatla:7:odrzucenie_mroku",
  "pathOption:kaplan:wyznawca_swietego_swiatla:16:swiety_ogien",
  "pathOption:kaplan:kultysta_przedwiecznych_bogow:1:droga_obledu",
  "pathOption:kaplan:straznik_umarlych:1:moc_cmentarzy",
  "pathOption:mnich:droga_rownowagi:21:energiczny_pacyfista",
  "pathOption:mnich:droga_niebian:1:niebianskie_style",
  "pathOption:mnich:droga_piesci:8:obronca_swiata",
  "pathOption:mnich:droga_piesci:14:uzdrawiajaca_fala",
  "pathOption:mnich:droga_ziol:4:prawdziwy_detoks",
  "pathOption:mnich:droga_plomienia:3:rozgrzewka",
  "pathOption:mnich:droga_plomienia:3:rozgrzewajacy_alkohol",
  "pathOption:mnich:droga_plomienia:17:wewnetrzny_zar",
  "pathOption:mnich:droga_burzy_ziemi_i_ognia:13:przyplyw_esencji",
  "pathOption:druid:mieszkaniec_moczarow:8:zycie_moczarow",
  "pathOption:druid:grzybomanta:21:arcygrzybnia",
  "pathOption:druid:kaznodzieja_xaviusa:1:znamie_sargerasa",
  "pathOption:druid:nauki_cenariusa:17:rytual_arcydruida_zadanie",
  "pathOption:druid:druid_plomieni:16:przysiega_wladcy_plomieni_zadanie",
  "pathOption:szaman:mroczny_szaman:1:mistrz_ewolucji",
  "pathOption:szaman:mroczny_szaman:7:groteskowa_persona",
  "pathOption:szaman:medrzec_glebin:1:ukajajace_wody",
  "pathOption:czarnoksieznik:lowca_demonow:17:cienisty_calun",
  "pathOption:czarnoksieznik:lowca_demonow:17:wladza_nad_swoim_przeznaczeniem",
  "pathOption:czarnoksieznik:nekrolita:17:pomor",
  "pathOption:czarnoksieznik:czarownik_pustki:4:energia_z_pustki",
  "pathOption:czarnoksieznik:lamacz_umyslow:15:chaos_i_panika",
  "pathOption:czarnoksieznik:lamacz_umyslow:22:mroczna_triada",
  "pathOption:mag:technomag:11:mana_bomby",
  "pathOption:mag:wedrujacy_w_czasie:7:przejscie_czasoprzestrzenne",
  "pathOption:majster:goblinska_inzynieria:5:wybuch_niezbyt_kontrolowany",
  "ability:furia:podwojna_satysfakcja",
  "ability:orez:zwycieski_zryw",
  "ability:orez:prawdziwa_szarza",
  "ability:protekcja:plomienna_obrona",
  "ability:swiatlo:szerzenie_slowa",
  "ability:pomsta:zapal",
  "ability:strzelectwo:mierzony_strzal",
  "ability:strzelectwo:celne_oko",
  "ability:woda:orez_laski_oceanow",
  "ability:chodzacy_po_wietrze:ruch_to_zdrowie",
  "ability:chodzacy_po_wietrze:polaczenie_duszy",
  "ability:odnowienie:nasycenie",
  "ability:harmonia_zywiolow:znak_zywiolow",
  "ability:ogien:dar_sulfurona",
  "ability:dyscyplina:odnowienie",
  "ability:cierpienie:wyssanie_duszy",
  "ability:ksiega_mocy_tajemnych:wieksze_tajemne_pociski",
  "ability:rozbiorka:satysfakcja_ze_zniszczenia",
  "ability:wsparcie:perfekcyjne_zarzadzanie_czasem_i_srodkami_leczniczymi",
  "ability:fortyfikacja:energia_w_defensywie",
  "ability:czarna_ksiega_smierci:runy_smierci",
  "ability:ksiega_krwi:desperacka_regeneracja",
  "ability:ksiega_moczarow:krew_orzezwia_moczary",
  "ability:ksiega_zmierzchu:znak_czarnego_imperium",
  "ability:ksiega_harpunnika:zasoby_morz",
  "ability:ksiega_harpunnika:duch_wielkiego_morza",
  "ability:ksiega_harpunnika:harpun_i_tarcza",
  "ability:ksiega_pojedynkow:temperament",
  "talent:wojownik:20:empatyczny_gniew",
  "talent:wojownik:25:drugi_oddech",
  "talent:paladyn:20:konwersja_energii",
  "talent:kaplan:5:energia_z_pustki",
  "talent:druid:20:oslona_dziczy",
  "talent:druid:20:niebieskie_dziecko",
  "talent:czarnoksieznik:15:pozywka_z_zycia",
  "talent:mag:15:zmrozenie_krwi",
  "talent:mag:20:fluktuacje_zyly_swiata",
  "talent:majster:15:generator_na_korbke",
  "talent:krwowego_kultysty:25:kradziez_krwi",
];

const CHARGES: readonly string[] = [
  "ability:ludzie:determinacja",
  "ability:krolestwo_gilneas_ludzie_z_gilneas:determinacja",
  "ability:nieumarli_porzuceni_mieszkancy_lordaeronu:determinacja",
  "ability:mogu:potega_krola_grzmotu",
  "ability:saurokowie:lud_brutali",
  "ability:vrykule_nadmorskie_klany:atak_lupiezcy",
  "ability:tortollanie:pancerna_skorupa",
  "ability:orkowie:szal_bitewny",
  "ability:ogry_mok_nathal:szal_bitewny",
  "pathOption:lowca:wybraniec_dzikich_ostepow:21:potega_konstelacji",
  "pathOption:lotr:szybkostrzelny:14:strzelecka_satysfakcja",
  "pathOption:kaplan:wyznawca_swietego_swiatla:11:swiatlo_naaru",
  "pathOption:kaplan:kaplan_tytanow:11:przeplyw_mocy",
  "pathOption:kaplan:kaplan_tytanow:11:sprzezenie_tajemne",
  "pathOption:kaplan:kaplan_dzikich_bogow:1:opieka_bogow",
  "pathOption:kaplan:straznik_umarlych:8:ryty_auchenai_ow",
  "pathOption:kaplan:dziedzic_starozytnych:17:ksiegi_uldum",
  "pathOption:kaplan:kaplan_banku_swiatowego:10:slowo_cienia_wyzysk",
  "pathOption:kaplan:opiekun_swietych_plomieni:9:przybylem_oczyscic_te_kraine",
  "pathOption:mnich:droga_piesci:4:fala",
  "pathOption:druid:nauki_cenariusa:13:rownowaga_w_naturze",
  "pathOption:druid:adept_astromancji:1:materia_miedzygwiezdna",
  "pathOption:szaman:szaman_bitewny:3:furia_przodkow",
  "pathOption:szaman:medrzec_glebin:9:zamarzajace_nurty",
  "pathOption:szaman:mowca_duchow:1:duchowy_wir",
  "pathOption:szaman:mowca_duchow:8:rytualista",
  "pathOption:szaman:mowca_duchow:12:to_ten_totem",
  "pathOption:szaman:zaklinacz_bojowy:9:pieczec_ognia",
  "pathOption:szaman:zaklinacz_bojowy:9:pieczec_wody",
  "pathOption:szaman:zaklinacz_bojowy:9:pieczec_wiatru",
  "pathOption:szaman:zaklinacz_bojowy:9:pieczec_ziemi",
  "pathOption:szaman:goblinska_szkola_szamanizmu:10:totem_hydrologiczny_mistrzostwo_zywiolu",
  "pathOption:czarnoksieznik:nekrolita:17:infuzja",
  "pathOption:czarnoksieznik:plugawiciel_krwi:1:zasilenie_zyciem",
  "pathOption:mag:akolita_kultu_potepionych:18:sluga_chlodu_i_ciemnosci",
  "pathOption:mag:spaczony_mag:20:piromanta",
  "pathOption:mag:piromanta:4:ogien_dzikosci",
  "pathOption:mag:alchemik:9:energetyczne_lekarstwa",
  "pathOption:mag:alchemik:12:poznanie_szerszej_prawdy",
  "pathOption:mag:technomag:7:przegrzanie",
  "pathOption:mag:zaklinacz_bojowy:9:pieczec_lodu",
  "pathOption:mag:zaklinacz_bojowy:9:pieczec_tajemna",
  "pathOption:mag:zaklinacz_bojowy:9:pieczec_ognia",
  "pathOption:mag:wedrujacy_w_czasie:1:skradziony_czas",
  "pathOption:majster:gnomia_inzynieria:4:perfekcjonizm",
  "pathOption:majster:gnomia_inzynieria:9:perfekcyjna_symetria",
  "ability:furia:pragnienie_juchy",
  "ability:ochrona:niezachwiany_obronca",
  "ability:pomsta:moc_pomsty",
  "ability:strzelectwo:staly_grunt",
  "ability:zabojstwo:skrytobojca",
  "ability:mistrzostwo_cieni:zabojcza_kombinacja",
  "ability:swiatlo_kaplana:boski_hymn",
  "ability:dyscyplina:kontrola_nad_soba",
  "ability:cien:slowo_cienia_widmo_spoza_czasu",
  "ability:dzikosc:zelaznokora_skora",
  "ability:harmonia_zywiolow:zasoby_rytualne",
  "ability:powietrze:natarcie_burzy",
  "ability:ziemia:starozytna_sila",
  "ability:woda:przyplyw",
  "ability:zniszczenie:niestabilnosc_dusz",
  "ability:ksiega_ognia:nagrzewanie",
  "ability:ksiega_mrozu:lodowe_sople",
  "ability:ksiega_mrozu:lodowe_wlocznie",
  "ability:ksiega_mocy_tajemnych:mistrzostwo_energii",
  "ability:inzynieria_ogolna:wiekszy_zlom",
  "ability:rozbiorka:specyfikacja_broni_karabin_maszynowy",
  "ability:wsparcie:analiza_postepowania_leczniczego",
  "ability:wsparcie:oslepiajace_flary",
  "ability:czarna_ksiega_smierci:natarcie_lodowca",
  "ability:czarna_ksiega_smierci:mroczne_porazenie",
  "ability:ksiega_magii_chaosu:serce_demona",
  "ability:ksiega_paktow:duchowe_transakcje",
  "ability:ksiega_paktow:obrot_kruczkow_prawnych",
  "ability:ksiega_kosmosu:ucielesnienie_magii_tajemnej",
  "ability:ksiega_zmierzchu:zasoby_rytualne",
  "talent:lotr:25:komfort_przede_wszystkim",
  "talent:paladyn:25:ladunek_antymagiczny",
];

const SHEET_NUMBERS: readonly string[] = [
  "pathOption:lotr:bukanier:1:zycie_portowe",
  "pathOption:druid:mieszkaniec_moczarow:1:bagienne_zycie",
  "pathOption:szaman:bagienny_pustelnik:1:bagienne_zycie",
  "ability:pandareni:dusza_podroznika",
  "ability:eteryczni:cialo_z_energii",
  "ability:murloki:dlugim_marszem_zycie_jest",
  "ability:koboldy:swiecunia",
  "pathOption:wojownik:pogromca:1:harpun",
  "pathOption:wojownik:pogromca:10:orez_pogromcy_specjalizacja_orez",
  "pathOption:wojownik:kowal_wojenny:8:sila_przygotowania",
  "pathOption:wojownik:dziki_barbarzynca:22:bratnia_dusza",
  "pathOption:wojownik:zolnierz_upadlych:19:odrzucenie_smiertelnosci",
  "pathOption:paladyn:obronca:7:prowadzace_swiatlo",
  "pathOption:paladyn:obronca:12:ksiega_modlitw",
  "pathOption:paladyn:rycerz_smierci:6:godzina_smierci",
  "pathOption:lotr:przedsiebiorca:1:przyszlosciowe_umiejetnosci",
  "pathOption:lotr:szef_kuchni:1:noz_szefa_kuchni",
  "pathOption:kaplan:straznik_umarlych:12:tozsamy_efekt",
  "pathOption:mnich:droga_niebian:1:niebianskie_style",
  "pathOption:mnich:droga_ziol:19:kolekcjoner_panaceum",
  "pathOption:mnich:droga_pokoju:18:rozwijajaca_sztuka",
  "pathOption:druid:nauki_cenariusa:3:bliskosc_natury",
  "pathOption:szaman:stroz_duchow_dziczy:13:ryty_dzikich_duchow",
  "pathOption:czarnoksieznik:prawnik_z_piekla_rodem:7:zlotousty",
  "pathOption:czarnoksieznik:prawnik_z_piekla_rodem:13:twarde_prawo_ale_prawo",
  "pathOption:mag:mag_dalaranu:1:autorytet_kirin_tor",
  "pathOption:mag:mag_dalaranu:1:ksiega_zaklec",
  "pathOption:majster:inzynieria_draenei:12:madrosc_wygnanych",
  "pathOption:majster:tytaniczna_inzynieria:17:pradawna_wiedza",
  "ability:swiatlo:nauki_milosierdzia",
  "ability:gorzelnik:czysty_umysl_brak_zmartwien",
  "ability:ziemia:sila_z_ziemi",
  "ability:zakazana_ksiega_nekromancji:filakterium",
  "ability:ksiega_magii_chaosu:wola_lamiaca_przeznaczenie",
  "ability:wielka_ksiega_grzybow:zgrzybialy_osobnik",
  "talent:druid:15:oczy_ziemi",
  "talent:szaman:25:wybraniec_wladcy_zywiolow",
  "talent:czarnoksieznik:5:grymuar",
  "pathOption:wojownik:wojownik_zywiolow:7:barbarzynca",
  "pathOption:paladyn:smoczy_czempion:19:smocze_oltarze",
  "pathOption:lotr:zawodowiec:1:sila_strzalu",
  "pathOption:lotr:msciciel:8:pancerz_sprawiedliwosci",
  "pathOption:mnich:droga_rownowagi:7:dobrze_wywazony_kij",
];

/** Entries of the lists above that the app counts in part: what is left for the player. */
const PARTS: Readonly<Record<string, string>> = {
  "pathOption:wojownik:pogromca:1:harpun": "Obrażenia Harpuna",
  "pathOption:wojownik:pogromca:10:orez_pogromcy_specjalizacja_orez":
    "Obrażenia dwuręcznego Harpuna",
  "pathOption:lotr:szef_kuchni:1:noz_szefa_kuchni": "Czas Porcjowania Mięsa",
  "pathOption:mag:mag_dalaranu:1:ksiega_zaklec":
    "Pula PU i zmiana zaklęć w księdze",
  "talent:czarnoksieznik:5:grymuar": "Pula PU i wymiana zaklęć w Grymuarze",
  "pathOption:mnich:droga_ziol:19:kolekcjoner_panaceum":
    "Drugi rzut na efekt mikstury",
  "pathOption:wojownik:wojownik_zywiolow:7:barbarzynca":
    "Dodatkowa reakcja i szanse zdolności",
  "ability:smoczy_sluzebnicy:dziedzictwo_porzadku":
    "Pierwsze Szaleństwo w ciągu dnia",
  "pathOption:czarnoksieznik:nekrolita:17:pomor": "Energia po śmierci celu",
  "pathOption:szaman:mowca_duchow:8:rytualista": "Pula Rytualna",
  "ability:ksiega_kosmosu:ucielesnienie_magii_tajemnej":
    "Kosmiczna Moc i obrażenia od Mocy Tajemnej",
  "pathOption:lotr:bukanier:1:zycie_portowe":
    "STA i Współczynnik Doświadczenia za księgi",
  "ability:czarna_ksiega_smierci:runy_smierci":
    "Moc Runiczna po śmierci istoty",
  "ability:eteryczni:cialo_z_energii": "SPT bez zasobu Energii",
  "ability:murloki:dlugim_marszem_zycie_jest": "Rozmiar i Szarża Grabieżcy",
  "pathOption:wojownik:zolnierz_upadlych:19:odrzucenie_smiertelnosci":
    "Utrata bonusu rasowego",
  "pathOption:lotr:przedsiebiorca:1:przyszlosciowe_umiejetnosci":
    "Reputacja i Punkt Przygotowania",
  "pathOption:mag:mag_dalaranu:1:autorytet_kirin_tor":
    "Współczynnik Doświadczenia",
  "pathOption:czarnoksieznik:prawnik_z_piekla_rodem:7:zlotousty":
    "PU na Księgę Paktów",
  "pathOption:majster:tytaniczna_inzynieria:17:pradawna_wiedza": "Dar tytana",
  "ability:swiatlo:nauki_milosierdzia": "Kara do obrażeń",
  "ability:ziemia:sila_z_ziemi": "STA przy jedynym Mistrzostwie",
  "ability:wielka_ksiega_grzybow:zgrzybialy_osobnik": "Energia po awansach",
  "pathOption:druid:grzybomanta:21:arcygrzybnia": "Życie z Grzybów",
  "pathOption:paladyn:rycerz_smierci:11:moc_krwi": "Życie za trafienie",
  "pathOption:lowca:wybraniec_dzikich_ostepow:21:potega_konstelacji":
    "Ładunki Konstelacji",
  "ability:vrykule_ymirjar:wola_nieumarlego": "Życie po Punkcie Przeznaczenia",
  "ability:jinyu:harmonia_wod": "Energia i Szaleństwo",
  "ability:orez:prawdziwa_szarza": "Gniew",
  "ability:ksiega_pojedynkow:temperament": "Gniew za trafienie",
  "ability:ksiega_harpunnika:zasoby_morz": "Gniew za trafienie",
  "ability:koboldy:swiecunia": "Odwaga przy palącej się Świecuni",
  "pathOption:wojownik:pogromca:14:okrzyk_pogromcy": "Triumf",
  "pathOption:lowca:lowca_glow:1:zacieklosc": "Gniew",
  "pathOption:kaplan:wyznawca_swietego_swiatla:7:odrzucenie_mroku":
    "Szaleństwo",
  "pathOption:kaplan:straznik_umarlych:1:moc_cmentarzy":
    "Punkt Przeznaczenia po walce",
  "pathOption:druid:kaznodzieja_xaviusa:1:znamie_sargerasa": "Szaleństwo",
  "pathOption:druid:nauki_cenariusa:17:rytual_arcydruida_zadanie": "Nordrassil",
  "pathOption:mag:technomag:11:mana_bomby": "Energia i Lodowe Sople",
  "pathOption:kaplan:wyznawca_swietego_swiatla:11:swiatlo_naaru":
    "Premia do leczenia",
  "pathOption:kaplan:straznik_umarlych:8:ryty_auchenai_ow": "Fragmenty Duszy",
  "pathOption:kaplan:opiekun_swietych_plomieni:9:przybylem_oczyscic_te_kraine":
    "Przywrócone Życie",
};

/** Entries that need words of their own. */
const WORDED: Readonly<Record<string, ManualEntry>> = {
  "ability:furia:stan_berserkera": {
    hint: "Po otrzymaniu obrażeń dodaj Gniew na pasku.",
  },
  "ability:ksiega_pojedynkow:pozycja_bojowa": {
    hint: "Dodaj dodatkowy Gniew za atak podstawowy na pasku.",
  },
  "ability:woda:dar_tronu_glebin": {
    hint: "Zwiększ Życie Żywiołaka na początku tury.",
  },
  "ability:wladza_nad_zwierzetami:aspekt_geparda": {
    part: "Towarzysz",
    hint: "Dolicz premię do ruchu Towarzysza.",
  },
  "ability:ksiega_kosmosu:wywyzszenie_konstelara": {
    part: "Obrażenia i leczenie",
    hint: "Obrażenia odejmuj od Energii. Efekt, który przywraca Życie, daje połowę tej wartości jako Energię (minimum 1). Dodaj ją na pasku.",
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

const KINDS: readonly [ids: readonly string[], hint: string][] = [
  [
    POINTS,
    "Aplikacja nie wie, kiedy ten efekt działa. Punkty dodaj lub odejmij na pasku.",
  ],
  [
    CHARGES,
    "Aplikacja nie liczy tych ładunków. Dodaj na nie własny zasób (ołówek przy Zasobach) albo zapisuj stan w notatce zdolności.",
  ],
  [
    SHEET_NUMBERS,
    "Karta nie dodaje tej premii do statystyk. Dolicz ją samodzielnie.",
  ],
];

const listed: Record<string, ManualEntry> = {};
for (const [ids, hint] of KINDS)
  for (const id of ids) {
    const before = listed[id]?.hint;
    listed[id] = {
      ...(PARTS[id] ? { part: PARTS[id] } : {}),
      hint: before ? `${before} ${hint}` : hint,
    };
  }

export const MANUAL_ENTRIES: Readonly<Record<string, ManualEntry>> = {
  ...listed,
  ...WORDED,
};
