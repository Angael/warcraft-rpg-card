import {
  ABILITY_SCHOOL_ID,
  type AbilitySchoolId,
  CLASS_ID,
  type ClassId,
} from "@/types/enums";

export const CLASS_ABILITY_SCHOOL_IDS_BY_CLASS: Record<
  ClassId,
  readonly AbilitySchoolId[]
> = {
  [CLASS_ID.wojownik]: [
    ABILITY_SCHOOL_ID.furia,
    ABILITY_SCHOOL_ID.orez,
    ABILITY_SCHOOL_ID.protekcja,
  ],
  [CLASS_ID.paladyn]: [
    ABILITY_SCHOOL_ID.swiatlo,
    ABILITY_SCHOOL_ID.ochrona,
    ABILITY_SCHOOL_ID.pomsta,
  ],
  [CLASS_ID.lowca]: [
    ABILITY_SCHOOL_ID.strzelectwo,
    ABILITY_SCHOOL_ID.przetrwanie,
    ABILITY_SCHOOL_ID.wladza_nad_zwierzetami,
    ABILITY_SCHOOL_ID.poziom_20,
  ],
  [CLASS_ID.lotr]: [
    ABILITY_SCHOOL_ID.zabojstwo,
    ABILITY_SCHOOL_ID.mistrzostwo_cieni,
    ABILITY_SCHOOL_ID.walka,
  ],
  [CLASS_ID.kaplan]: [
    ABILITY_SCHOOL_ID.swiatlo,
    ABILITY_SCHOOL_ID.dyscyplina,
    ABILITY_SCHOOL_ID.cien,
  ],
  [CLASS_ID.mnich]: [
    ABILITY_SCHOOL_ID.chodzacy_po_wietrze,
    ABILITY_SCHOOL_ID.tkanie_mgiel,
    ABILITY_SCHOOL_ID.gorzelnik,
  ],
  [CLASS_ID.druid]: [
    ABILITY_SCHOOL_ID.rownowaga,
    ABILITY_SCHOOL_ID.dzikosc,
    ABILITY_SCHOOL_ID.odnowienie,
  ],
  [CLASS_ID.szaman]: [
    ABILITY_SCHOOL_ID.harmonia_zywiolow,
    ABILITY_SCHOOL_ID.powietrze,
    ABILITY_SCHOOL_ID.ogien,
    ABILITY_SCHOOL_ID.ziemia,
    ABILITY_SCHOOL_ID.woda,
  ],
  [CLASS_ID.czarnoksieznik]: [
    ABILITY_SCHOOL_ID.zniszczenie,
    ABILITY_SCHOOL_ID.cierpienie,
    ABILITY_SCHOOL_ID.demonologia,
  ],
  // PDF pp.369-383: Mage base books. Advanced books (p.399) need an explicit
  // unlock (path/skill/talent) recorded in the grant ledger.
  [CLASS_ID.mag]: [
    ABILITY_SCHOOL_ID.magia_uniwersalna,
    ABILITY_SCHOOL_ID.ksiega_ognia,
    ABILITY_SCHOOL_ID.ksiega_mrozu,
    ABILITY_SCHOOL_ID.ksiega_mocy_tajemnych,
  ],
  // Inżynieria Ogólna first: it holds the always-granted starters. "Zawodowy
  // Inżynier" grants Księga Technologii access in the source text.
  [CLASS_ID.majster]: [
    ABILITY_SCHOOL_ID.inzynieria_ogolna,
    ABILITY_SCHOOL_ID.rozbiorka,
    ABILITY_SCHOOL_ID.wsparcie,
    ABILITY_SCHOOL_ID.fortyfikacja,
    ABILITY_SCHOOL_ID.ksiega_technologii,
  ],
};
