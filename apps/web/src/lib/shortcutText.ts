/**
 * Why: shared names for the handbook shortcut tokens (characteristics + MBB/MBS/SM/UM + character level).
 * Use in: formula resolution (`lib/formula`) and anything labelling those tokens.
 * Keep out: parsing (see `lib/formula`) and rendering (`components/shared/FormulaText`).
 */
import { ruleName } from "@/lib/handbookRules";
import { getSkillNameByKey } from "@/lib/skillReferenceData";
import type { Characteristic } from "@/types/enums";

export type AdvancedShortcutToken = "MBB" | "MBS" | "SM" | "UM" | "LVL";
export type ShortcutToken = Characteristic | AdvancedShortcutToken;

export const ADVANCED_SHORTCUT_NAMES: Record<AdvancedShortcutToken, string> = {
  MBB: getSkillNameByKey("skill:mistrzostwo_broni_bialej"),
  MBS: getSkillNameByKey("skill:mistrzostwo_broni_strzeleckiej"),
  SM: getSkillNameByKey("skill:sztuka_magiczna"),
  UM: ruleName("keyword:umiejetnosci_magiczne"),
  /** Written "1/5 poziomu" in the handbook; only ever resolved as a fraction. */
  LVL: "Poziom",
};
