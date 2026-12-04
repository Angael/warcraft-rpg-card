/**
 * Why: send shadow-mode mismatches (#35) to the owner's analytics so the new
 * engine is checked against real sessions. Each distinct mismatch is sent once
 * per page session, with a cap, so autosave-driven reruns cannot flood events.
 * A derive() throw goes through captureError (stack, grouping, breadcrumbs).
 * Use in: the lazy store hook (src/store/engineShadow.ts) and tests.
 * Keep out: comparison logic (./shadow.ts). Never send names or free text:
 * every value sent goes through ./analyticsSafe.ts, and an error is sent as
 * its built-in type and stack frames only (its message may quote save text,
 * and minalytics replays messages in later reports' breadcrumbs).
 */
import { analytics } from "@/analytics";
import type { Character } from "@/types/character";
import { toSafeCount, toSafeText } from "./analyticsSafe";
import { compareWithLegacy } from "./shadow";

/** Hard cap per page session; a broken rule would otherwise send one event per skill. */
export const MAX_SHADOW_EVENTS_PER_SESSION = 40;

type Track = typeof analytics.track;
type CaptureError = typeof analytics.captureError;

export interface ShadowReporter {
  report: (character: Character) => void;
}

const clip = (value: string) => value.slice(0, 120);

const BUILT_IN_ERRORS: ReadonlySet<string> = new Set([
  "Error",
  "TypeError",
  "RangeError",
  "ReferenceError",
  "SyntaxError",
  "URIError",
  "EvalError",
  "AggregateError",
]);
/** A stack frame line: V8 ("    at fn (url:1:2)") or Firefox/Safari ("fn@url:1:2"). */
const STACK_FRAME = /^\s+at \S|^[\w$.<>/]*@\S+:\d+:\d+$/;

/** A thrown value as an error safe to send: built-in type and stack frames, no message. */
export const toSafeError = (error: unknown): Error => {
  const type =
    error instanceof Error && BUILT_IN_ERRORS.has(error.name)
      ? error.name
      : "Error";
  const safe = new Error(`engine shadow: derive threw ${type}`);
  safe.name = type;
  let stack = error instanceof Error ? (error.stack ?? "") : "";
  // V8 starts the stack with the message, which may span lines: cut it by
  // its exact text, not by shape, then keep frame lines only.
  if (error instanceof Error) {
    const header = `${error.name}: ${error.message}`;
    if (stack.startsWith(header)) stack = stack.slice(header.length);
    else if (stack.startsWith(error.message))
      stack = stack.slice(error.message.length);
  }
  const frames = stack.split("\n").filter((line) => STACK_FRAME.test(line));
  safe.stack = [`${type}: ${safe.message}`, ...frames].join("\n");
  return safe;
};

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
        schema_version: toSafeCount(character.schemaVersion),
        class: toSafeText(character.classId ?? ""),
        path: toSafeText(character.pathId ?? ""),
        level: toSafeCount(character.experience?.level),
      };
      let mismatches: ReturnType<typeof compareWithLegacy>["mismatches"];
      try {
        mismatches = compareWithLegacy(character).mismatches;
      } catch (error) {
        // minalytics dedupes repeats of the same error per page.
        captureError(toSafeError(error), {
          source: "engine_shadow",
          ...context,
        });
        return;
      }
      for (const mismatch of mismatches) {
        if (sent.size >= MAX_SHADOW_EVENTS_PER_SESSION) return;
        const event = {
          ...context,
          area: mismatch.area,
          id: clip(toSafeText(mismatch.id)),
          old: clip(toSafeText(mismatch.old)),
          new: clip(toSafeText(mismatch.new)),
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
