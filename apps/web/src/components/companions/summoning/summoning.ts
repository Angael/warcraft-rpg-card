import type { CatalogCreature } from "@/domain/companions/creatureCatalog";
/**
 * Why: calling creatures starts on an ability card and ends on the companions tab, so the ritual between them is
 * kept outside both. The companions are saved at once; the ritual only shows it.
 * Use in: SummonPhrase starts it, SummoningRitual (mounted once in App) plays it.
 */
import { callCreatures } from "@/domain/companions/summons";
import { useCharacterStore } from "@/store/characterStore";
import type { Tone } from "@/ui";
import { create } from "zustand";

export interface Summoning {
  creature: CatalogCreature;
  /** The new companions, in the order they come. */
  ids: string[];
  /** Where on the screen it was called from. */
  from: { x: number; y: number };
}

export const useSummoning = create<{ now: Summoning | null }>(() => ({
  now: null,
}));

export const endSummoning = () => useSummoning.setState({ now: null });

export const summon = (
  creature: CatalogCreature,
  count: number,
  from: Summoning["from"],
  bones?: string,
) => {
  const companions = callCreatures(creature, count, bones);
  useCharacterStore.getState().addCompanion(...companions);
  useSummoning.setState({
    now: { creature, ids: companions.map(({ id }) => id), from },
  });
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
