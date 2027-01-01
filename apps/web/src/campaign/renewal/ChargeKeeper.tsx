/**
 * Why: charges grow and vanish with turns, fights and time, and forms and strengthenings run out. This is the one
 * place that notices the moment has changed for the open character and brings them up to it, charges with the same
 * show as Energia. The sheet counts what is on without knowing the moment, so what has run out must leave the save.
 * Use in: AppTopBar, once, next to OwnCampaignSync. Draws nothing.
 * Keep out: what a moment gives (domain/abilities/charges).
 */
import { type TurnTally, chargesAt } from "@/domain/abilities/charges/charges";
import { leavingForm } from "@/domain/abilities/use/forms";
import { usesAt } from "@/domain/abilities/use/useStatus";
import { useCharacterOwnerStore } from "@/store/characterOwnerStore";
import { useCharacterStore } from "@/store/characterStore";
import { useEffect, useRef } from "react";
import { resourceSnapshotOf } from "./localTime";
import { ownTurnOf } from "./ownMoment";
import { type RenewalReason, renewalOf } from "./renewal";
import { announceRenewal } from "./renewalStore";
import { useOwnRenewal } from "./useOwnRenewal";

const reasonsBetween = (
  before: TurnTally["at"],
  now: NonNullable<TurnTally["at"]>,
): RenewalReason[] => {
  if (!before) return [];
  const minutes = Math.max(0, now.clock - before.clock);
  const newDay = now.day > before.day;
  if (minutes || newDay) return [{ kind: "time", minutes, newDay }];
  if (before.fight === now.fight) return [{ kind: "turnEnd" }];
  return [{ kind: now.fight === undefined ? "fightEnd" : "fightStart" }];
};

export function ChargeKeeper() {
  const character = useCharacterStore((state) => state.character);
  const isForeign = useCharacterOwnerStore(({ owner }) => owner !== null);
  const own = useOwnRenewal();
  // Until the campaign has loaded nobody knows whether a fight goes on.
  const isKnown = !isForeign && character.isCreated && own.state !== null;
  const now = JSON.stringify(ownTurnOf(own));

  const whose = `${own.participant?.id} ${character.name}`;
  /** The last moment nothing came of, and what the save said then. */
  const seen = useRef<{ key: string; at: TurnTally["at"] }>(null);

  useEffect(() => {
    if (!isKnown) return;
    // Another effect may have changed the character since this render: never write an older one over it.
    const { character: current, replaceCharacter } =
      useCharacterStore.getState();
    if (current !== character) return;
    const moment = JSON.parse(now) as NonNullable<TurnTally["at"]>;
    const key = `${whose} ${JSON.stringify(current.tally?.at)}`;
    const before =
      seen.current?.key === key ? seen.current.at : current.tally?.at;
    const charged = chargesAt(
      before
        ? { ...current, tally: { ...current.tally, at: before } }
        : current,
      moment,
    );
    // The charges first: a form that ends with this turn still counted for it.
    const uses = usesAt(charged.uses, moment);
    const next =
      uses === charged.uses
        ? charged
        : leavingForm(charged, { ...charged, uses });
    if (
      next.uses === current.uses &&
      next.resources === current.resources &&
      next.alchemy === current.alchemy
    ) {
      if (JSON.stringify(next.tally) === JSON.stringify(current.tally)) return;
      // Looking at a sheet is no change of it: out of a fight a use saves the moment (applyUse), not this.
      if (moment.fight === undefined && before?.fight === undefined) {
        seen.current = { key, at: moment };
        return;
      }
    }
    replaceCharacter(next);
    const change = renewalOf(
      resourceSnapshotOf(current),
      resourceSnapshotOf(next),
      reasonsBetween(before, moment),
    );
    if (change) announceRenewal(change);
  }, [character, isKnown, now, whose]);

  return null;
}
