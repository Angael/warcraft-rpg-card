import { PATH_DRUID_DRUID_KLA } from "@/data/paths/druid/druid_kla";
import { PATH_LOTR_TRUCICIEL } from "@/data/paths/lotr/truciciel";
import type { ClassPathDefinition } from "@/data/paths/types";
import { PATH_WOJOWNIK_GLADIATOR } from "@/data/paths/wojownik/gladiator";
import { CLASS_PATH_ID, type ClassPathId } from "@/types/enums";

export const CLASS_PATH_DEFINITIONS: Partial<
  Record<ClassPathId, ClassPathDefinition>
> = {
  [CLASS_PATH_ID.wojownik_gladiator]: PATH_WOJOWNIK_GLADIATOR,
  [CLASS_PATH_ID.lotr_truciciel]: PATH_LOTR_TRUCICIEL,
  [CLASS_PATH_ID.druid_druid_kla]: PATH_DRUID_DRUID_KLA,
};

export type {
  ClassPathDefinition,
  ClassPathDecisionDefinition,
} from "@/data/paths/types";
