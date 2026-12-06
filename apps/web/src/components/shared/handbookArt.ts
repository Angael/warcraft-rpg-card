/**
 * Why: the home page shows handbook artwork (class art and emblems, class-path art, race portraits, section
 * covers) without loading the ~3 MB handbook. Class, emblem and path image filenames use handbook slugs;
 * races and section covers need the explicit picks below. `handbookArt.test.ts` checks every path exists in
 * `public/` and every race entry ID exists in the handbook, so a renamed image or entry fails the tests.
 * Use in: the `/` page (src/pages/home) and the character cards on it; anywhere eager code needs this art.
 * Keep out: handbook data imports (this ships in the initial bundle).
 */
import { WOW_CLASS_NAMES_BY_ID } from "@/lib/wowReferenceData";
import {
  type ClassId,
  type RaceId,
  isClassId,
  isClassPathId,
  isRaceId,
} from "@/types/enums";
import type { EntryKind } from "@wrpg/handbook";

const IMG = "/wiki/images";

export const CLASS_IDS = Object.keys(WOW_CLASS_NAMES_BY_ID).filter(isClassId);

/** Landscape class illustration (~600×450). */
export const classArt = (id: ClassId) =>
  `${IMG}/class/${id.slice("class:".length)}.avif`;
/** Transparent class crest (250×250). */
export const classEmblem = (id: ClassId) =>
  `${IMG}/classEmblem/${id.slice("class:".length)}.avif`;
/** Class-path illustration, named using the class and path slugs. */
export const pathArt = (pathId: string): string | undefined =>
  isClassPathId(pathId)
    ? `${IMG}/classPath/${pathId.slice("classPath:".length).replace(":", "_")}.avif`
    : undefined;

/** Race portrait (portrait-friendly pick among the race's and its origins' images) and its wiki entry. */
export const RACE_ART: Record<RaceId, { src: string; entryId: string }> = {
  "race:ludzie": { src: `${IMG}/race/ludzie.avif`, entryId: "race:ludzie" },
  "race:krasnoludy": {
    src: `${IMG}/origin/krasnoludy_klan_miedziobrodych.avif`,
    entryId: "race:krasnoludy",
  },
  "race:gnomy": { src: `${IMG}/race/gnomy.avif`, entryId: "race:gnomy" },
  "race:krolestwo_gilneas": {
    src: `${IMG}/origin/krolestwo_gilneas_worgeni.avif`,
    entryId: "race:krolestwo_gilneas",
  },
  "race:draenei": {
    src: `${IMG}/origin/draenei_zlamani.avif`,
    entryId: "race:draenei",
  },
  "race:nocne_elfy": {
    src: `${IMG}/race/nocne_elfy.avif`,
    entryId: "race:nocne_elfy",
  },
  "race:wysokie_elfy": {
    src: `${IMG}/origin/wysokie_elfy_krwawe_elfy_pakt_upadku.avif`,
    entryId: "race:wysokie_elfy",
  },
  "race:orkowie": {
    src: `${IMG}/origin/orkowie_orkowie_hordy.avif`,
    entryId: "race:orkowie",
  },
  "race:taureni": {
    src: `${IMG}/origin/taureni_taunka.avif`,
    entryId: "race:taureni",
  },
  "race:ogry": {
    src: `${IMG}/origin/ogry_ogry_wojownicy.avif`,
    entryId: "race:ogry",
  },
  "race:plemiona_trolli": {
    src: `${IMG}/origin/plemiona_trolli_trolle_amani.avif`,
    entryId: "race:plemiona_trolli",
  },
  "race:trolle_mrocznej_wloczni": {
    src: `${IMG}/race/trolle_mrocznej_wloczni.avif`,
    entryId: "race:trolle_mrocznej_wloczni",
  },
  "race:gobliny": { src: `${IMG}/race/gobliny.avif`, entryId: "race:gobliny" },
  "race:nieumarli": {
    src: `${IMG}/origin/nieumarli_porzuceni_mieszkancy_lordaeronu.avif`,
    entryId: "race:nieumarli",
  },
  "race:pandareni": {
    src: `${IMG}/race/pandareni.avif`,
    entryId: "race:pandareni",
  },
  "race:tuskarrowie": {
    src: `${IMG}/race/tuskarrowie.avif`,
    entryId: "race:tuskarrowie",
  },
  "race:tortollanie": {
    src: `${IMG}/race/tortollanie.avif`,
    entryId: "race:tortollanie",
  },
  "race:sethrakowie": {
    src: `${IMG}/race/sethrakowie.avif`,
    entryId: "race:sethrakowie",
  },
  "race:trolle_zandalari": {
    src: `${IMG}/race/trolle_zandalari.avif`,
    entryId: "race:trolle_zandalari",
  },
  "race:arakkoa": {
    src: `${IMG}/origin/arakkoa_wysocy_arakkoa.avif`,
    entryId: "race:arakkoa",
  },
  "race:aqir": {
    src: `${IMG}/origin/aqir_mantydzi.avif`,
    entryId: "race:aqir",
  },
  "race:mogu": { src: `${IMG}/race/mogu.avif`, entryId: "race:mogu" },
  "race:tolvir": { src: `${IMG}/race/tolvir.avif`, entryId: "race:tolvir" },
  "race:murloki": { src: `${IMG}/race/murloki.avif`, entryId: "race:murloki" },
  "race:nagi": { src: `${IMG}/origin/nagi_syrena.avif`, entryId: "race:nagi" },
  "race:jinyu": {
    src: `${IMG}/origin/jinyu_jinyu_z_pearlfin.avif`,
    entryId: "race:jinyu",
  },
  "race:hozeni": { src: `${IMG}/race/hozeni.avif`, entryId: "race:hozeni" },
  "race:furbolgi": {
    src: `${IMG}/race/furbolgi.avif`,
    entryId: "race:furbolgi",
  },
  "race:smoczy_sluzebnicy": {
    src: `${IMG}/origin/smoczy_sluzebnicy_dracthyr.avif`,
    entryId: "race:smoczy_sluzebnicy",
  },
  "race:vrykule": {
    src: `${IMG}/origin/vrykule_ymirjar.avif`,
    entryId: "race:vrykule",
  },
  "race:centaury": {
    src: `${IMG}/race/centaury.avif`,
    entryId: "race:centaury",
  },
  "race:kolcobestie": {
    src: `${IMG}/race/kolcobestie.avif`,
    entryId: "race:kolcobestie",
  },
  "race:gnolle": { src: `${IMG}/race/gnolle.avif`, entryId: "race:gnolle" },
  "race:koboldy": { src: `${IMG}/race/koboldy.avif`, entryId: "race:koboldy" },
  "race:eteryczni": {
    src: `${IMG}/race/eteryczni.avif`,
    entryId: "race:eteryczni",
  },
  "race:vulpera": { src: `${IMG}/race/vulpera.avif`, entryId: "race:vulpera" },
  "race:saurokowie": {
    src: `${IMG}/race/saurokowie.avif`,
    entryId: "race:saurokowie",
  },
  "race:grummle": { src: `${IMG}/race/grummle.avif`, entryId: "race:grummle" },
  "race:zarodnikowce": {
    src: `${IMG}/race/zarodnikowce.avif`,
    entryId: "race:zarodnikowce",
  },
  "race:niffeni": { src: `${IMG}/race/niffeni.avif`, entryId: "race:niffeni" },
};

export const RACE_IDS = Object.keys(RACE_ART).filter(isRaceId);

/** Large chapter illustrations (~1300px wide) the empty-state hero cycles through. */
export const HERO_ART: string[] = [
  `${IMG}/rule/zasady_wykupywania_zdolnosci.avif`,
  `${IMG}/rule/rozdzial_ii_zywiolaki.avif`,
  `${IMG}/rule/ewolucja_zasady_ogolne.avif`,
  `${IMG}/rule/rozdzial_ii_nieumarli.avif`,
  `${IMG}/rule/istoty_przywolane.avif`,
];

/** Cover picture per handbook section shown as a picture tile on `/`; sections without one get a text link. */
export const SECTION_ART: Partial<Record<EntryKind, string>> = {
  class: `${IMG}/class/szaman.avif`,
  race: `${IMG}/race/nocne_elfy.avif`,
  classPath: `${IMG}/rule/sciezki_klasowe.avif`,
  abilitySchool: `${IMG}/abilitySchool/ksiega_dominacji.avif`,
  creature: `${IMG}/rule/rozdzial_i_bestie.avif`,
  rule: `${IMG}/rule/zasady_podstawowe.avif`,
  table: `${IMG}/table/tabela_chronomancji.avif`,
  supplement: `${IMG}/supplement/ksiegi_zaawansowane.avif`,
  recipe: `${IMG}/recipe/gogle_cud.avif`,
};

/** Small herb icons fanned out on the "Składniki" tile. */
export const INGREDIENT_ICONS: string[] = [
  `${IMG}/ingredient/krolewski_mago_kwiat.avif`,
  `${IMG}/ingredient/czarny_lotos.avif`,
  `${IMG}/ingredient/sloneczna_trawa.avif`,
  `${IMG}/ingredient/ognik_kwiecisty.avif`,
  `${IMG}/ingredient/platki_marzen.avif`,
];
