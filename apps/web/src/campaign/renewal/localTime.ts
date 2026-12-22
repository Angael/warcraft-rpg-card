/**
 * Why: the open sheet's own numbers as the renewal moment compares them, and "time passes" applied by the player
 * on their own sheet, with or without a campaign. It uses the same rules as the GM's (`timePassedValues`), with
 * the maxima the sheet shows.
 * Use in: OwnCampaignSync (snapshots around a live save) and the player's time-passed picker.
 * Keep out: the rules themselves (packages/campaign › renewal.ts).
 */
import { withResourceValues } from "@/campaign/resourceValues";
import { deriveCharacter } from "@/domain/engine/characterDerived";
import { classResourceAsOther } from "@/domain/save/saveV2";
import { useCharacterStore } from "@/store/characterStore";
import type { Character } from "@/types/character";
import { type Elapsed, timePassedValues } from "@wrpg/campaign";
import { sheetRenewalOf } from "./ownRenewal";
import { type ResourceSnapshot, renewalOf } from "./renewal";
import { announceRenewal } from "./renewalStore";

/** Current and maximum of every pool, as the sidebar shows them. */
export const resourceSnapshotOf = (character: Character): ResourceSnapshot => {
  const { resources } = deriveCharacter(character);
  const own = character.resources;
  const other = classResourceAsOther(own.other, resources.classResource);
  return {
    health: { current: own.health.current, max: resources.health.max },
    energy: { current: own.energy.current, max: resources.energy.max },
    ...(own.secondPool && resources.secondPool
      ? {
          secondPool: {
            current: own.secondPool.current,
            max: resources.secondPool.max,
          },
        }
      : {}),
    stamina: { current: own.stamina.current, max: resources.stamina.max },
    ...(other.name.trim() && other.max > 0
      ? { other: { current: other.current, max: other.max } }
      : {}),
    preparationPoints: {
      current: own.preparationPoints,
      max: resources.preparationPoints.max,
    },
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
  return Object.keys(values).length
    ? withResourceValues(character, values)
    : character;
};

/** Passes time on the open sheet and shows it. False when nothing needed renewing. */
export const passTimeOnSheet = (elapsed: Elapsed, clock?: number): boolean => {
  const { character, replaceCharacter } = useCharacterStore.getState();
  const next = withTimePassed(character, elapsed, clock);
  const renewal = renewalOf(
    resourceSnapshotOf(character),
    resourceSnapshotOf(next),
    [{ kind: "time", ...elapsed }],
  );
  if (!renewal) return false;
  replaceCharacter(next);
  announceRenewal(renewal);
  return true;
};
