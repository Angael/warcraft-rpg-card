/** Pieces of armour lucide lacks, in its 24px stroke style. Use for armour slots via equipment/gearTypes. */
import { createLucideIcon } from "lucide-react";

/** Closed helmet with a T-shaped visor. */
export const HelmetIcon = createLucideIcon("helmet", [
  [
    "path",
    { d: "M5 21V11a7 7 0 0 1 14 0v10h-5v-7h3v-3H7v3h3v7z", key: "shell" },
  ],
  ["path", { d: "M12 4V2", key: "crest" }],
]);

export const TrousersIcon = createLucideIcon("trousers", [
  ["path", { d: "M6 3h12l1.5 18H14l-2-11-2 11H4.5L6 3z", key: "legs" }],
  ["path", { d: "M5.7 7h12.6", key: "belt" }],
]);
