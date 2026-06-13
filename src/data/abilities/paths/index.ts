import type { PathAbilityDefinition } from "./types";

export type { PathAbilityDefinition } from "./types";

export { PATH_DRUID_KLA_ABILITIES } from "./druid/druid_kla";
export { PATH_KAPLAN_TYTANOW_ABILITIES } from "./kaplan/kaplan_tytanow";
export { PATH_MAG_DALARANU_ABILITIES } from "./mag/mag_dalaranu";
export { PATH_BERSERKER_ABILITIES } from "./wojownik/berserker";
export { PATH_GLADIATOR_ABILITIES } from "./wojownik/gladiator";
export { PATH_PIESNIARZ_BITEWNY_ABILITIES } from "./wojownik/piesniarz_bitewny";
export { PATH_POGROMCA_ABILITIES } from "./wojownik/pogromca";
export { PATH_RYCERZ_ABILITIES } from "./wojownik/rycerz";
export { PATH_SZYBKOSTRZELNY_ABILITIES } from "./lotr/szybkostrzelny";
export { PATH_TRUCICIEL_ABILITIES } from "./lotr/truciciel";
export { PATH_LOWCA_DEMONOW_ABILITIES } from "./czarnoksieznik/lowca_demonow";
export { PATH_PLUGAWICIEL_KRWI_ABILITIES } from "./czarnoksieznik/plugawiciel_krwi";
export { PATH_SZAMAN_BITEWNY_ABILITIES } from "./szaman/szaman_bitewny";

import { PATH_LOWCA_DEMONOW_ABILITIES } from "./czarnoksieznik/lowca_demonow";
import { PATH_PLUGAWICIEL_KRWI_ABILITIES } from "./czarnoksieznik/plugawiciel_krwi";
import { PATH_DRUID_KLA_ABILITIES } from "./druid/druid_kla";
import { PATH_KAPLAN_TYTANOW_ABILITIES } from "./kaplan/kaplan_tytanow";
import { PATH_SZYBKOSTRZELNY_ABILITIES } from "./lotr/szybkostrzelny";
import { PATH_TRUCICIEL_ABILITIES } from "./lotr/truciciel";
import { PATH_MAG_DALARANU_ABILITIES } from "./mag/mag_dalaranu";
import { PATH_SZAMAN_BITEWNY_ABILITIES } from "./szaman/szaman_bitewny";
import { PATH_BERSERKER_ABILITIES } from "./wojownik/berserker";
import { PATH_GLADIATOR_ABILITIES } from "./wojownik/gladiator";
import { PATH_PIESNIARZ_BITEWNY_ABILITIES } from "./wojownik/piesniarz_bitewny";
import { PATH_POGROMCA_ABILITIES } from "./wojownik/pogromca";
import { PATH_RYCERZ_ABILITIES } from "./wojownik/rycerz";

export const ALL_PATH_ABILITIES: Record<string, PathAbilityDefinition>[] = [
  PATH_RYCERZ_ABILITIES,
  PATH_GLADIATOR_ABILITIES,
  PATH_BERSERKER_ABILITIES,
  PATH_POGROMCA_ABILITIES,
  PATH_PIESNIARZ_BITEWNY_ABILITIES,
  PATH_TRUCICIEL_ABILITIES,
  PATH_SZYBKOSTRZELNY_ABILITIES,
  PATH_KAPLAN_TYTANOW_ABILITIES,
  PATH_MAG_DALARANU_ABILITIES,
  PATH_DRUID_KLA_ABILITIES,
  PATH_LOWCA_DEMONOW_ABILITIES,
  PATH_PLUGAWICIEL_KRWI_ABILITIES,
  PATH_SZAMAN_BITEWNY_ABILITIES,
];
