// Cookieless analytics (pulse.widacki.me). Import `analytics` and call `track` for meaningful user actions only.
// Pageviews/SPA navigations are automatic. Never send PII or free-text (names, note contents).
// Values read from a save go through an allowlist first (domain/save/analyticsSafe.ts).
// minalytics adds click breadcrumbs (button text, max 30 chars) to error reports; it has no option to turn that off.

import { scrubErrorInfo, scrubPath } from "@/lib/analyticsScrub";
import { createAnalytics } from "minalytics";

/** All custom events this app sends. `void` = no props. */
type Events = {
  character_created: { race: string; class: string };
  character_loaded: { source: "cloud" | "file" };
  character_exported: undefined;
  character_reset: undefined;
  character_deleted: undefined;
  note_saved: { is_new: boolean };
  /** #35: a v1 save was migrated to v2. Counts per report kind; no save text. */
  save_migrated: {
    from_version: number;
    to_version: number;
    source: "local" | "cloud" | "file";
    class: string | undefined;
    path: string | undefined;
    level: number | undefined;
    legacy_grant: number;
    legacy_ability: number;
    hand_edit: number;
    equipment: number;
    ability_derived: number;
    ability_override: number;
    skill_ranks_assumed_bought: number;
    unresolved_choice: number;
    stale_tab_write: number;
  };
};

export const analytics = createAnalytics<Events>({
  endpoint: "https://pulse.widacki.me",
  site: "warcraft",
  beforeSend: (payload) => ({ ...payload, path: scrubPath(payload.path) }),
  // Error messages may quote save text (malformed or hand-edited saves).
  errors: { beforeSendError: scrubErrorInfo },
  // "Zgłoś problem" in the app menu. The app is in Polish and light only, whatever the browser prefers.
  feedback: {
    contactEmail: "krzysztofwidacki@gmail.com",
    lang: "pl",
    theme: "light",
  },
});
