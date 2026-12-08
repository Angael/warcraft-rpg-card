/** Running figure in lucide's 24px stroke style (lucide has none). Use for Kondycja via resourceVisuals. */
import { createLucideIcon } from "lucide-react";

export const RunnerIcon = createLucideIcon("runner", [
  ["circle", { cx: "16", cy: "4", r: "2", key: "head" }],
  ["path", { d: "M5.5 11 8.5 7.5l5 .5-3 6.5", key: "back-arm-torso" }],
  ["path", { d: "m13.5 8 2.5 4h4", key: "front-arm" }],
  ["path", { d: "m10.5 14.5 4.5 2.5-1.5 5", key: "front-leg" }],
  ["path", { d: "M9.5 16.5 8 19H3", key: "back-leg" }],
]);
