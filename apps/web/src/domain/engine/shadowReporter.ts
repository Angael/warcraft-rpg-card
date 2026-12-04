/**
 * Why: send shadow-mode mismatches (#35) to the owner's analytics so the new
 * engine is checked against real sessions. Each distinct mismatch is sent once
 * per page session, with a cap, so autosave-driven reruns cannot flood events.
 * A derive() throw goes through captureError (stack, grouping, breadcrumbs).
 * Use in: the lazy store hook (src/store/engineShadow.ts) and tests.
 * Keep out: comparison logic (./shadow.ts). Never send names or free text.
 */
import { analytics } from "@/analytics";
import type { Character } from "@/types/character";
import { compareWithLegacy, safeChoiceId } from "./shadow";

/** Hard cap per page session; a broken rule would otherwise send one event per skill. */
export const MAX_SHADOW_EVENTS_PER_SESSION = 40;

type Track = typeof analytics.track;
type CaptureError = typeof analytics.captureError;

export interface ShadowReporter {
  report: (character: Character) => void;
}

const clip = (value: string) => value.slice(0, 120);

export const createShadowReporter = (
  track: Track = analytics.track,
  captureError: CaptureError = analytics.captureError,
): ShadowReporter => {
  const sent = new Set<string>();

  return {
    report: (character) => {
      if (!character.isCreated) return;
      // Optional reads: a broken save must still reach captureError below.
      const context = {
        schema_version: character.schemaVersion,
        // Save fields: sent only while id-shaped (a broken save may hold any text).
        class: safeChoiceId(String(character.classId ?? "")),
        path: safeChoiceId(String(character.pathId ?? "")),
        level: character.experience?.level,
      };
      let mismatches: ReturnType<typeof compareWithLegacy>["mismatches"];
      try {
        mismatches = compareWithLegacy(character).mismatches;
      } catch (error) {
        // minalytics dedupes repeats of the same error per page.
        captureError(error, { source: "engine_shadow", ...context });
        return;
      }
      for (const mismatch of mismatches) {
        if (sent.size >= MAX_SHADOW_EVENTS_PER_SESSION) return;
        const event = {
          ...context,
          area: mismatch.area,
          id: clip(safeChoiceId(mismatch.id)),
          old: clip(mismatch.old),
          new: clip(mismatch.new),
        };
        // Keyed by what is sent: two raw ids cut to the same text are one event.
        const key = `${event.class}|${event.area}|${event.id}|${event.old}|${event.new}`;
        if (sent.has(key)) continue;
        sent.add(key);
        track("engine_shadow_mismatch", event);
      }
    },
  };
};

const defaultReporter = createShadowReporter();

export const reportEngineShadow = (character: Character) =>
  defaultReporter.report(character);
