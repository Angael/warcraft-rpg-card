/**
 * Why: sheet tab ↔ URL mapping, kept tiny and dependency-free so App.tsx can know the sheet routes
 * without eagerly importing the (heavy, lazily loaded) SheetView.
 */
export const TAB_TO_PATH = {
  info: "/info",
  battle: "/battle",
  combat: "/stats",
  class: "/class",
  equipment: "/equipment",
  companions: "/companions",
  abilities: "/abilities",
  alchemy: "/alchemy",
} as const;

/** All paths that render the sheet (`/skills` is an old alias of `/info`). */
export const SHEET_PATHS: string[] = [...Object.values(TAB_TO_PATH), "/skills"];
