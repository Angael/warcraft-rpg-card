import { POOL_IDS, RENEWAL_RULES } from "@wrpg/campaign";
/**
 * Nothing in the handbook that changes a resource may be missed: every entry `renewalSentences` finds is counted
 * (renewalRules), reminded (renewalReminders) or listed here with the reason why neither is needed.
 */
import { HANDBOOK_ENTRIES } from "@wrpg/handbook";
import { describe, expect, it } from "vitest";
import { EVENT_REMINDERS, MAXIMUM_REMINDERS } from "./renewalReminders";
import { renewalSentences } from "./renewalText";

const REVIEWED: Record<string, readonly string[]> = {
  "The resource's own rule, counted by the pools (resources.ts, renewal.ts) or by the maxima (engine)":
    [
      "rule:cechy_i_statystyki",
      "keyword:energia",
      "keyword:kondycja",
      "keyword:punkty_przeznaczenia",
      "keyword:punkty_przygotowania",
      "rule:niepowodzenie_rzucania_zdolnosci",
      "pathOption:wojownik:rycerz:1:swiety_wojownik",
      "pathOption:wojownik:wojownik_zywiolow:1:moc_zywiolow",
      "pathOption:wojownik:karczemny_awanturnik:1:pijak",
      "pathOption:wojownik:zwojownik:1:kompetencje_na_pismie",
      "pathOption:wojownik:technologiczna_piechota:1:zasilanie",
      "ability:zarodnikowce:magia_zarodnikow",
      "pathOption:lowca:jazda_partyzancka:1:bliskozasiegowiec",
      "pathOption:mnich:droga_ostrza:1:mistrzostwo_oreza",
    ],
  "The maximum is a grant: the engine counts it": [
    "pathOption:lowca:wybraniec_dzikich_ostepow:6:znaki_na_niebie",
    "pathOption:kaplan:prorok:19:ten_ktory_odmienia_kolej_rzeczy",
    "pathOption:szaman:prorok:19:ten_ktory_odmienia_kolej_rzeczy",
    "pathOption:kaplan:straznik_umarlych:8:sluzba_bostwu_smierci",
    "pathOption:kaplan:dziedzic_starozytnych:11:straz_obelisku_slonca",
    "pathOption:kaplan:dziedzic_starozytnych:11:kroniki_obelisku_ksiezyca",
    "pathOption:druid:kaznodzieja_xaviusa:7:klatwa_satyra",
    "pathOption:szaman:stroz_duchow_dziczy:7:piesn_duchow",
    "pathOption:mag:spaczony_mag:12:plomien_i_bol",
    "pathOption:mag:magiczne_ostrze:7:pancerze_lekkie",
    "pathOption:mag:magiczne_ostrze:12:gotowe_znaki",
    "pathOption:mag:alchemik:12:zielarz_doskonaly",
    "pathOption:mag:technomag:1:podreczny_warsztat",
    "talent:lotr:5:treningi_sprawnosciowe",
    "talent:lotr:15:szybka_trutka",
    "talent:kaplan:5:ukoronowanie_wiary",
    "talent:mnich:5:madrosc_weza",
    "talent:czarnoksieznik:25:mistrz_magii_otchlani",
    "talent:mag:5:tajemny_intelekt",
    "pathOption:wojownik:piesniarz_bitewny:1:ciezka_muzyka_nie_pancerz",
  ],
  "Not a gain of the character's resource: flavour, a price, a condition or another number":
    [
      "ability:eteryczni:cialo_z_energii",
      "pathOption:kaplan:straznik_umarlych:16:calun_zmarlych",
      "origin:wysokie_elfy:krwawe_elfy_laska_slonca",
      "ability:furbolgi:lud_lasow",
      "ability:nieumarli:wola_nieumarlego",
      "ability:vrykule_ymirjar:wola_nieumarlego",
      "ability:zakazana_ksiega_nekromancji:mroczne_wskrzeszenie",
      "pathOption:lowca:jazda_partyzancka:12:skok_gniewu",
      "pathOption:lotr:przedsiebiorca:3:trzeci",
      "pathOption:lotr:przedsiebiorca:9:filia",
      "pathOption:kaplan:wyznawca_swietego_swiatla:7:odrzucenie_mroku",
      "pathOption:mnich:droga_plomienia:21:furia_ognistych_kopniec",
      "pathOption:druid:grzybomanta:12:grzybicza_opatrznosc",
      "pathOption:druid:kaznodzieja_xaviusa:1:znamie_sargerasa",
      "pathOption:szaman:mowca_duchow:8:wierzchowiec_duchow",
      "pathOption:czarnoksieznik:prawnik_z_piekla_rodem:7:jeden_swiadek_zaden_swiadek",
      "pathOption:czarnoksieznik:lamacz_umyslow:12:wypaczenie_mentalne",
      "pathOption:majster:inzynieria_draenei:22:aktywacja_sieci_obronnej",
      "pathOption:szaman:mroczny_szaman:1:mistrz_ewolucji",
      "pathOption:szaman:wiedzma:8:soki_przyjaciela",
      "ability:orez:heroiczny_cios",
      "talent:wojownik:20:empatyczny_gniew",
      "ability:ochrona:niezlamany_duch",
      "ability:mistrzostwo_cieni:cieniste_rozprucie",
      "ability:swiatlo_kaplana:skarbnica_wiary",
      "talent:kaplan:25:skraj_szalenstwa",
      "ability:tkanie_mgiel:odrodzenie_smoka_przyczajone_szczescie",
      "ability:rownowaga:gniew",
      "ability:odnowienie:odnowienie_zycia",
      "talent:druid:25:konstelacja",
      "ability:magia_uniwersalna:telekineza",
      "ability:magia_uniwersalna:ukazanie_mysli",
      "ability:wsparcie:defibrylacja",
      "ability:wsparcie:mechanizm_stacja_leczenia_obszarowego",
      "ability:wsparcie:protokol_szokowego_uzdrowienia",
      "ability:fortyfikacja:ufortyfikowane_stacje",
      "ability:czarna_ksiega_smierci:wstega_smierci",
      "talent:rycerz_smierci:20:szkieletowy_giermek",
      "talent:paladyn:15:upadek_gory",
      "ability:wielka_ksiega_grzybow:grzybiczy_los",
      "ingredient:felwzrost",
      "ability:ksiega_paktow:obrot_kruczkow_prawnych",
      "supplement:suplement_kowala",
      "pathOption:paladyn:rycerz_srebrnej_dloni:22:poszukiwanie_srebrnej_dloni",
    ],
  "Another creature's resource (a companion, a mount, a summon), which the sheet does not keep":
    [
      "pathOption:lowca:wybraniec_dzikich_ostepow:16:walacy_sie_niebosklon",
      "pathOption:druid:mieszkaniec_moczarow:8:magia_z_bagna",
      "ability:demonologia:mistrzostwo_przywolania_pomniejszego_demona",
      "ability:zakazana_ksiega_nekromancji:niewrazliwosc_nieumarlych",
      "ability:ksiega_manewrow_jezdzieckich:jezdziecka_koordynacja",
      "ability:woda:dar_tronu_glebin",
      "recipe:suplement_szalonego_naukowca_przelomowe_ulepszenia:pene_opancerzenie_ciezkiego_metalu",
      "recipe:suplement_szalonego_naukowca_ciag_dalszy:operacja_hybrydyzacja",
      "ability:ksiega_paktow:umowa_wzmocnienie_potegi",
    ],
  "An item, a potion or an enchantment: used once or worn, never owned as an ability; the dialog says to add it by hand":
    [
      "recipe:mniejsza_mikstura_energii",
      "recipe:mikstura_energii",
      "recipe:wieksza_mikstura_energii",
      "recipe:mikstura_szybkich_nog",
      "recipe:mikstura_ekstremalnej_gibkosci",
      "recipe:zaklecie_sila_ziemi",
      "recipe:zaklecie_broni_przyplyw_mocy",
      "recipe:zaklecie_moc_ziemi",
      "recipe:zaklecie_wszechpotega_ziemi",
      "recipe:nad_zaklecie_rozerwanie_mocy_fel",
      "item:runa_konwersji",
      "item:akumulator_magiczny",
    ],
};

const entryId = (id: string) => id.split("#")[0] as string;
const counted = [...RENEWAL_RULES.map(({ id }) => entryId(id)), ...POOL_IDS];
const decided = [
  ...counted,
  ...EVENT_REMINDERS,
  ...MAXIMUM_REMINDERS,
  ...Object.values(REVIEWED).flat(),
];

/** A creature's own resources are not kept by the app. */
const isCreature = ({ id, kind }: { id: string; kind: string }) =>
  kind === "creature" || id.startsWith("ability:istoty_przywolane");

describe("handbook rules about resources", () => {
  it("has a decision for every entry that changes a resource", () => {
    const known = new Set(decided);
    const missed = [...HANDBOOK_ENTRIES].filter(
      (entry) =>
        !isCreature(entry) &&
        !known.has(entry.id) &&
        renewalSentences(entry).length > 0,
    );
    expect(missed.map(({ id }) => id)).toEqual([]);
  });

  it("names only entries that exist, each decided once", () => {
    const entries = new Set([...HANDBOOK_ENTRIES].map(({ id }) => id));
    expect(decided.filter((id) => !entries.has(id))).toEqual([]);
    const single = [...new Set(counted), ...decided.slice(counted.length)];
    expect(single.length).toBe(new Set(single).size);
  });

  it("can quote a rule for every reminder", () => {
    const quoted = new Set(
      [...HANDBOOK_ENTRIES]
        .filter((entry) => renewalSentences(entry).length > 0)
        .map(({ id }) => id),
    );
    expect(
      [...EVENT_REMINDERS, ...MAXIMUM_REMINDERS].filter(
        (id) => !quoted.has(id),
      ),
    ).toEqual([]);
  });
});
