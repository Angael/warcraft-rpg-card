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
import {
  type Elapsed,
  type Participant,
  timePassedValues,
} from "@wrpg/campaign";
import { sheetRenewalOf } from "./ownRenewal";
import { type ResourceSnapshot, renewalOf } from "./renewal";
import { announceRenewal } from "./renewalStore";

/** What the campaign knows about the character: the effects on it and the time that has already passed. */
export interface RestContext {
  participant?: Pick<Participant, "renewal">;
  clock?: number;
}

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
  { participant = {}, clock }: RestContext = {},
): Character => {
  const values = timePassedValues(
    participant,
    sheetRenewalOf(character).facts,
    elapsed,
    clock,
  );
  return Object.keys(values).length
    ? withResourceValues(character, values)
    : character;
};

/** Passes time on the open sheet and shows it. False when nothing needed renewing. */
export const passTimeOnSheet = (
  elapsed: Elapsed,
  context?: RestContext,
): boolean => {
  const { character, replaceCharacter } = useCharacterStore.getState();
  const next = withTimePassed(character, elapsed, context);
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
