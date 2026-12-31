/**
 * Why: the few numbers that show what a new character is made of (pools, reactions, movement), so the
 * player sees what a split of the characteristics means before creating the character.
 * Use in: the wizard's characteristics and summary steps.
 * Keep out: formulas (derive() and refreshDerivedFields already did the maths).
 */
import { classResourcePools } from "@/domain/character/extraPools";
import { deriveCharacter } from "@/domain/engine/characterDerived";
import { getSkillNameByKey } from "@/lib/skillReferenceData";
import type { Character } from "@/types/character";

export interface StartingNumber {
  label: string;
  value: number;
  unit?: string;
}

const REACTIONS = [
  "skill:parada",
  "skill:unik",
  "skill:koncentracja",
  "skill:wytrzymalosc",
] as const;

export const startingNumbers = (character: Character): StartingNumber[] => {
  const derived = deriveCharacter(character);
  const { health, energy, rage, stamina } = character.resources;
  return [
    { label: "Życie", value: health.max },
    ...(energy ? [{ label: "Energia", value: energy.max }] : []),
    ...(rage ? [{ label: "Gniew", value: rage.max }] : []),
    ...classResourcePools(character).map(({ label, max }) => ({
      label,
      value: max,
    })),
    { label: "Kondycja", value: stamina.max },
    // Without Energia nothing the class starts with is cast.
    ...(energy
      ? [
          {
            label: "Umiejętności Magiczne",
            value: derived.magicSkill.total,
            unit: "%",
          },
        ]
      : []),
    ...REACTIONS.flatMap((id) => {
      const [chance] = derived.skills[id]?.chances ?? [];
      return chance === undefined
        ? []
        : [{ label: getSkillNameByKey(id), value: chance, unit: "%" }];
    }),
    { label: "Ruch", value: derived.movement.movement, unit: "j." },
  ];
};
