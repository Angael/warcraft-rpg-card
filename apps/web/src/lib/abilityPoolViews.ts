/**
 * Why: name the PU pools restricted to some abilities and add up the ones with the same restriction.
 * Use in: the ability editor and the "Rozliczenie PU" dialog.
 * Keep out: allocating the pools (abilityPuPools.ts, puSpending.ts).
 */
import { circleLabel } from "@/domain/abilities/abilityBook";
import {
  handbookAbility,
  handbookSchool,
} from "@/domain/abilities/handbookAbilities";
import type { AbilityPuPool } from "@/lib/abilityPuPools";
import type { PuPool } from "@/lib/puSpending";

export interface AbilityPoolView extends PuPool {
  label: string;
}

type Restriction = Omit<AbilityPuPool, "amount"> & {
  availableBooksOnly?: true;
  sourceId?: string;
};

const poolLabel = ({
  schoolIds,
  maxCircle,
  activeOnly,
  availableBooksOnly,
  sourceId,
}: Restriction) => {
  const source = availableBooksOnly && handbookAbility(sourceId);
  if (source) return source.name;
  const books = schoolIds
    ?.map((id) => handbookSchool(id)?.name ?? id)
    .join(", ");
  return [
    books
      ? `${books}${activeOnly ? " (aktywne)" : ""}`
      : activeOnly
        ? "zdolności aktywne"
        : "zdolności",
    maxCircle ? `do ${circleLabel(maxCircle).replace("Krąg", "Kręgu")}` : "",
  ]
    .filter(Boolean)
    .join(" ");
};

export const abilityPoolViews = (
  pools: readonly (Restriction & PuPool)[],
): AbilityPoolView[] => {
  const views = new Map<string, AbilityPoolView>();
  for (const pool of pools) {
    if (pool.total <= 0) continue;
    const label = poolLabel(pool);
    const view = views.get(label) ?? {
      label,
      total: 0,
      spent: 0,
      remaining: 0,
    };
    view.total += pool.total;
    view.spent += pool.spent;
    view.remaining += pool.remaining;
    views.set(label, view);
  }
  return [...views.values()];
};
