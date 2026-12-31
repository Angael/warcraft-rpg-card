/**
 * Why: every playtest the app knows. A new file in ./playtests is picked up by itself, so two playtests
 * done at once never edit the same list. Only `playtest` is imported: the agent's `notes` stay out of the bundle.
 * Use in: domain/support. In Node (status.ts) read the folder instead: `import.meta.glob` is Vite's.
 */
import type { Playtest } from "./types";

export const PLAYTESTS: readonly Playtest[] = Object.values(
  import.meta.glob<Playtest>("./playtests/*.ts", {
    eager: true,
    import: "playtest",
  }),
);
