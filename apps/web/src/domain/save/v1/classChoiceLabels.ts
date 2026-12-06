/**
 * Restores ID-based class picks from old saves during migration. The label
 * table freezes the v1 starting data and the engine's original label mapping.
 */
import { handbookChoiceOptions } from "@/domain/engine/handbookGrants";
import type { ClassCreationChoices } from "@/types/classProgression";
import {
  CHARACTERISTICS,
  type Characteristic,
  type ClassId,
} from "@/types/enums";
import { choiceKey } from "@wrpg/handbook";
import CLASS_CHOICE_LABELS from "./classChoiceLabels.json";

type LabelMap = Readonly<Partial<Record<string, string>>>;
const LABELS: Partial<
  Record<ClassId, { starterAbility: LabelMap; advancedSkill: LabelMap }>
> = CLASS_CHOICE_LABELS;

const optionFor = (labels: LabelMap | undefined, label: string) =>
  labels && Object.hasOwn(labels, label) ? labels[label] : undefined;

export const migrateClassChoiceLabels = (
  classId: string,
  labels: ClassCreationChoices | undefined,
  stored: Readonly<Record<string, string>> = {},
) => {
  const grantChoices = { ...stored };
  const unresolved: { field: string; value: string }[] = [];
  if (!labels) return { grantChoices, unresolved };

  const classLabels = LABELS[classId as ClassId];
  const picks = [
    {
      field: "chosenAbility",
      value: labels.chosenAbility,
      choiceId: "starter_ability",
      resolve: (value: string) => optionFor(classLabels?.starterAbility, value),
    },
    {
      field: "advancedSkillPackage",
      value: labels.advancedSkillPackage,
      choiceId: "advanced_skill",
      resolve: (value: string) => optionFor(classLabels?.advancedSkill, value),
    },
    {
      field: "chosenStat",
      value: labels.chosenStat,
      choiceId: "characteristic",
      resolve: (value: string) =>
        CHARACTERISTICS.includes(value as Characteristic)
          ? handbookChoiceOptions(classId, "characteristic")?.find(
              (option) => option.id === value.toLowerCase(),
            )?.id
          : undefined,
    },
  ];

  for (const { field, value, choiceId, resolve } of picks) {
    const key = choiceKey(classId, choiceId);
    if (!value || Object.hasOwn(grantChoices, key)) continue;
    const optionId = resolve(value);
    if (optionId) grantChoices[key] = optionId;
    else unresolved.push({ field, value });
  }
  return { grantChoices, unresolved };
};
