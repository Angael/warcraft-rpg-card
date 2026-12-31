/**
 * Why: the app counts a lot by itself, so an owned entry whose effect the player has to count says so, with what is
 * left to do. Reviewed over the whole catalog (2026-12-24), in three kinds:
 * - `POINTS`: points of the character's own that come or go by themselves, on a turn or an event the app cannot see
 *   (what comes from the flow of turns alone is counted: packages/campaign › renewalRules.ts);
 * - `CHARGES`: what an ability builds up with no bar on the sheet. Charges with a bar say themselves what the player
 *   adds to them (`byHand` in packages/handbook › charges.ts); `CHARGE_SOURCES` are other entries that feed those;
 * - `SHEET_NUMBERS`: standing bonuses to numbers the sheet shows, which it does not add: they hang on what is worn,
 *   on items the app does not know, on a companion, or need a pool of their own. A bonus that is always on is never
 *   here: it belongs in the entry's grants, also when it grows with another number (`per`).
 * Not here, because the player already has them in hand: costs and effects of activated abilities, optional extra
 * costs, uses per day, situational bonuses to a roll or damage, and what only allies or summoned beings get.
 * An effect that becomes a handbook grant or a renewal rule leaves the list. Keyed by handbook entry id.
 * Use in: ManualMark. Keep out: rule texts (the handbook has them).
 */
import { CHARGE_RULES } from "@wrpg/handbook";

export interface ManualEntry {
  /** The part that is the player's, when the app counts the rest of the entry. */
  part?: string;
  hint: string;
  /** Its charges have a bar: the player only adds what the app cannot see. */
  onBar?: true;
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
  "pathOption:szaman:mroczny_szaman:7:groteskowa_persona",
  "pathOption:szaman:medrzec_glebin:1:ukajajace_wody",
  "pathOption:czarnoksieznik:lowca_demonow:17:cienisty_calun",
  "pathOption:czarnoksieznik:lowca_demonow:17:wladza_nad_swoim_przeznaczeniem",
  "pathOption:czarnoksieznik:nekrolita:17:pomor",
  "pathOption:czarnoksieznik:czarownik_pustki:4:energia_z_pustki",
  "pathOption:czarnoksieznik:lamacz_umyslow:15:chaos_i_panika",
  "pathOption:czarnoksieznik:lamacz_umyslow:22:mroczna_triada",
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

/** Charges an entry adds to a bar that another entry gives (packages/handbook › charges.ts). */
const CHARGE_SOURCES: Readonly<Record<string, readonly [string, string]>> = {
  "pathOption:kaplan:straznik_umarlych:8:ryty_auchenai_ow": [
    "Fragmenty Duszy",
    "Dodaj 1 na koniec tury, w której uzdrowisz sojusznika.",
  ],
  "pathOption:mag:akolita_kultu_potepionych:18:sluga_chlodu_i_ciemnosci": [
    "Fragmenty Duszy",
    "Dodaj 2 za co trzecie spowolnienie wroga.",
  ],
  "pathOption:szaman:mowca_duchow:12:to_ten_totem": [
    "Wir Duchów",
    "Dodaj 1 na koniec tury, gdy masz co najmniej dwa totemy.",
  ],
  "pathOption:szaman:goblinska_szkola_szamanizmu:10:totem_hydrologiczny_mistrzostwo_zywiolu":
    ["Przypływ", "Dodaj ładunek, gdy totem zadziała."],
  "pathOption:majster:gnomia_inzynieria:9:perfekcyjna_symetria": [
    "Perfekcjonizm",
    "Dodaj ładunek za wynik z dwiema takimi samymi cyframi.",
  ],
  "pathOption:mag:technomag:11:mana_bomby": [
    "Energia i Lodowe Sople",
    "Dodaj je po wybuchu na paskach.",
  ],
  "ability:ksiega_mrozu:lodowe_wlocznie": [
    "Lodowe Sople",
    "Dodaj 2, gdy trzy sople trafią jednego wroga.",
  ],
  "ability:czarna_ksiega_smierci:natarcie_lodowca": [
    "Lodowe Sople",
    "Dodaj 1, gdy dwa ataki podstawowe trafią tego samego wroga w jednej turze.",
  ],
  "ability:czarna_ksiega_smierci:mroczne_porazenie": [
    "Lodowe Sople",
    "Dodaj 1 po „Ugryzieniu Zimy” z wynikiem 1–40 na spowolnionym celu.",
  ],
  "ability:ksiega_paktow:obrot_kruczkow_prawnych": [
    "Szczodrość Pracodawcy",
    "Dodaj 1, gdy kończysz dzień z 2 Punktami Przygotowania.",
  ],
  "talent:lotr:25:komfort_przede_wszystkim": [
    "Zabójcza Kombinacja",
    "Dodaj 1 na koniec tury bez wroga w promieniu 8 j.",
  ],
};

/** What builds up over a few uses or turns, and has no bar. */
const CHARGES: readonly string[] = [
  "ability:orkowie:szal_bitewny",
  "ability:ogry_mok_nathal:szal_bitewny",
  "pathOption:kaplan:wyznawca_swietego_swiatla:11:swiatlo_naaru",
  "pathOption:kaplan:dziedzic_starozytnych:17:ksiegi_uldum",
  "pathOption:kaplan:opiekun_swietych_plomieni:9:przybylem_oczyscic_te_kraine",
  "pathOption:druid:nauki_cenariusa:13:rownowaga_w_naturze",
  "pathOption:szaman:mowca_duchow:8:rytualista",
  "pathOption:mag:piromanta:4:ogien_dzikosci",
  "pathOption:mag:alchemik:9:energetyczne_lekarstwa",
  "pathOption:mag:alchemik:12:poznanie_szerszej_prawdy",
  "pathOption:mag:technomag:7:przegrzanie",
  "ability:dzikosc:zelaznokora_skora",
  "ability:harmonia_zywiolow:zasoby_rytualne",
  "ability:zniszczenie:niestabilnosc_dusz",
  "ability:ksiega_magii_chaosu:serce_demona",
  "ability:ksiega_zmierzchu:zasoby_rytualne",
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
  "pathOption:szaman:stroz_duchow_dziczy:13:ryty_dzikich_duchow",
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
  "pathOption:mnich:droga_rownowagi:7:dobrze_wywazony_kij",
  "pathOption:mnich:droga_ostrza:1:szybkosc_ostrza",
  "pathOption:lowca:treser_cyrkowy:1:bicz_tresera",
  "talent:krwowego_kultysty:5:talizman_krwi",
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
  "pathOption:majster:tytaniczna_inzynieria:17:pradawna_wiedza": "Dar tytana",
  "ability:swiatlo:nauki_milosierdzia": "Kara do obrażeń",
  "ability:ziemia:sila_z_ziemi": "STA przy jedynym Mistrzostwie",
  "ability:wielka_ksiega_grzybow:zgrzybialy_osobnik": "Energia po awansach",
  "pathOption:druid:grzybomanta:21:arcygrzybnia": "Życie z Grzybów",
  "pathOption:paladyn:rycerz_smierci:11:moc_krwi": "Życie za trafienie",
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
  "pathOption:kaplan:wyznawca_swietego_swiatla:11:swiatlo_naaru":
    "Premia do leczenia",
  "pathOption:kaplan:opiekun_swietych_plomieni:9:przybylem_oczyscic_te_kraine":
    "Przywrócone Życie",
};

/** Entries that need words of their own. */
const WORDED: Readonly<Record<string, ManualEntry>> = {
  "pathOption:kaplan:opiekun_swietych_plomieni:18:infulat": {
    hint: "Dolicz 1/10 szansy Przekonywania do Energii i +5 do umiejętności interpersonalnych.",
  },
  "pathOption:kaplan:opiekun_swietych_plomieni:14:samobiczowanie": {
    hint: "Przez dobę odejmuj 15% maksymalnego Życia i dolicz +1 do obrażeń od Ognia i Mocy Świętej.",
  },
  "talent:lowca:20:inicjacja": {
    hint: "Do Szarży dolicz +1d4 obrażeń i 5% szansy na trafienie krytyczne.",
  },
  "ability:taureni_taureni_wysokogorscy:dar_cenariusa": {
    part: "Szansa Szarży",
    hint: "Szarża ma +15 do szansy zamiast +10.",
  },
  "pathOption:lowca:treser_cyrkowy:1:mistrzostwo_zonglowania": {
    hint: "Gdy żonglujesz, odejmij 25 od szans innych akcji i 1/2/2 od ruchów.",
  },
  "pathOption:lotr:blazen:1:mistrzostwo_zonglowania": {
    hint: "Gdy żonglujesz, odejmij 25 od szans innych akcji i 1/2/2 od ruchów.",
  },
  "pathOption:lotr:komandos:22:jak_duch": {
    hint: "Dolicz +5 Szybkości po starcie z Ukrycia, a w magicznym Ukryciu +2 Odporności na Magię i ruch +1/+1/+3.",
  },
  "pathOption:paladyn:rycerz_srebrnej_dloni:11:wzor_cnot": {
    hint: "Przy 0 Szaleństwa dolicz +5 do szans akcji i 2% szansy na trafienie krytyczne.",
  },
  "pathOption:druid:druid_koszmaru:15:cialo_koszmarow": {
    part: "Bonus wybranej formy",
    hint: "Dolicz bonus formy, którą wybierzesz. Resztę liczy aplikacja.",
  },
  "pathOption:czarnoksieznik:sluzebnik_legionu:5:rytual_ofiarny": {
    hint: "Przez dobę dolicz +5 do wszystkich Cech.",
  },
  "pathOption:majster:krasnoludzka_inzynieria:7:specjalizacja_bron_biala": {
    hint: "W walce wręcz dolicz 3% szansy na trafienie krytyczne.",
  },
  "ability:wladza_nad_zwierzetami:drapieznik_doskonaly": {
    hint: "Przy ofensywnym Towarzyszu dolicz sobie 3% szansy na trafienie krytyczne.",
  },
  "ability:cien:zanikanie": {
    hint: "Dolicz +1 Pancerza do początku następnej tury.",
  },
  "ability:ksiega_ognia:plomien_feniksa": {
    hint: "Dolicz +2 Odporności na Magię, a w dwóch kolejnych turach odejmij po 1.",
  },
  "talent:lowca:25:aspekt_zelaznego_jastrzebia": {
    part: "Zasięg i trafienie krytyczne z daleka",
    hint: "Dolicz +2 j. zasięgu, a od 10 j. także 1/10 BS do szansy na trafienie krytyczne.",
  },
  "ability:swiatlo_kaplana:pontyfikat": {
    hint: "Po 4 awansach dolicz 1/20 CHA % szansy na trafienie krytyczne.",
  },
  "ability:inzynieria_ogolna:zawodowy_inzynier": {
    part: "Awanse",
    hint: "Po 3 i 9 awansach dodaj po 1 Punkcie Przygotowania.",
  },
  "ability:nagi_myrmidon:sila_nazjatar": {
    part: "Zwiadowca i Anomalia",
    hint: "Zwiadowca: +1 BS i PER za każdy poziom Sztuki Przetrwania. Anomalia: wpisz wybraną Mutację.",
  },
  "ability:dzikosc:forma_jelenia": {
    part: "Szarża i duży ruch",
    hint: "Szarża zadaje 1d4+1/10 AGY więcej. Gdy masz ruch co najmniej 5/8/13, dolicz do niego +1/+2/+4.",
  },
  "pathOption:czarnoksieznik:imp_onujacy_czarownik:4:prawdziwi_przyjaciele": {
    hint: "Przy co najmniej 5 Impach dolicz +10 Odwagi i +5 do szans akcji ofensywnych.",
  },
  "pathOption:paladyn:sloncowierca:21:straznik_dnia": {
    hint: "W świetle dnia dolicz +1 Pancerza i 1/20 SPT do obrażeń zdolności.",
  },
  "pathOption:paladyn:sloncowierca:16:sloneczny_wojownik": {
    hint: "W świetle dnia dolicz +6 do szans akcji i 3% szansy na trafienie krytyczne.",
  },
  "talent:mnich:20:pospiech_do_sukcesu": {
    hint: "Przez 3 pierwsze tury walki dolicz +5 do szans akcji ofensywnych, 2% szansy na trafienie krytyczne i +1 Odporności na Magię.",
  },
  "pathOption:mnich:droga_rownowagi:10:wiatr_wiatr_jak_podloga": {
    hint: "Masz 15% szansy na blok strzałów i pocisków.",
  },
  "ability:gnolle:taktyka_stadna": {
    hint: "Gdy w promieniu 4 j. masz co najmniej 2 sojuszników, dolicz +1 Pancerza i +4 do Uniku.",
  },
  "talent:druid:25:konstelacja": {
    hint: "Powyżej 2/3 Energii dolicz 2+1/20 SPT do obrażeń zdolności.",
  },
  "ability:saurokowie:lud_brutali": {
    part: "Premie z Brutalności",
    hint: "Trafienie krytyczne: −4% przy 0–1, +3% przy 2–5, +4% przy 6–7. Szansa akcji ofensywnych: −5% przy 0–1, +5% przy 6–7.",
  },
  "talent:czarnoksieznik:15:demoniczne_opetanie": {
    hint: "Za każdą opętaną istotę odejmij 2 od maksymalnej Energii (4 za Pomniejszego Demona).",
  },
  "ability:czarna_ksiega_smierci:mroczna_sztuka_kontroli_zmarlych": {
    hint: "Za każde takie Zwłoki odejmij 2 od maksymalnej Energii.",
  },
  "ability:zakazana_ksiega_nekromancji:mroczna_sztuka_kontroli_zmarlych": {
    hint: "Za każde takie Zwłoki odejmij 2 od maksymalnej Energii.",
  },
  "ability:harmonia_zywiolow:harmonia_zywiolakow": {
    hint: "Przy Żywiołaku na stałe odejmij 6 od maksymalnej Energii.",
  },
  "ability:ksiega_zmierzchu:wyzwolone_zywiolaki": {
    hint: "Przy Żywiołaku na stałe odejmij 4 od maksymalnej Energii.",
  },
  "ability:ksiega_magii_chaosu:esencja_demona": {
    part: "Pozostałe talenty",
    hint: "Mistrzostwo Zniszczenia liczy aplikacja. Premię innego talentu dolicz w Formie Demona.",
  },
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
    hint: "Obrażenia odejmuj od Energii. Leczenie dodaje jej połowę swojej wartości (minimum 1).",
  },
  "pathOption:wojownik:berserker:23:niepohamowany_szal": {
    part: "Podwojony Gniew",
    hint: "W szale dodaj drugie tyle Gniewu na pasku.",
  },
  "ability:cien:forma_cienia": {
    part: "Forma Pustki",
    hint: "Za każdą turę odejmij na pasku punkt Energii lub Życia.",
  },
  "ability:zakazana_ksiega_nekromancji:udreczone_fragmenty": {
    hint: "Punkt Życia lub Energii na koniec tury dodaj na pasku.",
  },
  "pathOption:mag:akolita_kultu_potepionych:22:nekrolord": {
    hint: "Życie i Energię na koniec tury dodaj na pasku.",
  },
  "pathOption:majster:inzynieria_plagi:12:duma_konstruktora": {
    part: "Fragment Dusz, Osłona i Szaleństwo",
    hint: "Życie, Energię i Kondycję dodaje aplikacja, resztę dodaj na paskach.",
  },
};

const KINDS: readonly [ids: readonly string[], hint: string][] = [
  [POINTS, "Gdy ten efekt zadziała, dodaj lub odejmij punkty na pasku."],
  [
    CHARGES,
    "Zapisuj stan w notatce zdolności albo dodaj własny zasób (ołówek przy Zasobach).",
  ],
  [SHEET_NUMBERS, "Tej premii nie ma w statystykach. Dolicz ją samodzielnie."],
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

for (const { name, from, byHand } of Object.values(CHARGE_RULES))
  if (byHand)
    for (const id of from)
      listed[id] = { part: name, hint: byHand, onBar: true };
for (const [id, [part, hint]] of Object.entries(CHARGE_SOURCES))
  listed[id] = { part, hint, onBar: true };

export const MANUAL_ENTRIES: Readonly<Record<string, ManualEntry>> = {
  ...listed,
  ...WORDED,
};
