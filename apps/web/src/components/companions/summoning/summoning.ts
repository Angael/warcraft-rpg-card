import type { CatalogCreature } from "@/domain/companions/creatureCatalog";
/**
 * Why: calling creatures starts on an ability card and ends on the companions tab, so the ritual between them is
 * kept outside both. The companions are saved at once; the ritual only shows it.
 * Use in: the "use" button of an ability starts it, SummoningRitual (mounted once in App) plays it.
 */
import { callCreatures } from "@/domain/companions/summons";
import { useCharacterStore } from "@/store/characterStore";
import type { Tone } from "@/ui";
import { create } from "zustand";

export interface Summoning {
  /** The new companions, in the order they come. */
  arrivals: { id: string; creature: CatalogCreature }[];
  /** Where on the screen it was called from. */
  from: { x: number; y: number };
  /** Takes back the whole use, its price too. */
  undo: () => void;
}

export const useSummoning = create<{ now: Summoning | null }>(() => ({
  now: null,
}));

export const endSummoning = () => useSummoning.setState({ now: null });

/** Saves the creatures and starts the ritual. Returns the ids of the new companions. */
export const summon = (
  called: readonly {
    creature: CatalogCreature;
    count: number;
    bones?: string;
  }[],
  from: Summoning["from"],
  undo: () => void,
): string[] => {
  const arrivals = called.flatMap(({ creature, count, bones }) =>
    callCreatures(creature, count, bones).map((companion) => ({
      companion,
      creature,
    })),
  );
  if (!arrivals.length) return [];
  useCharacterStore
    .getState()
    .addCompanion(...arrivals.map(({ companion }) => companion));
  const now = arrivals.map(({ companion, creature }) => ({
    id: companion.id,
    creature,
  }));
  useSummoning.setState({ now: { arrivals: now, from, undo } });
  return now.map(({ id }) => id);
};

/** The light a creature comes in: by what it is made of, then by where it belongs. */
const LIGHTS: readonly [RegExp, Tone][] = [
  [/ogni|płomien|feniks|infernal|kuźni/i, "warning"],
  [/demon|impy/i, "magic"],
  [/nieumarli/i, "info"],
  [/konstrukt/i, "accent"],
  [/wody|mrozu|powietrza|tajemny/i, "info"],
  [/pustki|cienist|koszmar|aberrac/i, "magic"],
  [/święt|świetlist|niebiańsk|królów/i, "warning"],
];

export const lightOf = ({ name, group }: CatalogCreature): Tone =>
  LIGHTS.find(([pattern]) => pattern.test(`${name} ${group}`))?.[1] ??
  "success";
