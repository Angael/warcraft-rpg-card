import { ownMomentOf } from "@/campaign/renewal/ownMoment";
/**
 * Why: everything the "use" buttons of the open sheet share: the character, the moment of its table, and what a press
 * does to the save, to the turn's Energia and to the companions.
 * Use in: AbilityList of the player's own sheet, once for all of its buttons.
 * Keep out: the rules (domain/abilities/use) and drawing (UseButton).
 */
import { announceRenewal } from "@/campaign/renewal/renewalStore";
import type { OwnRenewal } from "@/campaign/renewal/useOwnRenewal";
import { useOwnRenewal } from "@/campaign/renewal/useOwnRenewal";
import { summon } from "@/components/companions/summoning/summoning";
import {
  type Paid,
  type Said,
  type UseResult,
  applyUse,
  undoUse,
} from "@/domain/abilities/use/applyUse";
import {
  type Moment,
  isSameTurn,
  usesAfterHit,
} from "@/domain/abilities/use/useStatus";
import type { OwnUse, Price } from "@/domain/abilities/use/uses";
import { customPools } from "@/domain/character/extraPools";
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
  said?: Said;
  /** What was pressed: the creatures come out of it. */
  from: Element | null;
}

export interface UseTable {
  character: Character;
  now: Moment;
  last: LastUse | null;
  press: (what: Press) => void;
  takeBack: () => void;
  /** One hit less of what wears off, when it hit without the sheet knowing. */
  wear: (key: string) => void;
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

/** Charges a use or an attack gave shine as a renewal does. */
export const showGains = (paid: readonly Paid[], name: string) => {
  const pools = customPools(useCharacterStore.getState().character);
  const changes = paid.flatMap(({ pool, amount }) => {
    const to = pools.find(({ field }) => field === pool);
    return to && amount < 0
      ? [
          {
            pool: to.field,
            from: to.current + amount,
            to: to.current,
            max: to.max,
          },
        ]
      : [];
  });
  if (changes.length)
    announceRenewal({ changes, reasons: [{ kind: "use", name }] });
};

export const useUseTable = (): UseTable => {
  const character = useCharacterStore((state) => state.character);
  const own = useOwnRenewal();
  const { last } = useLastUse();
  const now = ownMomentOf(own);

  const takeBack = (what: LastUse) => {
    if (useLastUse.getState().last === what) clearLastUse();
    const { replaceCharacter, character: current } =
      useCharacterStore.getState();
    const gone = new Set(what.companionIds);
    replaceCharacter(
      undoUse(
        {
          ...current,
          companions: [
            ...current.companions.filter(({ id }) => !gone.has(id)),
            ...(what.replaced ?? []),
          ],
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
    wear: (key) => {
      const { character: current, replaceCharacter } =
        useCharacterStore.getState();
      // What was taken back later would bring the hits back with it.
      clearLastUse();
      replaceCharacter({ ...current, uses: usesAfterHit(current.uses, key) });
    },
    press: ({ use, result, prices, called, said, from }) => {
      const { character: current, replaceCharacter } =
        useCharacterStore.getState();
      const next = applyUse(current, use, result, prices, now, said);
      replaceCharacter(next.character);
      showGains(next.undo.paid, use.name);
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
        const { ids, replaced } = summon(
          use.abilityId,
          called,
          { x: box.left + box.width / 2, y: box.top + box.height / 2 },
          () => takeBack(done),
        );
        done.companionIds = ids;
        done.replaced = replaced;
      }
      useLastUse.setState({ last: done });
    },
  };
};
