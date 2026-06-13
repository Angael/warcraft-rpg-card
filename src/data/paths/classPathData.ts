import { PATH_CZARNOKSIEZNIK_LOWCA_DEMONOW } from "@/data/paths/czarnoksieznik/lowca_demonow";
import { PATH_CZARNOKSIEZNIK_PLUGAWICIEL_KRWI } from "@/data/paths/czarnoksieznik/plugawiciel_krwi";
import { PATH_DRUID_DRUID_KLA } from "@/data/paths/druid/druid_kla";
import { PATH_KAPLAN_KAPLAN_TYTANOW } from "@/data/paths/kaplan/kaplan_tytanow";
import { PATH_LOTR_SZYBKOSTRZELNY } from "@/data/paths/lotr/szybkostrzelny";
import { PATH_LOTR_TRUCICIEL } from "@/data/paths/lotr/truciciel";
import { PATH_MAG_MAG_DALARANU } from "@/data/paths/mag/mag_dalaranu";
import { PATH_SZAMAN_SZAMAN_BITEWNY } from "@/data/paths/szaman/szaman_bitewny";
import type { ClassPathDefinition } from "@/data/paths/types";
import { PATH_WOJOWNIK_BERSERKER } from "@/data/paths/wojownik/berserker";
import { PATH_WOJOWNIK_GLADIATOR } from "@/data/paths/wojownik/gladiator";
import { PATH_WOJOWNIK_PIESNIARZ_BITEWNY } from "@/data/paths/wojownik/piesniarz_bitewny";
import { PATH_WOJOWNIK_POGROMCA } from "@/data/paths/wojownik/pogromca";
import { PATH_WOJOWNIK_RYCERZ } from "@/data/paths/wojownik/rycerz";
import { CLASS_PATH_ID, type ClassPathId } from "@/types/enums";

export const CLASS_PATH_DEFINITIONS: Partial<
  Record<ClassPathId, ClassPathDefinition>
> = {
  [CLASS_PATH_ID.wojownik_rycerz]: PATH_WOJOWNIK_RYCERZ,
  [CLASS_PATH_ID.wojownik_gladiator]: PATH_WOJOWNIK_GLADIATOR,
  [CLASS_PATH_ID.wojownik_berserker]: PATH_WOJOWNIK_BERSERKER,
  [CLASS_PATH_ID.wojownik_pogromca]: PATH_WOJOWNIK_POGROMCA,
  [CLASS_PATH_ID.wojownik_piesniarz_bitewny]: PATH_WOJOWNIK_PIESNIARZ_BITEWNY,
  [CLASS_PATH_ID.lotr_truciciel]: PATH_LOTR_TRUCICIEL,
  [CLASS_PATH_ID.lotr_szybkostrzelny]: PATH_LOTR_SZYBKOSTRZELNY,
  [CLASS_PATH_ID.kaplan_kaplan_tytanow]: PATH_KAPLAN_KAPLAN_TYTANOW,
  [CLASS_PATH_ID.druid_druid_kla]: PATH_DRUID_DRUID_KLA,
  [CLASS_PATH_ID.czarnoksieznik_lowca_demonow]:
    PATH_CZARNOKSIEZNIK_LOWCA_DEMONOW,
  [CLASS_PATH_ID.czarnoksieznik_plugawiciel_krwi]:
    PATH_CZARNOKSIEZNIK_PLUGAWICIEL_KRWI,
  [CLASS_PATH_ID.szaman_szaman_bitewny]: PATH_SZAMAN_SZAMAN_BITEWNY,
  [CLASS_PATH_ID.mag_mag_dalaranu]: PATH_MAG_MAG_DALARANU,
};

export type {
  ClassPathDefinition,
  ClassPathDecisionDefinition,
} from "@/data/paths/types";
