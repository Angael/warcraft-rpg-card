// Cookieless analytics (pulse.widacki.me). Import `analytics` and call `track` for meaningful user actions only.
// Pageviews/SPA navigations are automatic. Never send PII or free-text (names, note contents).
// Values read from a save go through an allowlist first (domain/engine/analyticsSafe.ts).
// minalytics adds click breadcrumbs (button text, max 30 chars) to error reports; it has no option to turn that off.

import { scrubErrorInfo } from "@/lib/analyticsScrub";
import { createAnalytics } from "minalytics";

/** All custom events this app sends. `void` = no props. */
type Events = {
  character_created: { race: string; class: string };
  character_loaded: { source: "cloud" | "file" };
  character_exported: undefined;
  character_reset: undefined;
  character_deleted: undefined;
  note_saved: { is_new: boolean };
  /** #35 shadow mode: the new derive() disagrees with the old code. */
  engine_shadow_mismatch: EngineShadowContext & {
    area: string;
    /** Only known app/handbook ids and plain numbers; anything else is left out. */
    id: string | undefined;
    old: number | string | undefined;
    new: number | string | undefined;
  };
};

type EngineShadowContext = {
  /** Dropped (undefined) when a broken save holds no small whole number. */
  schema_version: number | undefined;
  class: string | undefined;
  path: string | undefined;
  level: number | undefined;
};

export const analytics = createAnalytics<Events>({
  endpoint: "https://pulse.widacki.me",
  site: "warcraft",
  // Error messages may quote save text (malformed or hand-edited saves).
  errors: { beforeSendError: scrubErrorInfo },
});
