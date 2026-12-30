/**
 * Why: everything the "use" buttons of the open sheet share: the character, the moment of its table, and what a press
 * does to the save, to the turn's Energia and to the companions.
 * Use in: AbilityList of the player's own sheet, once for all of its buttons.
 * Keep out: the rules (domain/abilities/use) and drawing (UseButton).
 */
import type { OwnRenewal } from "@/campaign/renewal/useOwnRenewal";
import { useOwnRenewal } from "@/campaign/renewal/useOwnRenewal";
import { summon } from "@/components/companions/summoning/summoning";
import {
  type UseResult,
  applyUse,
  undoUse,
} from "@/domain/abilities/use/applyUse";
import {
  type Moment,
  isSameTurn,
  momentOf,
} from "@/domain/abilities/use/useStatus";
import type { OwnUse, Price } from "@/domain/abilities/use/uses";
import type { CatalogCreature } from "@/domain/companions/creatureCatalog";
import { useCharacterStore } from "@/store/characterStore";
import type { Character } from "@/types/character";
import { ENERGY_HOLDS, type EnergyHold, holdTurns } from "@wrpg/campaign";
import { type LastUse, clearLastUse, useLastUse } from "./lastUse";

export interface Called {
  creature: CatalogCreature;
  count: number;
  bones?: string;
}

export interface Press {
  use: OwnUse;
  result: UseResult;
  /** The full price, already times the targets. */
  prices: readonly Price[];
  called?: readonly Called[];
  /** What was pressed: the creatures come out of it. */
  from: Element | null;
}

export interface UseTable {
  character: Character;
  now: Moment;
  last: LastUse | null;
  press: (what: Press) => void;
  takeBack: () => void;
}

/** What the use does to the Energia of the coming turns; undefined when nothing. */
const holdAfter = (
  { abilityId, castTurns }: OwnUse,
  result: UseResult,
): EnergyHold | undefined => {
  const kind = ENERGY_HOLDS.get(abilityId);
  const isStart =
    kind === "casting" ? result === "begun" : result === "success";
  if (!kind || (kind === "casting" && !castTurns)) return undefined;
  if (isStart) return { abilityId, turns: holdTurns(abilityId) };
  const isEnd =
    kind === "casting"
      ? result === "success" || result === "failure" || result === "ended"
      : result === "ended" || result === "dropped";
  return isEnd ? { abilityId, turns: 0 } : undefined;
};

const send = (
  { participant, onSend }: OwnRenewal,
  now: Moment,
  hold: EnergyHold | undefined,
) => {
  if (hold && participant && now.fight !== undefined)
    void onSend({ type: "setEnergyHold", participantId: participant.id, hold });
};

export const useUseTable = (): UseTable => {
  const character = useCharacterStore((state) => state.character);
  const own = useOwnRenewal();
  const { last } = useLastUse();
  // The clock of a sheet without a campaign stands still: time passed on it moves the uses back (usesAfterTime).
  const now = momentOf(
    own.solo && own.state ? { ...own.state, clock: 0, days: 0 } : own.state,
    own.participant,
  );

  const takeBack = (what: LastUse) => {
    if (useLastUse.getState().last === what) clearLastUse();
    const { replaceCharacter, character: current } =
      useCharacterStore.getState();
    const gone = new Set(what.companionIds);
    replaceCharacter(
      undoUse(
        {
          ...current,
          companions: current.companions.filter(({ id }) => !gone.has(id)),
        },
        what.undo,
      ),
    );
    send(own, now, what.hold);
  };

  return {
    character,
    now,
    last: last && isSameTurn(last.at, now) ? last : null,
    takeBack: () => {
      if (last) takeBack(last);
    },
    press: ({ use, result, prices, called, from }) => {
      const { character: current, replaceCharacter } =
        useCharacterStore.getState();
      const next = applyUse(current, use, result, prices, now);
      replaceCharacter(next.character);
      const hold = holdAfter(use, result);
      const before = own.participant?.renewal?.holds?.find(
        ({ abilityId }) => abilityId === use.abilityId,
      );
      if (hold?.turns !== 0 || before) send(own, now, hold);
      const done: LastUse = {
        undo: next.undo,
        at: now,
        companionIds: [],
        ...(hold && (hold.turns !== 0 || before)
          ? { hold: before ?? { ...hold, turns: 0 } }
          : {}),
      };
      if (called?.length && from) {
        const box = from.getBoundingClientRect();
        done.companionIds = summon(
          called,
          { x: box.left + box.width / 2, y: box.top + box.height / 2 },
          () => takeBack(done),
        );
      }
      useLastUse.setState({ last: done });
    },
  };
};
