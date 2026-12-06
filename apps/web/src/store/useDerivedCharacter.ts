/**
 * Why: the one memoised engine read for components (#35). Subscribes to the
 * live character and returns deriveCharacter's cached result, so every row and
 * every component shares a single derive() per character change.
 */
import {
  type CharacterDerived,
  deriveCharacter,
} from "@/domain/engine/characterDerived";
import { useCharacterStore } from "./characterStore";

export const useDerivedCharacter = (): CharacterDerived =>
  deriveCharacter(useCharacterStore((state) => state.character));
