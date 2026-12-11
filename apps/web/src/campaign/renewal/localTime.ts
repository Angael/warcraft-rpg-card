/**
 * Why: the open sheet's own numbers as the renewal moment compares them, and "time passes" applied by the player
 * on their own sheet, with or without a campaign. It uses the same rules as the GM's (`timePassedValues`), with
 * the maxima the sheet shows.
 * Use in: OwnCampaignSync (snapshots around a live save) and the player's time-passed picker.
 * Keep out: the rules themselves (packages/campaign › resources.ts).
 */
import { withResourceValues } from "@/campaign/resourceValues";
import { deriveCharacter } from "@/domain/engine/characterDerived";
import { classResourceAsOther } from "@/domain/save/saveV2";
import { useCharacterStore } from "@/store/characterStore";
import type { Character } from "@/types/character";
import { type TimePassed, timePassedValues } from "@wrpg/campaign";
import { type ResourceSnapshot, renewalOf } from "./renewal";
import { announceRenewal } from "./renewalStore";

export type Elapsed = Pick<TimePassed, "minutes" | "newDay">;

/** Current and maximum of every pool, as the sidebar shows them. */
export const resourceSnapshotOf = (character: Character): ResourceSnapshot => {
  const { resources } = deriveCharacter(character);
  const own = character.resources;
  const other = classResourceAsOther(own.other, resources.classResource);
  return {
    health: { current: own.health.current, max: resources.health.max },
    energy: { current: own.energy.current, max: resources.energy.max },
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

/** The character after `elapsed` of rest, by the campaign rules. */
export const withTimePassed = (
  character: Character,
  elapsed: Elapsed,
): Character => {
  const { health, energy, stamina, preparationPoints } =
    resourceSnapshotOf(character);
  if (!health || !energy || !stamina || !preparationPoints) return character;
  const values = timePassedValues(
    {
      resources: {
        health: health.current,
        energy: energy.current,
        stamina: stamina.current,
        preparationPoints: preparationPoints.current,
        energyName: character.resources.energyName,
      },
    },
    {
      health: health.max,
      energy: energy.max,
      stamina: stamina.max,
      preparationPoints: preparationPoints.max,
    },
    elapsed,
  );
  return Object.keys(values).length
    ? withResourceValues(character, values)
    : character;
};

/** Passes time on the open sheet and shows it. False when nothing needed renewing. */
export const passTimeOnSheet = (elapsed: Elapsed): boolean => {
  const { character, replaceCharacter } = useCharacterStore.getState();
  const next = withTimePassed(character, elapsed);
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
