/**
 * Why: the one memoised engine read for components (#35). Subscribes to the
 * v1 character and returns deriveFromV1's cached result, so every row and
 * every component shares a single derive() per character change.
 */
import { type V1Derived, deriveFromV1 } from "@/domain/engine/fromV1";
import { useCharacterStore } from "./characterStore";

export const useDerivedCharacter = (): V1Derived =>
  deriveFromV1(useCharacterStore((state) => state.character));
