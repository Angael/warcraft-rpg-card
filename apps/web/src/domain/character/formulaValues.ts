/**
 * Why: the numbers a handbook formula ("UM + 10", "1/20 STR") needs, for any character.
 * Use in: useFormulaValues (the open character) and the campaign screens (another player's).
 * Keep out: parsing and evaluating formulas (lib/formula).
 */
import { deriveCharacter } from "@/domain/engine/characterDerived";
import { calculateClassBUM, calculateUM } from "@/lib/calculations";
import type { FormulaValues } from "@/lib/formula";
import {
  SKILL_REFERENCES,
  getSkillBonusForRank,
  getSkillRankByKey,
  getSkillReferenceByKey,
} from "@/lib/skillReferenceData";
import type { Character } from "@/types/character";
import { CHARACTERISTICS, isClassId } from "@/types/enums";

/** Null for a character that is still being created. */
export const formulaValuesOf = (character: Character): FormulaValues | null => {
  if (!character.isCreated) return null;
  const { characteristics, skillRanks, skills, derivedStats } =
    deriveCharacter(character);
  const values: FormulaValues = {};
  for (const c of CHARACTERISTICS) values[c] = characteristics[c].total;
  const skill = (id: string) => {
    const ref = getSkillReferenceByKey(id);
    return ref
      ? getSkillBonusForRank(ref, getSkillRankByKey(skillRanks, id))
      : 0;
  };
  values.LVL = character.experience.level;
  values.MBB = skill("skill:mistrzostwo_broni_bialej");
  values.MBS = skill("skill:mistrzostwo_broni_strzeleckiej");
  values.SM = skill("skill:sztuka_magiczna");
  if (isClassId(character.classId)) {
    const bum = calculateClassBUM(
      character.classId,
      characteristics.SPT.total,
      characteristics.CHA.total,
      characteristics.STA.total,
      characteristics.INT.total,
    );
    values.UM =
      calculateUM(
        bum,
        getSkillRankByKey(skillRanks, "skill:sztuka_magiczna"),
        character.abilities.bumBonusFromEquipment || 0,
      ) + derivedStats.magicSkills.bonus.total;
  }
  values.skillChances = Object.fromEntries(
    SKILL_REFERENCES.flatMap(({ id, name }) => {
      const [chance, ...others] = skills[id]?.chances ?? [];
      return chance === undefined || others.length ? [] : [[name, chance]];
    }),
  );
  return values;
};
