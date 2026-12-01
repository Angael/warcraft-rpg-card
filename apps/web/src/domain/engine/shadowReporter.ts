/**
 * Why: send shadow-mode mismatches (#35) to the owner's analytics so the new
 * engine is checked against real sessions. Each distinct mismatch is sent once
 * per page session, with a cap, so autosave-driven reruns cannot flood events.
 * Use in: the lazy store hook (src/store/engineShadow.ts) and tests.
 * Keep out: comparison logic (./shadow.ts). Never send names or free text.
 */
import { analytics } from "@/analytics";
import type { Character } from "@/types/character";
import { compareWithLegacy } from "./shadow";

/** Hard cap per page session; a broken rule would otherwise send one event per skill. */
export const MAX_SHADOW_EVENTS_PER_SESSION = 40;

type Track = typeof analytics.track;

export interface ShadowReporter {
  report: (character: Character) => void;
}

const clip = (value: string) => value.slice(0, 120);

export const createShadowReporter = (
  track: Track = analytics.track,
): ShadowReporter => {
  const sent = new Set<string>();
  let errorSent = false;

  return {
    report: (character) => {
      if (!character.isCreated) return;
      const context = {
        schema_version: character.schemaVersion,
        class: character.classId,
        path: character.pathId,
        level: character.experience.level,
      };
      let mismatches: ReturnType<typeof compareWithLegacy>["mismatches"];
      try {
        mismatches = compareWithLegacy(character).mismatches;
      } catch (error) {
        if (errorSent) return;
        errorSent = true;
        track("engine_shadow_error", {
          ...context,
          message: clip(error instanceof Error ? error.message : String(error)),
        });
        return;
      }
      for (const mismatch of mismatches) {
        if (sent.size >= MAX_SHADOW_EVENTS_PER_SESSION) return;
        const key = `${character.classId}|${mismatch.area}|${mismatch.id}|${mismatch.old}|${mismatch.new}`;
        if (sent.has(key)) continue;
        sent.add(key);
        track("engine_shadow_mismatch", {
          ...context,
          area: mismatch.area,
          id: clip(mismatch.id),
          old: clip(mismatch.old),
          new: clip(mismatch.new),
        });
      }
    },
  };
};

const defaultReporter = createShadowReporter();

export const reportEngineShadow = (character: Character) =>
  defaultReporter.report(character);
