import { CLASS_ID } from "@/types/enums";
import {
  CLASS_PATH_ID,
  type ClassId,
  type ClassPathId,
  isClassId,
  isClassPathId,
} from "@/types/enums";

export const CLASS_PATH_NAME: Record<ClassPathId, string> = {
  [CLASS_PATH_ID.wojownik_rycerz]: "Rycerz",
  [CLASS_PATH_ID.wojownik_gladiator]: "Gladiator",
  [CLASS_PATH_ID.wojownik_berserker]: "Berserker",
  [CLASS_PATH_ID.wojownik_pogromca]: "Pogromca",
  [CLASS_PATH_ID.wojownik_wojownik_zywiolow]: "Wojownik Żywiołów",
  [CLASS_PATH_ID.wojownik_karczemny_awanturnik]: "Karczemny Awanturnik",
  [CLASS_PATH_ID.wojownik_kowal_wojenny]: "Kowal Wojenny",
  [CLASS_PATH_ID.wojownik_dziki_barbarzynca]: "Dziki Barbarzyńca",
  [CLASS_PATH_ID.wojownik_zolnierz_upadlych]: "Żołnierz Upadłych",
  [CLASS_PATH_ID.wojownik_piesniarz_bitewny]: "Pieśniarz Bitewny",
  [CLASS_PATH_ID.wojownik_zwojownik]: "Zwojownik",
  [CLASS_PATH_ID.paladyn_rycerz_srebrnej_dloni]: "Rycerz Srebrnej Dłoni",
  [CLASS_PATH_ID.paladyn_kleryk_kuzni]: "Kleryk Kuźni",
  [CLASS_PATH_ID.paladyn_sloncowierca]: "Słońcowierca",
  [CLASS_PATH_ID.paladyn_obronca]: "Obrońca",
  [CLASS_PATH_ID.paladyn_smoczy_czempion]: "Smoczy Czempion",
  [CLASS_PATH_ID.paladyn_tarczownik]: "Tarczownik",
  [CLASS_PATH_ID.lowca_wybraniec_dzikich_ostepow]: "Wybraniec Dzikich Ostępów",
  [CLASS_PATH_ID.lowca_lowca_grubego_zwierza]: "Łowca Grubego Zwierza",
  [CLASS_PATH_ID.lowca_wladca_bestii]: "Władca Bestii",
  [CLASS_PATH_ID.lowca_jazda_partyzancka]: "Jazda Partyzancka",
  [CLASS_PATH_ID.lowca_szalony_naukowiec]: "Szalony Naukowiec",
  [CLASS_PATH_ID.lowca_lowca_glow]: "Łowca Głów",
  [CLASS_PATH_ID.lowca_demoniczny_tropiciel]: "Demoniczny Tropiciel",
  [CLASS_PATH_ID.lotr_zawodowiec]: "Zawodowiec",
  [CLASS_PATH_ID.lotr_truciciel]: "Truciciel",
  [CLASS_PATH_ID.lotr_szybkostrzelny]: "Szybkostrzelny",
  [CLASS_PATH_ID.lotr_blazen]: "Błazen",
  [CLASS_PATH_ID.lotr_przedsiebiorca]: "Przedsiębiorca",
  [CLASS_PATH_ID.lotr_zwadzca]: "Zwadźca",
  [CLASS_PATH_ID.lotr_komandos]: "Komandos",
  [CLASS_PATH_ID.lotr_bukanier]: "Bukanier",
  [CLASS_PATH_ID.kaplan_wyznawca_swietego_swiatla]: "Wyznawca Świętego Światła",
  [CLASS_PATH_ID.kaplan_kultysta_przedwiecznych_bogow]:
    "Kultysta Przedwiecznych Bogów",
  [CLASS_PATH_ID.kaplan_kaplan_tytanow]: "Kapłan Tytanów",
  [CLASS_PATH_ID.kaplan_kaplan_dzikich_bogow]: "Kapłan Dzikich Bogów",
  [CLASS_PATH_ID.kaplan_krwawy_apostol]: "Krwawy Apostoł",
  [CLASS_PATH_ID.kaplan_zawierzony_smokom]: "Zawierzony Smokom",
  [CLASS_PATH_ID.kaplan_lowca_cieni]: "Łowca Cieni",
  [CLASS_PATH_ID.kaplan_prorok]: "Prorok",
  [CLASS_PATH_ID.kaplan_kaplan_banku_swiatowego]: "Kapłan Banku Światowego",
  [CLASS_PATH_ID.kaplan_mentalista]: "Mentalista",
  [CLASS_PATH_ID.mnich_droga_duszy]: "Droga Duszy",
  [CLASS_PATH_ID.mnich_droga_ostrza]: "Droga Ostrza",
  [CLASS_PATH_ID.mnich_droga_rownowagi]: "Droga Równowagi",
  [CLASS_PATH_ID.mnich_droga_cieni]: "Droga Cieni",
  [CLASS_PATH_ID.mnich_droga_niebian]: "Droga Niebian",
  [CLASS_PATH_ID.mnich_droga_piesci]: "Droga Pięści",
  [CLASS_PATH_ID.mnich_droga_ziol]: "Droga Ziół",
  [CLASS_PATH_ID.druid_nauki_cenariusa]: "Nauki Cenariusa",
  [CLASS_PATH_ID.druid_dinomanta]: "Dinomanta",
  [CLASS_PATH_ID.druid_mowca_lasu]: "Mówca Lasu",
  [CLASS_PATH_ID.druid_mieszkaniec_moczarow]: "Mieszkaniec Moczarów",
  [CLASS_PATH_ID.druid_grzybomanta]: "Grzybomanta",
  [CLASS_PATH_ID.druid_druid_plomieni]: "Druid Płomieni",
  [CLASS_PATH_ID.druid_adept_astromancji]: "Adept Astromancji",
  [CLASS_PATH_ID.druid_druid_kla]: "Druid Kła",
  [CLASS_PATH_ID.szaman_szaman_bitewny]: "Szaman Bitewny",
  [CLASS_PATH_ID.szaman_prorok]: "Prorok",
  [CLASS_PATH_ID.szaman_elementalista_kregu_ziemi]: "Elementalista Kręgu Ziemi",
  [CLASS_PATH_ID.szaman_mroczny_szaman]: "Mroczny Szaman",
  [CLASS_PATH_ID.szaman_wiedzma]: "Wiedźma",
  [CLASS_PATH_ID.szaman_stroz_duchow_dziczy]: "Stróż Duchów Dziczy",
  [CLASS_PATH_ID.szaman_medrzec_glebin]: "Mędrzec Głębin",
  [CLASS_PATH_ID.szaman_kultysta_mlota_zmierzchu]: "Kultysta Młota Zmierzchu",
  [CLASS_PATH_ID.szaman_mowca_duchow]: "Mówca Duchów",
  [CLASS_PATH_ID.szaman_zaklinacz_bojowy]: "Zaklinacz Bojowy",
  [CLASS_PATH_ID.szaman_bagienny_pustelnik]: "Bagienny Pustelnik",
  [CLASS_PATH_ID.czarnoksieznik_czarnoksieznik_czarnego_zniwa]:
    "Czarnoksiężnik Czarnego Żniwa",
  [CLASS_PATH_ID.czarnoksieznik_lowca_demonow]: "Łowca Demonów",
  [CLASS_PATH_ID.czarnoksieznik_imp_onujacy_czarownik]: "Imp-onujący Czarownik",
  [CLASS_PATH_ID.czarnoksieznik_sluzebnik_legionu]: "Służebnik Legionu",
  [CLASS_PATH_ID.czarnoksieznik_nekrolita]: "Nekrolita",
  [CLASS_PATH_ID.czarnoksieznik_prawnik_z_piekla_rodem]:
    "Prawnik z Piekła Rodem",
  [CLASS_PATH_ID.czarnoksieznik_czarownik_pustki]: "Czarownik Pustki",
  [CLASS_PATH_ID.czarnoksieznik_lamacz_umyslow]: "Łamacz Umysłów",
  [CLASS_PATH_ID.mag_mag_dalaranu]: "Mag Dalaranu",
  [CLASS_PATH_ID.mag_mag_starszej_drogi]: "Mag Starszej Drogi",
  [CLASS_PATH_ID.mag_akolita_kultu_potepionych]: "Akolita Kultu Potępionych",
  [CLASS_PATH_ID.mag_spaczony_mag]: "Spaczony Mag",
  [CLASS_PATH_ID.mag_dziedzic_tytanow]: "Dziedzic Tytanów",
  [CLASS_PATH_ID.mag_magiczne_ostrze]: "Magiczne Ostrze",
  [CLASS_PATH_ID.mag_alchemik]: "Alchemik",
  [CLASS_PATH_ID.mag_technomag]: "Technomag",
  [CLASS_PATH_ID.mag_arkaniczny_animator]: "Arkaniczny Animator",
  [CLASS_PATH_ID.mag_zaklinacz_bojowy]: "Zaklinacz Bojowy",
};

export const CLASS_PATH_IDS_BY_CLASS: Record<ClassId, readonly ClassPathId[]> =
  {
    [CLASS_ID.wojownik]: [
      CLASS_PATH_ID.wojownik_rycerz,
      CLASS_PATH_ID.wojownik_gladiator,
      CLASS_PATH_ID.wojownik_berserker,
      CLASS_PATH_ID.wojownik_pogromca,
      CLASS_PATH_ID.wojownik_wojownik_zywiolow,
      CLASS_PATH_ID.wojownik_karczemny_awanturnik,
      CLASS_PATH_ID.wojownik_kowal_wojenny,
      CLASS_PATH_ID.wojownik_dziki_barbarzynca,
      CLASS_PATH_ID.wojownik_zolnierz_upadlych,
      CLASS_PATH_ID.wojownik_piesniarz_bitewny,
      CLASS_PATH_ID.wojownik_zwojownik,
    ],
    [CLASS_ID.paladyn]: [
      CLASS_PATH_ID.paladyn_rycerz_srebrnej_dloni,
      CLASS_PATH_ID.paladyn_kleryk_kuzni,
      CLASS_PATH_ID.paladyn_sloncowierca,
      CLASS_PATH_ID.paladyn_obronca,
      CLASS_PATH_ID.paladyn_smoczy_czempion,
      CLASS_PATH_ID.paladyn_tarczownik,
    ],
    [CLASS_ID.lowca]: [
      CLASS_PATH_ID.lowca_wybraniec_dzikich_ostepow,
      CLASS_PATH_ID.lowca_lowca_grubego_zwierza,
      CLASS_PATH_ID.lowca_wladca_bestii,
      CLASS_PATH_ID.lowca_jazda_partyzancka,
      CLASS_PATH_ID.lowca_szalony_naukowiec,
      CLASS_PATH_ID.lowca_lowca_glow,
      CLASS_PATH_ID.lowca_demoniczny_tropiciel,
    ],
    [CLASS_ID.lotr]: [
      CLASS_PATH_ID.lotr_zawodowiec,
      CLASS_PATH_ID.lotr_truciciel,
      CLASS_PATH_ID.lotr_szybkostrzelny,
      CLASS_PATH_ID.lotr_blazen,
      CLASS_PATH_ID.lotr_przedsiebiorca,
      CLASS_PATH_ID.lotr_zwadzca,
      CLASS_PATH_ID.lotr_komandos,
      CLASS_PATH_ID.lotr_bukanier,
    ],
    [CLASS_ID.kaplan]: [
      CLASS_PATH_ID.kaplan_wyznawca_swietego_swiatla,
      CLASS_PATH_ID.kaplan_kultysta_przedwiecznych_bogow,
      CLASS_PATH_ID.kaplan_kaplan_tytanow,
      CLASS_PATH_ID.kaplan_kaplan_dzikich_bogow,
      CLASS_PATH_ID.kaplan_krwawy_apostol,
      CLASS_PATH_ID.kaplan_zawierzony_smokom,
      CLASS_PATH_ID.kaplan_lowca_cieni,
      CLASS_PATH_ID.kaplan_prorok,
      CLASS_PATH_ID.kaplan_kaplan_banku_swiatowego,
      CLASS_PATH_ID.kaplan_mentalista,
    ],
    [CLASS_ID.mnich]: [
      CLASS_PATH_ID.mnich_droga_duszy,
      CLASS_PATH_ID.mnich_droga_ostrza,
      CLASS_PATH_ID.mnich_droga_rownowagi,
      CLASS_PATH_ID.mnich_droga_cieni,
      CLASS_PATH_ID.mnich_droga_niebian,
      CLASS_PATH_ID.mnich_droga_piesci,
      CLASS_PATH_ID.mnich_droga_ziol,
    ],
    [CLASS_ID.druid]: [
      CLASS_PATH_ID.druid_nauki_cenariusa,
      CLASS_PATH_ID.druid_dinomanta,
      CLASS_PATH_ID.druid_mowca_lasu,
      CLASS_PATH_ID.druid_mieszkaniec_moczarow,
      CLASS_PATH_ID.druid_grzybomanta,
      CLASS_PATH_ID.druid_druid_plomieni,
      CLASS_PATH_ID.druid_adept_astromancji,
      CLASS_PATH_ID.druid_druid_kla,
    ],
    [CLASS_ID.szaman]: [
      CLASS_PATH_ID.szaman_szaman_bitewny,
      CLASS_PATH_ID.szaman_prorok,
      CLASS_PATH_ID.szaman_elementalista_kregu_ziemi,
      CLASS_PATH_ID.szaman_mroczny_szaman,
      CLASS_PATH_ID.szaman_wiedzma,
      CLASS_PATH_ID.szaman_stroz_duchow_dziczy,
      CLASS_PATH_ID.szaman_medrzec_glebin,
      CLASS_PATH_ID.szaman_kultysta_mlota_zmierzchu,
      CLASS_PATH_ID.szaman_mowca_duchow,
      CLASS_PATH_ID.szaman_zaklinacz_bojowy,
      CLASS_PATH_ID.szaman_bagienny_pustelnik,
    ],
    [CLASS_ID.czarnoksieznik]: [
      CLASS_PATH_ID.czarnoksieznik_czarnoksieznik_czarnego_zniwa,
      CLASS_PATH_ID.czarnoksieznik_lowca_demonow,
      CLASS_PATH_ID.czarnoksieznik_imp_onujacy_czarownik,
      CLASS_PATH_ID.czarnoksieznik_sluzebnik_legionu,
      CLASS_PATH_ID.czarnoksieznik_nekrolita,
      CLASS_PATH_ID.czarnoksieznik_prawnik_z_piekla_rodem,
      CLASS_PATH_ID.czarnoksieznik_czarownik_pustki,
      CLASS_PATH_ID.czarnoksieznik_lamacz_umyslow,
    ],
    [CLASS_ID.mag]: [
      CLASS_PATH_ID.mag_mag_dalaranu,
      CLASS_PATH_ID.mag_mag_starszej_drogi,
      CLASS_PATH_ID.mag_akolita_kultu_potepionych,
      CLASS_PATH_ID.mag_spaczony_mag,
      CLASS_PATH_ID.mag_dziedzic_tytanow,
      CLASS_PATH_ID.mag_magiczne_ostrze,
      CLASS_PATH_ID.mag_alchemik,
      CLASS_PATH_ID.mag_technomag,
      CLASS_PATH_ID.mag_arkaniczny_animator,
      CLASS_PATH_ID.mag_zaklinacz_bojowy,
    ],
  };

export const CLASS_PATH_ID_BY_CLASS_AND_PATH = Object.values(
  CLASS_PATH_IDS_BY_CLASS,
)
  .flat()
  .reduce<Record<string, ClassPathId>>((acc, classPathId) => {
    const [classId] = classPathId.split("_");
    acc[`${classId}::${classPathId}`] = classPathId;
    return acc;
  }, {});

export const getClassPathNameById = (classPathId: string): string | null =>
  isClassPathId(classPathId) ? CLASS_PATH_NAME[classPathId] : null;

export const getClassPathIdsForClass = (
  classId: string,
): readonly ClassPathId[] => {
  if (!isClassId(classId)) return [];
  return CLASS_PATH_IDS_BY_CLASS[classId];
};

export const getClassPathNameByPathId = (
  classId: string,
  pathId: string,
): string | null => {
  const classPathId = CLASS_PATH_ID_BY_CLASS_AND_PATH[`${classId}::${pathId}`];
  if (!classPathId) return null;
  return CLASS_PATH_NAME[classPathId];
};
