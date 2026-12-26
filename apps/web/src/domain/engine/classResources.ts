/**
 * Why: names of the class resources the rules know. `key` is the resource's own field in the save, the sheet and the
 * campaign, so a rule or an ability can name it. A character has one while they own the ability that gives it, a `pool`
 * grant like any other (./pools.ts).
 * Use in: derive.ts, extraPools.ts (names) and the save migration. Keep out: maxima, UI, save writes.
 */

export type ClassResourceKey = "triumph" | "runicPower";

export const CLASS_RESOURCES: readonly {
  key: ClassResourceKey;
  /** Display name (also what players of older saves typed into the one extra resource). */
  name: string;
}[] = [
  { key: "triumph", name: "Triumf" },
  { key: "runicPower", name: "Moc Runiczna" },
];
