/**
 * Evaluates handbook purchase notes for warning displays using the current sheet.
 * Call with derived values and the PU already spent in each book.
 */
import type { DerivedCharacter } from "@/domain/engine/derive";
import type { SkillKey } from "@/types/grants/unified";
import type { RequirementRule } from "@wrpg/handbook";
import { bookSchoolIds } from "./bookAccess";
import type { HandbookAbility, HandbookSchoolId } from "./handbookAbilities";

export interface PurchaseRequirementContext {
  level: number;
  derived: DerivedCharacter;
  boughtPuBySchool: Partial<Record<HandbookSchoolId, number>>;
  pickedEntryIds?: ReadonlySet<string>;
}

interface UnmetRequirement {
  text: string;
  rules: RequirementRule[];
}

export function unmetRequirements(
  ability: HandbookAbility,
  context: PurchaseRequirementContext,
): UnmetRequirement[] {
  const { derived, level, boughtPuBySchool, pickedEntryIds } = context;
  const results: UnmetRequirement[] = [];
  const owns = (id: string) =>
    Object.hasOwn(derived.abilities, id) ||
    ((id.startsWith("pathOption:") || id.startsWith("talent:")) &&
      pickedEntryIds?.has(id) === true);

  const meets = (rule: RequirementRule): boolean => {
    switch (rule.kind) {
      case "stat":
        return (
          rule.stats.reduce(
            (sum, stat) => sum + derived.characteristics[stat].total,
            0,
          ) >= rule.min
        );
      case "level":
        return level >= rule.min;
      case "skill":
        return (
          (derived.skills[rule.skillId as SkillKey]?.rank ?? 0) >= rule.rank
        );
      case "owns":
        return rule.entryIds.every((id) => id === ability.id || owns(id));
      case "excludes":
        return rule.entryIds.every((id) => id === ability.id || !owns(id));
      case "schoolAccess":
        return bookSchoolIds({ classId: derived.classId, derived }).some(
          ({ schoolId }) => schoolId === rule.schoolId,
        );
      case "puInSchool":
        return (
          (boughtPuBySchool[rule.schoolId as HandbookSchoolId] ?? 0) >=
          rule.amount
        );
    }
  };

  let coveredMinLevel = false;
  ability.requirements.forEach((text, index) => {
    const rules = ability.requirementRules?.[index];
    if (!rules) return;
    if (
      rules.some(
        (rule) =>
          rule.kind === "level" &&
          rule.min >= (ability.minLevel ?? Number.POSITIVE_INFINITY),
      )
    )
      coveredMinLevel = true;
    if (!rules.every(meets)) results.push({ text, rules });
  });
  const min = ability.minLevel;
  if (min !== undefined && level < min && !coveredMinLevel)
    results.push({ text: `poziom ${min}`, rules: [{ kind: "level", min }] });

  return results;
}
