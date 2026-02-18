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
  [CLASS_ID.mag]: [
    ABILITY_SCHOOL_ID.magia_uniwersalna,
    ABILITY_SCHOOL_ID.ksiega_ognia,
    ABILITY_SCHOOL_ID.ksiega_mrozu,
    ABILITY_SCHOOL_ID.ksiega_mocy_tajemnych,
    ABILITY_SCHOOL_ID.czarna_ksiega_smierci,
    ABILITY_SCHOOL_ID.zakazana_ksiega_nekromancji,
    ABILITY_SCHOOL_ID.ksiega_magii_chaosu,
    ABILITY_SCHOOL_ID.ksiega_krwi,
    ABILITY_SCHOOL_ID.prawa_mikstur,
    ABILITY_SCHOOL_ID.prawa_inskrypcji,
    ABILITY_SCHOOL_ID.ksiega_paktow,
    ABILITY_SCHOOL_ID.ksiega_kosmosu,
    ABILITY_SCHOOL_ID.ksiega_moczarow,
    ABILITY_SCHOOL_ID.wielka_ksiega_grzybow,
    ABILITY_SCHOOL_ID.poziom_20,
    ABILITY_SCHOOL_ID.ksiega_zmierzchu,
    ABILITY_SCHOOL_ID.ksiega_zaklinania,
    ABILITY_SCHOOL_ID.ksiega_technologii,
    ABILITY_SCHOOL_ID.ksiega_tarczownika,
    ABILITY_SCHOOL_ID.ksiega_harpunnika,
    ABILITY_SCHOOL_ID.ksiega_pojedynkow,
    ABILITY_SCHOOL_ID.ksiega_manewrow_jezdzieckich,
    ABILITY_SCHOOL_ID.ksiega_dominacji,
    ABILITY_SCHOOL_ID.wzmocnienia_przedmiotow_kleryka_kuzni,
  ],
};
