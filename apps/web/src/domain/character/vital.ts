/**
 * Why: a character without Życie (Wywyższenie Konstelara: "nie masz wartości Punktów Życia") takes hits on Energia, so
 * whatever shows or judges "how much is left before they fall" asks here which pool that is.
 * Use in: the resource bars, the campaign rows and resets. Keep out: maxima (domain/engine/pools.ts).
 */
import type { Resource, Resources } from "@/types/schemas/resources";

type Pools = Pick<Resources, "health" | "energy">;

/** Whether the character has Życie at all: without it the maximum is 0. */
export const hasHealth = ({ health }: Pools): boolean => health.max > 0;

/** The pool that hits take from. */
export const vitalPool = (pools: Pools): Resource =>
  hasHealth(pools) ? pools.health : (pools.energy ?? pools.health);

/** Życie at its maximum; a character without it keeps the number it had, for the day it comes back. */
export const restedHealth = ({ health }: Pools): Resource =>
  hasHealth({ health }) ? { ...health, current: health.max } : health;
