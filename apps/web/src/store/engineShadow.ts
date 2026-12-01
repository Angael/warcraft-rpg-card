/**
 * Why: run the #35 engine shadow comparison on the active character without
 * touching the UI. The engine and id map load as a lazy chunk once the sheet
 * has been idle for a few seconds, so startup and typing are not slowed down.
 * Use in: main.tsx (call once at startup).
 * Keep out: comparison and analytics details (src/domain/engine).
 */
import { useCharacterStore } from "@/store/characterStore";
import type { Character } from "@/types/character";
import debounce from "debounce";

const IDLE_MS = 5000;

export const startEngineShadow = () => {
  const run = debounce((character: Character) => {
    import("@/domain/engine/shadowReporter")
      .then(({ reportEngineShadow }) => reportEngineShadow(character))
      .catch(() => {
        // Shadow mode must never affect the sheet.
      });
  }, IDLE_MS);

  run(useCharacterStore.getState().character);
  return useCharacterStore.subscribe((state, previous) => {
    if (state.character !== previous.character) run(state.character);
  });
};
