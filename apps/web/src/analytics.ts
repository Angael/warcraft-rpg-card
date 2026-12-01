// Cookieless analytics (pulse.widacki.me). Import `analytics` and call `track` for meaningful user actions only.
// Pageviews/SPA navigations are automatic. Never send PII or free-text (names, note contents).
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
    id: string;
    old: string;
    new: string;
  };
  /** #35 shadow mode: derive() threw. */
  engine_shadow_error: EngineShadowContext & { message: string };
};

type EngineShadowContext = {
  schema_version: number;
  class: string;
  path: string;
  level: number;
};

export const analytics = createAnalytics<Events>({
  endpoint: "https://pulse.widacki.me",
  site: "warcraft",
});
