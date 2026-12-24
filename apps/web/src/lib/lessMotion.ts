/**
 * Why: whether the user asked their system for less motion, read at the moment something is about to move.
 * Use in: movement driven from JS. In CSS use the media query itself.
 */
export const lessMotion = () =>
  globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
