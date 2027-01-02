/**
 * Why: the present moment of the open character's table, as uses and charges are stamped with it.
 * Use in: the "use" buttons and ChargeKeeper. Keep out: counting (domain/abilities).
 */
import type { TurnTally } from "@/domain/abilities/charges/charges";
import { type Moment, momentOf } from "@/domain/abilities/use/useStatus";
import { sessionStart } from "@wrpg/campaign";
import type { OwnRenewal } from "./useOwnRenewal";

/** The clock of a sheet without a campaign stands still: time passed on it moves the uses back (usesAfterTime). */
export const ownMomentOf = ({ solo, state, participant }: OwnRenewal): Moment =>
  momentOf(
    solo && state ? { ...state, clock: 0, days: 0 } : state,
    participant,
  );

/** The same with what the charges also count by: whether the character's turn goes on, and which session it is. */
export const ownTurnOf = (own: OwnRenewal): NonNullable<TurnTally["at"]> => {
  const moment = ownMomentOf(own);
  const { solo, state, participant } = own;
  const session = state && !solo ? sessionStart(state) : undefined;
  return {
    ...moment,
    ...(moment.fight !== undefined &&
    state?.combat?.activeId !== participant?.id
      ? { isOver: true as const }
      : {}),
    ...(session === undefined ? {} : { session }),
  };
};
