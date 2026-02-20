import type { ClassTalentAbilityDefinition } from "./types";

export type { ClassTalentAbilityDefinition } from "./types";

export { DRUID_TALENT_ABILITIES } from "./druid";
export { LOTR_TALENT_ABILITIES } from "./lotr";
export { WOJOWNIK_TALENT_ABILITIES } from "./wojownik";

import { DRUID_TALENT_ABILITIES } from "./druid";
import { LOTR_TALENT_ABILITIES } from "./lotr";
import { WOJOWNIK_TALENT_ABILITIES } from "./wojownik";

export const ALL_CLASS_TALENT_ABILITIES: Record<
  string,
  ClassTalentAbilityDefinition
>[] = [
  WOJOWNIK_TALENT_ABILITIES,
  LOTR_TALENT_ABILITIES,
  DRUID_TALENT_ABILITIES,
];
