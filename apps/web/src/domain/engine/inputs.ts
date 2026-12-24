/** Combine player choices with resolved item effects for live derivation and save hydration. */
import { equipmentModifiers } from "@/domain/character/gearEffects";
import type { Character } from "@/types/character";
import { baseInputs } from "./baseInputs";
export * from "./baseInputs";
export function inputsFromCharacter(character: Character) {
  const inputs = baseInputs(character);
  inputs.modifiers.push(...equipmentModifiers(character, inputs));
  return inputs;
}
