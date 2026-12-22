/**
 * Why: current values of a character with both Energia and Gniew. The rules say which is the main pool and which the
 * second (domain/engine/secondPool.ts); older saves and hand-typed resources may hold them the other way round, or
 * the second one in the extra slot. This puts each value in its place once, so none is lost or shown twice.
 * Use in: hydration (domain/save/saveV2.ts › fillDerivedFields). Keep out: maxima (derive) and what a pool regains.
 */
import type { DerivedCharacter } from "@/domain/engine/derive";
import type { PoolName } from "@/domain/engine/secondPool";
import type { Resources } from "@/types/schemas";
import { extraPool, isRageName } from "@wrpg/campaign";

/** "Bazowo twoja Energia jest pełna", "Poza walką Gniew zawsze wynosi 0". */
export const restingValue = (name: string, max: number): number =>
  isRageName(name) ? 0 : max;

const poolOfSlot = ({ name, max }: Resources["other"]): PoolName | null => {
  const pool = max > 0 ? extraPool(name) : null;
  if (pool === "rage") return "Gniew";
  return pool === "energy" ? "Energia" : null;
};

export const withSecondPool = (
  { secondPool: stored, ...resources }: Resources,
  { energy: main, secondPool: second }: DerivedCharacter["resources"],
): Resources => {
  if (!second) return resources;
  const { name, max } = second;
  const mainName: PoolName = name === "Gniew" ? "Energia" : "Gniew";
  const { other } = resources;
  const inSlot = poolOfSlot(other);
  const freed = { name: "", current: 0, max: 0 };

  if (stored)
    return {
      ...resources,
      secondPool: { name, current: Math.max(0, stored.current), max },
      other: inSlot === name ? freed : other,
    };

  const isSwapped = isRageName(resources.energyName) !== isRageName(mainName);
  if (!isSwapped)
    return {
      ...resources,
      secondPool: {
        name,
        current: inSlot === name ? other.current : restingValue(name, max),
        max,
      },
      other: inSlot === name ? freed : other,
    };
  return {
    ...resources,
    energyName: mainName,
    energy: {
      ...resources.energy,
      current:
        inSlot === mainName ? other.current : restingValue(mainName, main.max),
    },
    secondPool: { name, current: resources.energy.current, max },
    other: inSlot === mainName ? freed : other,
  };
};
