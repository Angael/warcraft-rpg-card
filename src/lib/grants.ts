import { getSkillReferenceByName } from "@/lib/skillReferenceData";
import type { Character } from "@/types/character";
import type { Characteristic } from "@/types/enums";
import type { GrantManifest, SkillGrant } from "@/types/grants";
import type { Skill } from "@/types/schemas/skills";

function buildSkillFromGrant(sg: SkillGrant): Skill | null {
  const ref = getSkillReferenceByName(sg.name);
  if (!ref) return null;
  return {
    name: ref.name,
    characteristic: ref.characteristics.join("/"),
    rank: sg.rank,
    bonus: 0,
    isAdvanced: ref.category === "advanced",
    effect: ref.effectByRank?.[sg.rank - 1] ?? "",
    description: ref.description,
    category: ref.category,
  };
}

/**
 * Applies a GrantManifest to a character, returning a new character with
 * stat bonuses, skills, and abilities applied. Pure function — no side effects.
 */
export function applyGrants(
  character: Character,
  manifest: GrantManifest,
): Character {
  let result = { ...character };

  // 1. Apply stat bonuses to characteristic bonus sub-field
  if (Object.keys(manifest.statBonuses).length > 0) {
    const chars = { ...result.characteristics };
    for (const [stat, bonus] of Object.entries(manifest.statBonuses)) {
      const key = stat as Characteristic;
      if (chars[key]) {
        chars[key] = {
          ...chars[key],
          bonus: chars[key].bonus + bonus,
        };
      }
    }
    result = { ...result, characteristics: chars };
  }

  // 2. Apply skills — add new or upgrade rank
  if (manifest.skills.length > 0) {
    const skills = [...result.skills];
    for (const sg of manifest.skills) {
      const lower = sg.name.toLocaleLowerCase("pl-PL");
      const existingIdx = skills.findIndex(
        (s) => s.name.toLocaleLowerCase("pl-PL") === lower,
      );

      if (existingIdx !== -1) {
        // Upgrade rank if grant is higher
        if (skills[existingIdx].rank < sg.rank) {
          const ref = getSkillReferenceByName(sg.name);
          skills[existingIdx] = {
            ...skills[existingIdx],
            rank: sg.rank,
            effect:
              ref?.effectByRank?.[sg.rank - 1] ?? skills[existingIdx].effect,
          };
        }
      } else {
        const newSkill = buildSkillFromGrant(sg);
        if (newSkill) skills.push(newSkill);
      }
    }
    result = { ...result, skills };
  }

  // 3. Apply abilities — add if not already owned
  if (manifest.abilities.length > 0) {
    const abilities = {
      ...result.abilities,
      abilities: [...result.abilities.abilities],
    };
    for (const ag of manifest.abilities) {
      const lower = ag.name.toLocaleLowerCase("pl-PL");
      const alreadyOwned = abilities.abilities.some(
        (a) => a.name.toLocaleLowerCase("pl-PL") === lower,
      );
      if (!alreadyOwned) {
        abilities.abilities.push({
          name: ag.name,
          description: ag.description,
          isPassive: ag.isPassive,
          puCost: 0,
          hasHelperNote: false,
          helperNote: "",
        });
      }
    }
    result = { ...result, abilities };
  }

  return result;
}
