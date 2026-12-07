/**
 * Why: cut quoted runtime values (save text) from error messages and stacks, and campaign ids and invite codes from paths, before minalytics sends them.
 * Use in: src/analytics.ts (`errors.beforeSendError`, `beforeSend`).
 * Keep out: event props; values read from a save go through domain/save/analyticsSafe.ts.
 */
import type { ErrorInfo } from "minalytics";

export const REDACTED = "<redacted>";

// Uncaught errors reach analytics automatically, and JS engines quote runtime
// values in messages: a property key read from a save ("reading 'Jan'"), a
// JSON snippet ("\"Jan K\"... is not valid JSON"). Best effort: an unquoted
// value still passes, so code that knows its error may hold save text sends a
// fixed message instead (see domain/save/analyticsSafe.ts).

// A quoted span on one line; an unclosed quote runs to the end of the line
// (messages are clipped, so the closing quote may be gone).
const QUOTED = /(['"`])[^\n]*?(?:\1|$)|[„“][^\n]*?(?:[”"]|$)/gm;

export const scrubErrorText = (text: string): string =>
  text.replace(QUOTED, REDACTED);

export const scrubErrorInfo = <T extends ErrorInfo>(info: T): T => ({
  ...info,
  message: scrubErrorText(info.message),
  stack: info.stack === undefined ? undefined : scrubErrorText(info.stack),
});

/** An invite code lets anyone join, so it must not land in pageviews. */
export const scrubPath = (path: string): string =>
  path.replace(/^\/(join|campaigns)\/[^/]+/, "/$1/:id");
