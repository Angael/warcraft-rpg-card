/** Migrator-only resolution of v1 skill picks against handbook grant options. */
import { handbookChoiceOptions } from "@/domain/engine/handbookGrants";
import { handbookSkillIdFromV1 } from "./skillKeys";

export const resolveV1SkillChoice = (choice: string, value: string) => {
  const separator = choice.lastIndexOf("/");
  const choiceId = choice.slice(separator + 1);
  if (separator < 0 || choiceId !== "advanced_skill") return { value };

  const options = handbookChoiceOptions(choice.slice(0, separator), choiceId);
  if (!options || options.some((option) => option.id === value))
    return { value };

  const id = handbookSkillIdFromV1(value);
  if (!id) return { value, unknownSkillKey: value };
  // The persisted choice points to the option slug; its grant points to the full skill ID.
  const option = options.find((option) =>
    option.grants.some(
      (grant) => grant.kind === "skillRank" && grant.skillId === id,
    ),
  );
  return { value: option?.id ?? value };
};
