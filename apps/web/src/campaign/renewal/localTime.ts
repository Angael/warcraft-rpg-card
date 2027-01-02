/**
 * Why: the open sheet's own numbers as the renewal moment compares them, and "time passes" applied by the player
 * on their own sheet, with or without a campaign. It uses the same rules as the GM's (`timePassedValues`), with
 * the maxima the sheet shows.
 * Use in: OwnCampaignSync (snapshots around a live save) and the player's time-passed picker.
 * Keep out: the rules themselves (packages/campaign › renewal.ts).
 */
import { withResourceValues } from "@/campaign/resourceValues";
import { chargesAfterTime } from "@/domain/abilities/charges/charges";
import { usesAfterTime } from "@/domain/abilities/use/useStatus";
import { extraPools } from "@/domain/character/extraPools";
import { maxAlchemyPreparation } from "@/domain/character/mutations/alchemy";
import { deriveCharacter } from "@/domain/engine/characterDerived";
import { useCharacterStore } from "@/store/characterStore";
import type { Character } from "@/types/character";
import {
  type Elapsed,
  type TimePool,
  applyAction,
  timePassedValues,
  timeRenewal,
} from "@wrpg/campaign";
import type { TimeGain } from "./TimeGains";
import { sheetRenewalOf } from "./ownRenewal";
import { type ResourceSnapshot, renewalOf } from "./renewal";
import { announceRenewal } from "./renewalStore";
import { useSoloTurns } from "./soloStore";

/** Current and maximum of every pool, as the sidebar shows them. */
export const resourceSnapshotOf = (character: Character): ResourceSnapshot => {
  const { resources } = deriveCharacter(character);
  const own = character.resources;
  const alchemyMax = maxAlchemyPreparation(character);
  return {
    health: { current: own.health.current, max: resources.health.max },
    ...(own.energy && resources.energy
      ? { energy: { current: own.energy.current, max: resources.energy.max } }
      : {}),
    ...(own.rage && resources.rage
      ? { rage: { current: own.rage.current, max: resources.rage.max } }
      : {}),
    stamina: { current: own.stamina.current, max: resources.stamina.max },
    ...Object.fromEntries(
      extraPools(character).map(({ field, current, max }) => [
        field,
        { current, max },
      ]),
    ),
    preparationPoints: {
      current: own.preparationPoints,
      max: resources.preparationPoints.max,
    },
    ...(alchemyMax
      ? {
          alchemyPreparationPoints: {
            current: character.alchemy.alchemyPreparationPoints,
            max: alchemyMax,
          },
        }
      : {}),
    destinyPoints: {
      current: own.destinyPoints,
      max: resources.destinyPoints.max,
    },
  };
};

/** The character after `elapsed` of rest, by the campaign rules. `clock`: the campaign's minutes before it. */
export const withTimePassed = (
  character: Character,
  elapsed: Elapsed,
  clock?: number,
): Character => {
  const values = timePassedValues(
    sheetRenewalOf(character).facts,
    elapsed,
    clock,
  );
  const rested = chargesAfterTime(
    Object.keys(values).length
      ? withResourceValues(character, values)
      : character,
    elapsed,
  );
  return rested.uses
    ? { ...rested, uses: usesAfterTime(rested.uses, elapsed) }
    : rested;
};

/** The pools time renews, in the order of the row. */
const TIME_POOLS: readonly TimePool[] = [
  "health",
  "energy",
  "stamina",
  "triumph",
  "preparationPoints",
  "destinyPoints",
];

/**
 * What so much time gives by the rules, however much anybody has now. The heroes only say which pools there are, and
 * from how much on the number means nothing but "full".
 */
export const timeGains = (
  heroes: readonly Character[],
  elapsed: Elapsed,
  clock?: number,
): TimeGain[] => {
  const pools = heroes.map(resourceSnapshotOf);
  const renewal = timeRenewal(elapsed, clock);
  return TIME_POOLS.flatMap((pool) => {
    const max = Math.max(0, ...pools.map((own) => own[pool]?.max ?? 0));
    const by = renewal[pool];
    return max ? [{ pool, by: by >= max ? "max" : by }] : [];
  });
};

/** Passes time on the open sheet and shows it. False when nothing needed renewing. */
export const passTimeOnSheet = (elapsed: Elapsed, clock?: number): boolean => {
  const soloTurns = useSoloTurns.getState();
  const { character, replaceCharacter } = useCharacterStore.getState();
  const next = withTimePassed(character, elapsed, clock);
  const renewal = renewalOf(
    resourceSnapshotOf(character),
    resourceSnapshotOf(next),
    [{ kind: "time", ...elapsed }],
  );
  if (soloTurns)
    useSoloTurns.setState(
      applyAction(
        soloTurns,
        { type: "timePassed", ...elapsed, at: Date.now() },
        () => "solo",
      ),
      true,
    );
  if (next !== character) replaceCharacter(next);
  if (renewal) announceRenewal(renewal);
  return next !== character;
};
