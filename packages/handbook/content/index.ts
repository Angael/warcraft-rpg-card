/**
 * Static list of every handbook content module, sorted by path. Node scripts,
 * tests and the web app read the handbook through this list; flattenContent
 * orders the entries. Add new content files here (the validator checks it).
 */
import type { ContentFile } from "../src/content.ts";
import classes_czarnoksieznik from "./classes/czarnoksieznik.ts";
import classes_czarnoksieznik_paths_czarnoksieznik_czarnego_zniwa from "./classes/czarnoksieznik/paths/czarnoksieznik_czarnego_zniwa.ts";
import classes_czarnoksieznik_paths_czarownik_pustki from "./classes/czarnoksieznik/paths/czarownik_pustki.ts";
import classes_czarnoksieznik_paths_imp_onujacy_czarownik from "./classes/czarnoksieznik/paths/imp_onujacy_czarownik.ts";
import classes_czarnoksieznik_paths_lamacz_umyslow from "./classes/czarnoksieznik/paths/lamacz_umyslow.ts";
import classes_czarnoksieznik_paths_lowca_demonow from "./classes/czarnoksieznik/paths/lowca_demonow.ts";
import classes_czarnoksieznik_paths_nekrolita from "./classes/czarnoksieznik/paths/nekrolita.ts";
import classes_czarnoksieznik_paths_plugawiciel_krwi from "./classes/czarnoksieznik/paths/plugawiciel_krwi.ts";
import classes_czarnoksieznik_paths_prawnik_z_piekla_rodem from "./classes/czarnoksieznik/paths/prawnik_z_piekla_rodem.ts";
import classes_czarnoksieznik_paths_sluzebnik_legionu from "./classes/czarnoksieznik/paths/sluzebnik_legionu.ts";
import classes_druid from "./classes/druid.ts";
import classes_druid_paths_adept_astromancji from "./classes/druid/paths/adept_astromancji.ts";
import classes_druid_paths_dinomanta from "./classes/druid/paths/dinomanta.ts";
import classes_druid_paths_druid_kla from "./classes/druid/paths/druid_kla.ts";
import classes_druid_paths_druid_koszmaru from "./classes/druid/paths/druid_koszmaru.ts";
import classes_druid_paths_druid_plomieni from "./classes/druid/paths/druid_plomieni.ts";
import classes_druid_paths_grzybomanta from "./classes/druid/paths/grzybomanta.ts";
import classes_druid_paths_kaznodzieja_xaviusa from "./classes/druid/paths/kaznodzieja_xaviusa.ts";
import classes_druid_paths_mieszkaniec_moczarow from "./classes/druid/paths/mieszkaniec_moczarow.ts";
import classes_druid_paths_mowca_lasu from "./classes/druid/paths/mowca_lasu.ts";
import classes_druid_paths_nauki_cenariusa from "./classes/druid/paths/nauki_cenariusa.ts";
import classes_kaplan from "./classes/kaplan.ts";
import classes_kaplan_paths_dziedzic_starozytnych from "./classes/kaplan/paths/dziedzic_starozytnych.ts";
import classes_kaplan_paths_kaplan_banku_swiatowego from "./classes/kaplan/paths/kaplan_banku_swiatowego.ts";
import classes_kaplan_paths_kaplan_dzikich_bogow from "./classes/kaplan/paths/kaplan_dzikich_bogow.ts";
import classes_kaplan_paths_kaplan_tytanow from "./classes/kaplan/paths/kaplan_tytanow.ts";
import classes_kaplan_paths_kaplan_uczty from "./classes/kaplan/paths/kaplan_uczty.ts";
import classes_kaplan_paths_krwawy_apostol from "./classes/kaplan/paths/krwawy_apostol.ts";
import classes_kaplan_paths_kultysta_przedwiecznych_bogow from "./classes/kaplan/paths/kultysta_przedwiecznych_bogow.ts";
import classes_kaplan_paths_lowca_cieni from "./classes/kaplan/paths/lowca_cieni.ts";
import classes_kaplan_paths_mentalista from "./classes/kaplan/paths/mentalista.ts";
import classes_kaplan_paths_opiekun_swietych_plomieni from "./classes/kaplan/paths/opiekun_swietych_plomieni.ts";
import classes_kaplan_paths_prorok from "./classes/kaplan/paths/prorok.ts";
import classes_kaplan_paths_straznik_umarlych from "./classes/kaplan/paths/straznik_umarlych.ts";
import classes_kaplan_paths_wyznawca_swietego_swiatla from "./classes/kaplan/paths/wyznawca_swietego_swiatla.ts";
import classes_kaplan_paths_zawierzony_smokom from "./classes/kaplan/paths/zawierzony_smokom.ts";
import classes_lotr from "./classes/lotr.ts";
import classes_lotr_paths_blazen from "./classes/lotr/paths/blazen.ts";
import classes_lotr_paths_bukanier from "./classes/lotr/paths/bukanier.ts";
import classes_lotr_paths_komandos from "./classes/lotr/paths/komandos.ts";
import classes_lotr_paths_msciciel from "./classes/lotr/paths/msciciel.ts";
import classes_lotr_paths_przedsiebiorca from "./classes/lotr/paths/przedsiebiorca.ts";
import classes_lotr_paths_szef_kuchni from "./classes/lotr/paths/szef_kuchni.ts";
import classes_lotr_paths_szybkostrzelny from "./classes/lotr/paths/szybkostrzelny.ts";
import classes_lotr_paths_truciciel from "./classes/lotr/paths/truciciel.ts";
import classes_lotr_paths_zawodowiec from "./classes/lotr/paths/zawodowiec.ts";
import classes_lotr_paths_zwadzca from "./classes/lotr/paths/zwadzca.ts";
import classes_lowca from "./classes/lowca.ts";
import classes_lowca_paths_demoniczny_tropiciel from "./classes/lowca/paths/demoniczny_tropiciel.ts";
import classes_lowca_paths_jazda_partyzancka from "./classes/lowca/paths/jazda_partyzancka.ts";
import classes_lowca_paths_lowca_glow from "./classes/lowca/paths/lowca_glow.ts";
import classes_lowca_paths_lowca_grubego_zwierza from "./classes/lowca/paths/lowca_grubego_zwierza.ts";
import classes_lowca_paths_szalony_naukowiec from "./classes/lowca/paths/szalony_naukowiec.ts";
import classes_lowca_paths_treser_cyrkowy from "./classes/lowca/paths/treser_cyrkowy.ts";
import classes_lowca_paths_wladca_bestii from "./classes/lowca/paths/wladca_bestii.ts";
import classes_lowca_paths_wybraniec_dzikich_ostepow from "./classes/lowca/paths/wybraniec_dzikich_ostepow.ts";
import classes_mag from "./classes/mag.ts";
import classes_mag_paths_akolita_kultu_potepionych from "./classes/mag/paths/akolita_kultu_potepionych.ts";
import classes_mag_paths_alchemik from "./classes/mag/paths/alchemik.ts";
import classes_mag_paths_arkaniczny_animator from "./classes/mag/paths/arkaniczny_animator.ts";
import classes_mag_paths_dziedzic_tytanow from "./classes/mag/paths/dziedzic_tytanow.ts";
import classes_mag_paths_mag_dalaranu from "./classes/mag/paths/mag_dalaranu.ts";
import classes_mag_paths_mag_starszej_drogi from "./classes/mag/paths/mag_starszej_drogi.ts";
import classes_mag_paths_magiczne_ostrze from "./classes/mag/paths/magiczne_ostrze.ts";
import classes_mag_paths_piromanta from "./classes/mag/paths/piromanta.ts";
import classes_mag_paths_spaczony_mag from "./classes/mag/paths/spaczony_mag.ts";
import classes_mag_paths_technomag from "./classes/mag/paths/technomag.ts";
import classes_mag_paths_wedrujacy_w_czasie from "./classes/mag/paths/wedrujacy_w_czasie.ts";
import classes_mag_paths_zaklinacz_bojowy from "./classes/mag/paths/zaklinacz_bojowy.ts";
import classes_majster from "./classes/majster.ts";
import classes_majster_paths_gnomia_inzynieria from "./classes/majster/paths/gnomia_inzynieria.ts";
import classes_majster_paths_goblinska_inzynieria from "./classes/majster/paths/goblinska_inzynieria.ts";
import classes_majster_paths_inzynieria_draenei from "./classes/majster/paths/inzynieria_draenei.ts";
import classes_majster_paths_inzynieria_mogu from "./classes/majster/paths/inzynieria_mogu.ts";
import classes_majster_paths_inzynieria_plagi from "./classes/majster/paths/inzynieria_plagi.ts";
import classes_majster_paths_inzynieria_plonacego_legionu from "./classes/majster/paths/inzynieria_plonacego_legionu.ts";
import classes_majster_paths_inzynieria_saperska from "./classes/majster/paths/inzynieria_saperska.ts";
import classes_majster_paths_krasnoludzka_inzynieria from "./classes/majster/paths/krasnoludzka_inzynieria.ts";
import classes_majster_paths_tytaniczna_inzynieria from "./classes/majster/paths/tytaniczna_inzynieria.ts";
import classes_mnich from "./classes/mnich.ts";
import classes_mnich_paths_droga_burzy_ziemi_i_ognia from "./classes/mnich/paths/droga_burzy_ziemi_i_ognia.ts";
import classes_mnich_paths_droga_cieni from "./classes/mnich/paths/droga_cieni.ts";
import classes_mnich_paths_droga_duszy from "./classes/mnich/paths/droga_duszy.ts";
import classes_mnich_paths_droga_niebian from "./classes/mnich/paths/droga_niebian.ts";
import classes_mnich_paths_droga_ostrza from "./classes/mnich/paths/droga_ostrza.ts";
import classes_mnich_paths_droga_piesci from "./classes/mnich/paths/droga_piesci.ts";
import classes_mnich_paths_droga_plomienia from "./classes/mnich/paths/droga_plomienia.ts";
import classes_mnich_paths_droga_pokoju from "./classes/mnich/paths/droga_pokoju.ts";
import classes_mnich_paths_droga_rownowagi from "./classes/mnich/paths/droga_rownowagi.ts";
import classes_mnich_paths_droga_ziol from "./classes/mnich/paths/droga_ziol.ts";
import classes_paladyn from "./classes/paladyn.ts";
import classes_paladyn_paths_kleryk_kuzni from "./classes/paladyn/paths/kleryk_kuzni.ts";
import classes_paladyn_paths_lamacz_zaklec from "./classes/paladyn/paths/lamacz_zaklec.ts";
import classes_paladyn_paths_obronca from "./classes/paladyn/paths/obronca.ts";
import classes_paladyn_paths_rycerz_smierci from "./classes/paladyn/paths/rycerz_smierci.ts";
import classes_paladyn_paths_rycerz_srebrnej_dloni from "./classes/paladyn/paths/rycerz_srebrnej_dloni.ts";
import classes_paladyn_paths_sloncowierca from "./classes/paladyn/paths/sloncowierca.ts";
import classes_paladyn_paths_smoczy_czempion from "./classes/paladyn/paths/smoczy_czempion.ts";
import classes_paladyn_paths_tarczownik from "./classes/paladyn/paths/tarczownik.ts";
import classes_szaman from "./classes/szaman.ts";
import classes_szaman_paths_bagienny_pustelnik from "./classes/szaman/paths/bagienny_pustelnik.ts";
import classes_szaman_paths_elementalista_kregu_ziemi from "./classes/szaman/paths/elementalista_kregu_ziemi.ts";
import classes_szaman_paths_goblinska_szkola_szamanizmu from "./classes/szaman/paths/goblinska_szkola_szamanizmu.ts";
import classes_szaman_paths_kultysta_mlota_zmierzchu from "./classes/szaman/paths/kultysta_mlota_zmierzchu.ts";
import classes_szaman_paths_medrzec_glebin from "./classes/szaman/paths/medrzec_glebin.ts";
import classes_szaman_paths_mowca_duchow from "./classes/szaman/paths/mowca_duchow.ts";
import classes_szaman_paths_mroczny_szaman from "./classes/szaman/paths/mroczny_szaman.ts";
import classes_szaman_paths_prorok from "./classes/szaman/paths/prorok.ts";
import classes_szaman_paths_stroz_duchow_dziczy from "./classes/szaman/paths/stroz_duchow_dziczy.ts";
import classes_szaman_paths_szaman_bitewny from "./classes/szaman/paths/szaman_bitewny.ts";
import classes_szaman_paths_wiedzma from "./classes/szaman/paths/wiedzma.ts";
import classes_szaman_paths_zaklinacz_bojowy from "./classes/szaman/paths/zaklinacz_bojowy.ts";
import classes_wojownik from "./classes/wojownik.ts";
import classes_wojownik_paths_berserker from "./classes/wojownik/paths/berserker.ts";
import classes_wojownik_paths_dziki_barbarzynca from "./classes/wojownik/paths/dziki_barbarzynca.ts";
import classes_wojownik_paths_gladiator from "./classes/wojownik/paths/gladiator.ts";
import classes_wojownik_paths_karczemny_awanturnik from "./classes/wojownik/paths/karczemny_awanturnik.ts";
import classes_wojownik_paths_kowal_wojenny from "./classes/wojownik/paths/kowal_wojenny.ts";
import classes_wojownik_paths_piesniarz_bitewny from "./classes/wojownik/paths/piesniarz_bitewny.ts";
import classes_wojownik_paths_pogromca from "./classes/wojownik/paths/pogromca.ts";
import classes_wojownik_paths_rycerz from "./classes/wojownik/paths/rycerz.ts";
import classes_wojownik_paths_technologiczna_piechota from "./classes/wojownik/paths/technologiczna_piechota.ts";
import classes_wojownik_paths_wojownik_zywiolow from "./classes/wojownik/paths/wojownik_zywiolow.ts";
import classes_wojownik_paths_zolnierz_upadlych from "./classes/wojownik/paths/zolnierz_upadlych.ts";
import classes_wojownik_paths_zwojownik from "./classes/wojownik/paths/zwojownik.ts";
import crafting from "./crafting.ts";
import creatures from "./creatures.ts";
import items from "./items.ts";
import keywords from "./keywords.ts";
import leftovers from "./leftovers.ts";
import meta from "./meta.ts";
import races_aqir from "./races/aqir.ts";
import races_arakkoa from "./races/arakkoa.ts";
import races_centaury from "./races/centaury.ts";
import races_draenei from "./races/draenei.ts";
import races_eteryczni from "./races/eteryczni.ts";
import races_furbolgi from "./races/furbolgi.ts";
import races_gnolle from "./races/gnolle.ts";
import races_gnomy from "./races/gnomy.ts";
import races_gobliny from "./races/gobliny.ts";
import races_grummle from "./races/grummle.ts";
import races_hozeni from "./races/hozeni.ts";
import races_jinyu from "./races/jinyu.ts";
import races_koboldy from "./races/koboldy.ts";
import races_kolcobestie from "./races/kolcobestie.ts";
import races_krasnoludy from "./races/krasnoludy.ts";
import races_krolestwo_gilneas from "./races/krolestwo_gilneas.ts";
import races_ludzie from "./races/ludzie.ts";
import races_mogu from "./races/mogu.ts";
import races_murloki from "./races/murloki.ts";
import races_nagi from "./races/nagi.ts";
import races_nieumarli from "./races/nieumarli.ts";
import races_niffeni from "./races/niffeni.ts";
import races_nocne_elfy from "./races/nocne_elfy.ts";
import races_ogry from "./races/ogry.ts";
import races_orkowie from "./races/orkowie.ts";
import races_pandareni from "./races/pandareni.ts";
import races_plemiona_trolli from "./races/plemiona_trolli.ts";
import races_saurokowie from "./races/saurokowie.ts";
import races_sethrakowie from "./races/sethrakowie.ts";
import races_smoczy_sluzebnicy from "./races/smoczy_sluzebnicy.ts";
import races_taureni from "./races/taureni.ts";
import races_tolvir from "./races/tolvir.ts";
import races_tortollanie from "./races/tortollanie.ts";
import races_trolle_mrocznej_wloczni from "./races/trolle_mrocznej_wloczni.ts";
import races_trolle_zandalari from "./races/trolle_zandalari.ts";
import races_tuskarrowie from "./races/tuskarrowie.ts";
import races_vrykule from "./races/vrykule.ts";
import races_vulpera from "./races/vulpera.ts";
import races_wysokie_elfy from "./races/wysokie_elfy.ts";
import races_zarodnikowce from "./races/zarodnikowce.ts";
import rules from "./rules.ts";
import schools_chodzacy_po_wietrze from "./schools/chodzacy_po_wietrze.ts";
import schools_cien from "./schools/cien.ts";
import schools_cierpienie from "./schools/cierpienie.ts";
import schools_czarna_ksiega_smierci from "./schools/czarna_ksiega_smierci.ts";
import schools_demonologia from "./schools/demonologia.ts";
import schools_dyscyplina from "./schools/dyscyplina.ts";
import schools_dzikosc from "./schools/dzikosc.ts";
import schools_fortyfikacja from "./schools/fortyfikacja.ts";
import schools_furia from "./schools/furia.ts";
import schools_gorzelnik from "./schools/gorzelnik.ts";
import schools_harmonia_zywiolow from "./schools/harmonia_zywiolow.ts";
import schools_inzynieria_ogolna from "./schools/inzynieria_ogolna.ts";
import schools_ksiega_dominacji from "./schools/ksiega_dominacji.ts";
import schools_ksiega_harpunnika from "./schools/ksiega_harpunnika.ts";
import schools_ksiega_inskrypcji_krag_i from "./schools/ksiega_inskrypcji_krag_i.ts";
import schools_ksiega_inskrypcji_kregi_ii_iii from "./schools/ksiega_inskrypcji_kregi_ii_iii.ts";
import schools_ksiega_kosmosu from "./schools/ksiega_kosmosu.ts";
import schools_ksiega_krwi from "./schools/ksiega_krwi.ts";
import schools_ksiega_kucharska from "./schools/ksiega_kucharska.ts";
import schools_ksiega_magii_chaosu from "./schools/ksiega_magii_chaosu.ts";
import schools_ksiega_manewrow_jezdzieckich from "./schools/ksiega_manewrow_jezdzieckich.ts";
import schools_ksiega_mocy_tajemnych from "./schools/ksiega_mocy_tajemnych.ts";
import schools_ksiega_moczarow from "./schools/ksiega_moczarow.ts";
import schools_ksiega_mrozu from "./schools/ksiega_mrozu.ts";
import schools_ksiega_ognia from "./schools/ksiega_ognia.ts";
import schools_ksiega_paktow from "./schools/ksiega_paktow.ts";
import schools_ksiega_pojedynkow from "./schools/ksiega_pojedynkow.ts";
import schools_ksiega_tajemnic_alchemicznych_krag_i from "./schools/ksiega_tajemnic_alchemicznych_krag_i.ts";
import schools_ksiega_tarczownika from "./schools/ksiega_tarczownika.ts";
import schools_ksiega_technologii from "./schools/ksiega_technologii.ts";
import schools_ksiega_zaklinania from "./schools/ksiega_zaklinania.ts";
import schools_ksiega_zmierzchu from "./schools/ksiega_zmierzchu.ts";
import schools_magia_uniwersalna from "./schools/magia_uniwersalna.ts";
import schools_mistrzostwo_cieni from "./schools/mistrzostwo_cieni.ts";
import schools_ochrona from "./schools/ochrona.ts";
import schools_odnowienie from "./schools/odnowienie.ts";
import schools_ogien from "./schools/ogien.ts";
import schools_orez from "./schools/orez.ts";
import schools_pomsta from "./schools/pomsta.ts";
import schools_powietrze from "./schools/powietrze.ts";
import schools_protekcja from "./schools/protekcja.ts";
import schools_przetrwanie from "./schools/przetrwanie.ts";
import schools_rownowaga from "./schools/rownowaga.ts";
import schools_rozbiorka from "./schools/rozbiorka.ts";
import schools_strzelectwo from "./schools/strzelectwo.ts";
import schools_swiatlo from "./schools/swiatlo.ts";
import schools_swiatlo_kaplana from "./schools/swiatlo_kaplana.ts";
import schools_tkanie_mgiel from "./schools/tkanie_mgiel.ts";
import schools_walka from "./schools/walka.ts";
import schools_wielka_ksiega_grzybow from "./schools/wielka_ksiega_grzybow.ts";
import schools_wladza_nad_zwierzetami from "./schools/wladza_nad_zwierzetami.ts";
import schools_woda from "./schools/woda.ts";
import schools_wsparcie from "./schools/wsparcie.ts";
import schools_zabojstwo from "./schools/zabojstwo.ts";
import schools_zakazana_ksiega_nekromancji from "./schools/zakazana_ksiega_nekromancji.ts";
import schools_ziemia from "./schools/ziemia.ts";
import schools_zniszczenie from "./schools/zniszczenie.ts";
import skills from "./skills.ts";
import tables from "./tables.ts";

export const CONTENT_FILES: readonly ContentFile[] = [
  { path: "classes/czarnoksieznik.ts", data: classes_czarnoksieznik },
  {
    path: "classes/czarnoksieznik/paths/czarnoksieznik_czarnego_zniwa.ts",
    data: classes_czarnoksieznik_paths_czarnoksieznik_czarnego_zniwa,
  },
  {
    path: "classes/czarnoksieznik/paths/czarownik_pustki.ts",
    data: classes_czarnoksieznik_paths_czarownik_pustki,
  },
  {
    path: "classes/czarnoksieznik/paths/imp_onujacy_czarownik.ts",
    data: classes_czarnoksieznik_paths_imp_onujacy_czarownik,
  },
  {
    path: "classes/czarnoksieznik/paths/lamacz_umyslow.ts",
    data: classes_czarnoksieznik_paths_lamacz_umyslow,
  },
  {
    path: "classes/czarnoksieznik/paths/lowca_demonow.ts",
    data: classes_czarnoksieznik_paths_lowca_demonow,
  },
  {
    path: "classes/czarnoksieznik/paths/nekrolita.ts",
    data: classes_czarnoksieznik_paths_nekrolita,
  },
  {
    path: "classes/czarnoksieznik/paths/plugawiciel_krwi.ts",
    data: classes_czarnoksieznik_paths_plugawiciel_krwi,
  },
  {
    path: "classes/czarnoksieznik/paths/prawnik_z_piekla_rodem.ts",
    data: classes_czarnoksieznik_paths_prawnik_z_piekla_rodem,
  },
  {
    path: "classes/czarnoksieznik/paths/sluzebnik_legionu.ts",
    data: classes_czarnoksieznik_paths_sluzebnik_legionu,
  },
  { path: "classes/druid.ts", data: classes_druid },
  {
    path: "classes/druid/paths/adept_astromancji.ts",
    data: classes_druid_paths_adept_astromancji,
  },
  {
    path: "classes/druid/paths/dinomanta.ts",
    data: classes_druid_paths_dinomanta,
  },
  {
    path: "classes/druid/paths/druid_kla.ts",
    data: classes_druid_paths_druid_kla,
  },
  {
    path: "classes/druid/paths/druid_koszmaru.ts",
    data: classes_druid_paths_druid_koszmaru,
  },
  {
    path: "classes/druid/paths/druid_plomieni.ts",
    data: classes_druid_paths_druid_plomieni,
  },
  {
    path: "classes/druid/paths/grzybomanta.ts",
    data: classes_druid_paths_grzybomanta,
  },
  {
    path: "classes/druid/paths/kaznodzieja_xaviusa.ts",
    data: classes_druid_paths_kaznodzieja_xaviusa,
  },
  {
    path: "classes/druid/paths/mieszkaniec_moczarow.ts",
    data: classes_druid_paths_mieszkaniec_moczarow,
  },
  {
    path: "classes/druid/paths/mowca_lasu.ts",
    data: classes_druid_paths_mowca_lasu,
  },
  {
    path: "classes/druid/paths/nauki_cenariusa.ts",
    data: classes_druid_paths_nauki_cenariusa,
  },
  { path: "classes/kaplan.ts", data: classes_kaplan },
  {
    path: "classes/kaplan/paths/dziedzic_starozytnych.ts",
    data: classes_kaplan_paths_dziedzic_starozytnych,
  },
  {
    path: "classes/kaplan/paths/kaplan_banku_swiatowego.ts",
    data: classes_kaplan_paths_kaplan_banku_swiatowego,
  },
  {
    path: "classes/kaplan/paths/kaplan_dzikich_bogow.ts",
    data: classes_kaplan_paths_kaplan_dzikich_bogow,
  },
  {
    path: "classes/kaplan/paths/kaplan_tytanow.ts",
    data: classes_kaplan_paths_kaplan_tytanow,
  },
  {
    path: "classes/kaplan/paths/kaplan_uczty.ts",
    data: classes_kaplan_paths_kaplan_uczty,
  },
  {
    path: "classes/kaplan/paths/krwawy_apostol.ts",
    data: classes_kaplan_paths_krwawy_apostol,
  },
  {
    path: "classes/kaplan/paths/kultysta_przedwiecznych_bogow.ts",
    data: classes_kaplan_paths_kultysta_przedwiecznych_bogow,
  },
  {
    path: "classes/kaplan/paths/lowca_cieni.ts",
    data: classes_kaplan_paths_lowca_cieni,
  },
  {
    path: "classes/kaplan/paths/mentalista.ts",
    data: classes_kaplan_paths_mentalista,
  },
  {
    path: "classes/kaplan/paths/opiekun_swietych_plomieni.ts",
    data: classes_kaplan_paths_opiekun_swietych_plomieni,
  },
  { path: "classes/kaplan/paths/prorok.ts", data: classes_kaplan_paths_prorok },
  {
    path: "classes/kaplan/paths/straznik_umarlych.ts",
    data: classes_kaplan_paths_straznik_umarlych,
  },
  {
    path: "classes/kaplan/paths/wyznawca_swietego_swiatla.ts",
    data: classes_kaplan_paths_wyznawca_swietego_swiatla,
  },
  {
    path: "classes/kaplan/paths/zawierzony_smokom.ts",
    data: classes_kaplan_paths_zawierzony_smokom,
  },
  { path: "classes/lotr.ts", data: classes_lotr },
  { path: "classes/lotr/paths/blazen.ts", data: classes_lotr_paths_blazen },
  { path: "classes/lotr/paths/bukanier.ts", data: classes_lotr_paths_bukanier },
  { path: "classes/lotr/paths/komandos.ts", data: classes_lotr_paths_komandos },
  { path: "classes/lotr/paths/msciciel.ts", data: classes_lotr_paths_msciciel },
  {
    path: "classes/lotr/paths/przedsiebiorca.ts",
    data: classes_lotr_paths_przedsiebiorca,
  },
  {
    path: "classes/lotr/paths/szef_kuchni.ts",
    data: classes_lotr_paths_szef_kuchni,
  },
  {
    path: "classes/lotr/paths/szybkostrzelny.ts",
    data: classes_lotr_paths_szybkostrzelny,
  },
  {
    path: "classes/lotr/paths/truciciel.ts",
    data: classes_lotr_paths_truciciel,
  },
  {
    path: "classes/lotr/paths/zawodowiec.ts",
    data: classes_lotr_paths_zawodowiec,
  },
  { path: "classes/lotr/paths/zwadzca.ts", data: classes_lotr_paths_zwadzca },
  { path: "classes/lowca.ts", data: classes_lowca },
  {
    path: "classes/lowca/paths/demoniczny_tropiciel.ts",
    data: classes_lowca_paths_demoniczny_tropiciel,
  },
  {
    path: "classes/lowca/paths/jazda_partyzancka.ts",
    data: classes_lowca_paths_jazda_partyzancka,
  },
  {
    path: "classes/lowca/paths/lowca_glow.ts",
    data: classes_lowca_paths_lowca_glow,
  },
  {
    path: "classes/lowca/paths/lowca_grubego_zwierza.ts",
    data: classes_lowca_paths_lowca_grubego_zwierza,
  },
  {
    path: "classes/lowca/paths/szalony_naukowiec.ts",
    data: classes_lowca_paths_szalony_naukowiec,
  },
  {
    path: "classes/lowca/paths/treser_cyrkowy.ts",
    data: classes_lowca_paths_treser_cyrkowy,
  },
  {
    path: "classes/lowca/paths/wladca_bestii.ts",
    data: classes_lowca_paths_wladca_bestii,
  },
  {
    path: "classes/lowca/paths/wybraniec_dzikich_ostepow.ts",
    data: classes_lowca_paths_wybraniec_dzikich_ostepow,
  },
  { path: "classes/mag.ts", data: classes_mag },
  {
    path: "classes/mag/paths/akolita_kultu_potepionych.ts",
    data: classes_mag_paths_akolita_kultu_potepionych,
  },
  { path: "classes/mag/paths/alchemik.ts", data: classes_mag_paths_alchemik },
  {
    path: "classes/mag/paths/arkaniczny_animator.ts",
    data: classes_mag_paths_arkaniczny_animator,
  },
  {
    path: "classes/mag/paths/dziedzic_tytanow.ts",
    data: classes_mag_paths_dziedzic_tytanow,
  },
  {
    path: "classes/mag/paths/mag_dalaranu.ts",
    data: classes_mag_paths_mag_dalaranu,
  },
  {
    path: "classes/mag/paths/mag_starszej_drogi.ts",
    data: classes_mag_paths_mag_starszej_drogi,
  },
  {
    path: "classes/mag/paths/magiczne_ostrze.ts",
    data: classes_mag_paths_magiczne_ostrze,
  },
  { path: "classes/mag/paths/piromanta.ts", data: classes_mag_paths_piromanta },
  {
    path: "classes/mag/paths/spaczony_mag.ts",
    data: classes_mag_paths_spaczony_mag,
  },
  { path: "classes/mag/paths/technomag.ts", data: classes_mag_paths_technomag },
  {
    path: "classes/mag/paths/wedrujacy_w_czasie.ts",
    data: classes_mag_paths_wedrujacy_w_czasie,
  },
  {
    path: "classes/mag/paths/zaklinacz_bojowy.ts",
    data: classes_mag_paths_zaklinacz_bojowy,
  },
  { path: "classes/majster.ts", data: classes_majster },
  {
    path: "classes/majster/paths/gnomia_inzynieria.ts",
    data: classes_majster_paths_gnomia_inzynieria,
  },
  {
    path: "classes/majster/paths/goblinska_inzynieria.ts",
    data: classes_majster_paths_goblinska_inzynieria,
  },
  {
    path: "classes/majster/paths/inzynieria_draenei.ts",
    data: classes_majster_paths_inzynieria_draenei,
  },
  {
    path: "classes/majster/paths/inzynieria_mogu.ts",
    data: classes_majster_paths_inzynieria_mogu,
  },
  {
    path: "classes/majster/paths/inzynieria_plagi.ts",
    data: classes_majster_paths_inzynieria_plagi,
  },
  {
    path: "classes/majster/paths/inzynieria_plonacego_legionu.ts",
    data: classes_majster_paths_inzynieria_plonacego_legionu,
  },
  {
    path: "classes/majster/paths/inzynieria_saperska.ts",
    data: classes_majster_paths_inzynieria_saperska,
  },
  {
    path: "classes/majster/paths/krasnoludzka_inzynieria.ts",
    data: classes_majster_paths_krasnoludzka_inzynieria,
  },
  {
    path: "classes/majster/paths/tytaniczna_inzynieria.ts",
    data: classes_majster_paths_tytaniczna_inzynieria,
  },
  { path: "classes/mnich.ts", data: classes_mnich },
  {
    path: "classes/mnich/paths/droga_burzy_ziemi_i_ognia.ts",
    data: classes_mnich_paths_droga_burzy_ziemi_i_ognia,
  },
  {
    path: "classes/mnich/paths/droga_cieni.ts",
    data: classes_mnich_paths_droga_cieni,
  },
  {
    path: "classes/mnich/paths/droga_duszy.ts",
    data: classes_mnich_paths_droga_duszy,
  },
  {
    path: "classes/mnich/paths/droga_niebian.ts",
    data: classes_mnich_paths_droga_niebian,
  },
  {
    path: "classes/mnich/paths/droga_ostrza.ts",
    data: classes_mnich_paths_droga_ostrza,
  },
  {
    path: "classes/mnich/paths/droga_piesci.ts",
    data: classes_mnich_paths_droga_piesci,
  },
  {
    path: "classes/mnich/paths/droga_plomienia.ts",
    data: classes_mnich_paths_droga_plomienia,
  },
  {
    path: "classes/mnich/paths/droga_pokoju.ts",
    data: classes_mnich_paths_droga_pokoju,
  },
  {
    path: "classes/mnich/paths/droga_rownowagi.ts",
    data: classes_mnich_paths_droga_rownowagi,
  },
  {
    path: "classes/mnich/paths/droga_ziol.ts",
    data: classes_mnich_paths_droga_ziol,
  },
  { path: "classes/paladyn.ts", data: classes_paladyn },
  {
    path: "classes/paladyn/paths/kleryk_kuzni.ts",
    data: classes_paladyn_paths_kleryk_kuzni,
  },
  {
    path: "classes/paladyn/paths/lamacz_zaklec.ts",
    data: classes_paladyn_paths_lamacz_zaklec,
  },
  {
    path: "classes/paladyn/paths/obronca.ts",
    data: classes_paladyn_paths_obronca,
  },
  {
    path: "classes/paladyn/paths/rycerz_smierci.ts",
    data: classes_paladyn_paths_rycerz_smierci,
  },
  {
    path: "classes/paladyn/paths/rycerz_srebrnej_dloni.ts",
    data: classes_paladyn_paths_rycerz_srebrnej_dloni,
  },
  {
    path: "classes/paladyn/paths/sloncowierca.ts",
    data: classes_paladyn_paths_sloncowierca,
  },
  {
    path: "classes/paladyn/paths/smoczy_czempion.ts",
    data: classes_paladyn_paths_smoczy_czempion,
  },
  {
    path: "classes/paladyn/paths/tarczownik.ts",
    data: classes_paladyn_paths_tarczownik,
  },
  { path: "classes/szaman.ts", data: classes_szaman },
  {
    path: "classes/szaman/paths/bagienny_pustelnik.ts",
    data: classes_szaman_paths_bagienny_pustelnik,
  },
  {
    path: "classes/szaman/paths/elementalista_kregu_ziemi.ts",
    data: classes_szaman_paths_elementalista_kregu_ziemi,
  },
  {
    path: "classes/szaman/paths/goblinska_szkola_szamanizmu.ts",
    data: classes_szaman_paths_goblinska_szkola_szamanizmu,
  },
  {
    path: "classes/szaman/paths/kultysta_mlota_zmierzchu.ts",
    data: classes_szaman_paths_kultysta_mlota_zmierzchu,
  },
  {
    path: "classes/szaman/paths/medrzec_glebin.ts",
    data: classes_szaman_paths_medrzec_glebin,
  },
  {
    path: "classes/szaman/paths/mowca_duchow.ts",
    data: classes_szaman_paths_mowca_duchow,
  },
  {
    path: "classes/szaman/paths/mroczny_szaman.ts",
    data: classes_szaman_paths_mroczny_szaman,
  },
  { path: "classes/szaman/paths/prorok.ts", data: classes_szaman_paths_prorok },
  {
    path: "classes/szaman/paths/stroz_duchow_dziczy.ts",
    data: classes_szaman_paths_stroz_duchow_dziczy,
  },
  {
    path: "classes/szaman/paths/szaman_bitewny.ts",
    data: classes_szaman_paths_szaman_bitewny,
  },
  {
    path: "classes/szaman/paths/wiedzma.ts",
    data: classes_szaman_paths_wiedzma,
  },
  {
    path: "classes/szaman/paths/zaklinacz_bojowy.ts",
    data: classes_szaman_paths_zaklinacz_bojowy,
  },
  { path: "classes/wojownik.ts", data: classes_wojownik },
  {
    path: "classes/wojownik/paths/berserker.ts",
    data: classes_wojownik_paths_berserker,
  },
  {
    path: "classes/wojownik/paths/dziki_barbarzynca.ts",
    data: classes_wojownik_paths_dziki_barbarzynca,
  },
  {
    path: "classes/wojownik/paths/gladiator.ts",
    data: classes_wojownik_paths_gladiator,
  },
  {
    path: "classes/wojownik/paths/karczemny_awanturnik.ts",
    data: classes_wojownik_paths_karczemny_awanturnik,
  },
  {
    path: "classes/wojownik/paths/kowal_wojenny.ts",
    data: classes_wojownik_paths_kowal_wojenny,
  },
  {
    path: "classes/wojownik/paths/piesniarz_bitewny.ts",
    data: classes_wojownik_paths_piesniarz_bitewny,
  },
  {
    path: "classes/wojownik/paths/pogromca.ts",
    data: classes_wojownik_paths_pogromca,
  },
  {
    path: "classes/wojownik/paths/rycerz.ts",
    data: classes_wojownik_paths_rycerz,
  },
  {
    path: "classes/wojownik/paths/technologiczna_piechota.ts",
    data: classes_wojownik_paths_technologiczna_piechota,
  },
  {
    path: "classes/wojownik/paths/wojownik_zywiolow.ts",
    data: classes_wojownik_paths_wojownik_zywiolow,
  },
  {
    path: "classes/wojownik/paths/zolnierz_upadlych.ts",
    data: classes_wojownik_paths_zolnierz_upadlych,
  },
  {
    path: "classes/wojownik/paths/zwojownik.ts",
    data: classes_wojownik_paths_zwojownik,
  },
  { path: "crafting.ts", data: crafting },
  { path: "creatures.ts", data: creatures },
  { path: "items.ts", data: items },
  { path: "keywords.ts", data: keywords },
  { path: "leftovers.ts", data: leftovers },
  { path: "meta.ts", data: meta },
  { path: "races/aqir.ts", data: races_aqir },
  { path: "races/arakkoa.ts", data: races_arakkoa },
  { path: "races/centaury.ts", data: races_centaury },
  { path: "races/draenei.ts", data: races_draenei },
  { path: "races/eteryczni.ts", data: races_eteryczni },
  { path: "races/furbolgi.ts", data: races_furbolgi },
  { path: "races/gnolle.ts", data: races_gnolle },
  { path: "races/gnomy.ts", data: races_gnomy },
  { path: "races/gobliny.ts", data: races_gobliny },
  { path: "races/grummle.ts", data: races_grummle },
  { path: "races/hozeni.ts", data: races_hozeni },
  { path: "races/jinyu.ts", data: races_jinyu },
  { path: "races/koboldy.ts", data: races_koboldy },
  { path: "races/kolcobestie.ts", data: races_kolcobestie },
  { path: "races/krasnoludy.ts", data: races_krasnoludy },
  { path: "races/krolestwo_gilneas.ts", data: races_krolestwo_gilneas },
  { path: "races/ludzie.ts", data: races_ludzie },
  { path: "races/mogu.ts", data: races_mogu },
  { path: "races/murloki.ts", data: races_murloki },
  { path: "races/nagi.ts", data: races_nagi },
  { path: "races/nieumarli.ts", data: races_nieumarli },
  { path: "races/niffeni.ts", data: races_niffeni },
  { path: "races/nocne_elfy.ts", data: races_nocne_elfy },
  { path: "races/ogry.ts", data: races_ogry },
  { path: "races/orkowie.ts", data: races_orkowie },
  { path: "races/pandareni.ts", data: races_pandareni },
  { path: "races/plemiona_trolli.ts", data: races_plemiona_trolli },
  { path: "races/saurokowie.ts", data: races_saurokowie },
  { path: "races/sethrakowie.ts", data: races_sethrakowie },
  { path: "races/smoczy_sluzebnicy.ts", data: races_smoczy_sluzebnicy },
  { path: "races/taureni.ts", data: races_taureni },
  { path: "races/tolvir.ts", data: races_tolvir },
  { path: "races/tortollanie.ts", data: races_tortollanie },
  {
    path: "races/trolle_mrocznej_wloczni.ts",
    data: races_trolle_mrocznej_wloczni,
  },
  { path: "races/trolle_zandalari.ts", data: races_trolle_zandalari },
  { path: "races/tuskarrowie.ts", data: races_tuskarrowie },
  { path: "races/vrykule.ts", data: races_vrykule },
  { path: "races/vulpera.ts", data: races_vulpera },
  { path: "races/wysokie_elfy.ts", data: races_wysokie_elfy },
  { path: "races/zarodnikowce.ts", data: races_zarodnikowce },
  { path: "rules.ts", data: rules },
  { path: "schools/chodzacy_po_wietrze.ts", data: schools_chodzacy_po_wietrze },
  { path: "schools/cien.ts", data: schools_cien },
  { path: "schools/cierpienie.ts", data: schools_cierpienie },
  {
    path: "schools/czarna_ksiega_smierci.ts",
    data: schools_czarna_ksiega_smierci,
  },
  { path: "schools/demonologia.ts", data: schools_demonologia },
  { path: "schools/dyscyplina.ts", data: schools_dyscyplina },
  { path: "schools/dzikosc.ts", data: schools_dzikosc },
  { path: "schools/fortyfikacja.ts", data: schools_fortyfikacja },
  { path: "schools/furia.ts", data: schools_furia },
  { path: "schools/gorzelnik.ts", data: schools_gorzelnik },
  { path: "schools/harmonia_zywiolow.ts", data: schools_harmonia_zywiolow },
  { path: "schools/inzynieria_ogolna.ts", data: schools_inzynieria_ogolna },
  { path: "schools/ksiega_dominacji.ts", data: schools_ksiega_dominacji },
  { path: "schools/ksiega_harpunnika.ts", data: schools_ksiega_harpunnika },
  {
    path: "schools/ksiega_inskrypcji_krag_i.ts",
    data: schools_ksiega_inskrypcji_krag_i,
  },
  {
    path: "schools/ksiega_inskrypcji_kregi_ii_iii.ts",
    data: schools_ksiega_inskrypcji_kregi_ii_iii,
  },
  { path: "schools/ksiega_kosmosu.ts", data: schools_ksiega_kosmosu },
  { path: "schools/ksiega_krwi.ts", data: schools_ksiega_krwi },
  { path: "schools/ksiega_kucharska.ts", data: schools_ksiega_kucharska },
  { path: "schools/ksiega_magii_chaosu.ts", data: schools_ksiega_magii_chaosu },
  {
    path: "schools/ksiega_manewrow_jezdzieckich.ts",
    data: schools_ksiega_manewrow_jezdzieckich,
  },
  {
    path: "schools/ksiega_mocy_tajemnych.ts",
    data: schools_ksiega_mocy_tajemnych,
  },
  { path: "schools/ksiega_moczarow.ts", data: schools_ksiega_moczarow },
  { path: "schools/ksiega_mrozu.ts", data: schools_ksiega_mrozu },
  { path: "schools/ksiega_ognia.ts", data: schools_ksiega_ognia },
  { path: "schools/ksiega_paktow.ts", data: schools_ksiega_paktow },
  { path: "schools/ksiega_pojedynkow.ts", data: schools_ksiega_pojedynkow },
  {
    path: "schools/ksiega_tajemnic_alchemicznych_krag_i.ts",
    data: schools_ksiega_tajemnic_alchemicznych_krag_i,
  },
  { path: "schools/ksiega_tarczownika.ts", data: schools_ksiega_tarczownika },
  { path: "schools/ksiega_technologii.ts", data: schools_ksiega_technologii },
  { path: "schools/ksiega_zaklinania.ts", data: schools_ksiega_zaklinania },
  { path: "schools/ksiega_zmierzchu.ts", data: schools_ksiega_zmierzchu },
  { path: "schools/magia_uniwersalna.ts", data: schools_magia_uniwersalna },
  { path: "schools/mistrzostwo_cieni.ts", data: schools_mistrzostwo_cieni },
  { path: "schools/ochrona.ts", data: schools_ochrona },
  { path: "schools/odnowienie.ts", data: schools_odnowienie },
  { path: "schools/ogien.ts", data: schools_ogien },
  { path: "schools/orez.ts", data: schools_orez },
  { path: "schools/pomsta.ts", data: schools_pomsta },
  { path: "schools/powietrze.ts", data: schools_powietrze },
  { path: "schools/protekcja.ts", data: schools_protekcja },
  { path: "schools/przetrwanie.ts", data: schools_przetrwanie },
  { path: "schools/rownowaga.ts", data: schools_rownowaga },
  { path: "schools/rozbiorka.ts", data: schools_rozbiorka },
  { path: "schools/strzelectwo.ts", data: schools_strzelectwo },
  { path: "schools/swiatlo.ts", data: schools_swiatlo },
  { path: "schools/swiatlo_kaplana.ts", data: schools_swiatlo_kaplana },
  { path: "schools/tkanie_mgiel.ts", data: schools_tkanie_mgiel },
  { path: "schools/walka.ts", data: schools_walka },
  {
    path: "schools/wielka_ksiega_grzybow.ts",
    data: schools_wielka_ksiega_grzybow,
  },
  {
    path: "schools/wladza_nad_zwierzetami.ts",
    data: schools_wladza_nad_zwierzetami,
  },
  { path: "schools/woda.ts", data: schools_woda },
  { path: "schools/wsparcie.ts", data: schools_wsparcie },
  { path: "schools/zabojstwo.ts", data: schools_zabojstwo },
  {
    path: "schools/zakazana_ksiega_nekromancji.ts",
    data: schools_zakazana_ksiega_nekromancji,
  },
  { path: "schools/ziemia.ts", data: schools_ziemia },
  { path: "schools/zniszczenie.ts", data: schools_zniszczenie },
  { path: "skills.ts", data: skills },
  { path: "tables.ts", data: tables },
];
