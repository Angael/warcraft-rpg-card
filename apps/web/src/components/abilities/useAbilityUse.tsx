/**
 * Why: the one place that uses an ability or a basic action: pays the cost from the open character, and in a
 * campaign fight also records the turn time and starts the cooldown (`useAbility`). A toast tells what was paid
 * and can undo it. Never refuses: `checkUse` only says why it may be a bad moment.
 * Use in: `AbilityUse` (ability cards) and `BasicActions`. Stories and tests set the fight and the resources
 * through `AbilityUseStage` instead of a live campaign.
 * Keep out: the rules (./abilityUse.ts) and the look (./AbilityUseButton.tsx).
 */
import { sendCampaignAction } from "@/campaign/campaignStore";
import { turnStateOf, useOwnCampaign } from "@/campaign/ownCampaign";
import { useCharacterStore } from "@/store/characterStore";
import type { Resources } from "@/types/schemas";
import { showToast } from "@/ui";
import type { CampaignAction, Participant } from "@wrpg/campaign";
import { createContext, useContext } from "react";
import {
  type PoolValues,
  type UseCheck,
  type UseSpec,
  checkUse,
  usedSummary,
} from "./abilityUse";

/** The character's side of a campaign fight it takes part in. */
export interface FightLink {
  me: Participant;
  isMine: boolean;
  send: (action: CampaignAction) => Promise<boolean>;
}

/** Stories: a made-up fight (null = none) and resources instead of the live ones. */
export const AbilityUseStage = createContext<
  { fight: FightLink | null; values?: PoolValues } | undefined
>(undefined);

export const poolValues = (resources: Resources): PoolValues => ({
  energy: resources.energy.current,
  stamina: resources.stamina.current,
  health: resources.health.current,
  preparation: resources.preparationPoints,
  other: resources.other.current,
  otherName: resources.other.name,
});

/** The open character's fight, or null when it is in no campaign fight (then a use only pays). */
export const useFightLink = (): FightLink | null => {
  const stage = useContext(AbilityUseStage);
  const own = useOwnCampaign();
  if (stage) return stage.fight;
  if (!own) return null;
  const { view, me } = own;
  const turn = turnStateOf(view, me.id);
  if (!turn || turn.wait === null) return null;
  return {
    me,
    isMine: turn.isMine,
    send: (action) => sendCampaignAction(view.id, action),
  };
};

const sideOf = (fight: FightLink | null, key: string) =>
  fight && {
    isMine: fight.isMine,
    spent: fight.me.turnSpent ?? 0,
    cooldown: fight.me.cooldowns?.find((entry) => entry.key === key),
  };

export interface AbilityUse {
  check: UseCheck;
  /** The campaign cooldown running for it, shown on the card. */
  cooldown: { turns: number | null } | undefined;
  use: () => void;
}

export function useAbilityUse(spec: UseSpec): AbilityUse {
  const stage = useContext(AbilityUseStage);
  const resources = useCharacterStore((state) => state.character.resources);
  const fight = useFightLink();
  const values = stage?.values ?? poolValues(resources);
  const side = sideOf(fight, spec.key);
  const check = checkUse(spec, values, side);

  const use = () => {
    const { character, adjustResources } = useCharacterStore.getState();
    const now = checkUse(
      spec,
      stage?.values ?? poolValues(character.resources),
      side,
    );
    const { payments, time, cooldown } = now;
    adjustResources(
      payments.map(({ pool, amount }) => ({ pool, delta: -amount })),
    );
    const action: CampaignAction | null =
      fight && (time > 0 || cooldown !== 0)
        ? {
            type: "useAbility",
            participantId: fight.me.id,
            key: spec.key,
            name: spec.name,
            time,
            cooldown,
          }
        : null;
    const report = (ok: boolean) => {
      if (!ok)
        showToast({
          tone: "danger",
          title: "Walka nie zapisała użycia",
          message:
            "Koszt jest odjęty; czas tury i odnowienie nie. Spróbuj ponownie.",
        });
    };
    if (action && fight) void fight.send(action).then(report);

    const summary = usedSummary(payments, time);
    const extra = [...now.reasons, ...now.notes];
    showToast({
      title: `Użyto „${spec.name}”`,
      tone: now.reasons.length ? "warning" : "neutral",
      message:
        summary || extra.length ? (
          <>
            {[summary, ...extra].filter(Boolean).map((line) => (
              <span key={line} style={{ display: "block" }}>
                {line}
              </span>
            ))}
          </>
        ) : undefined,
      action: {
        label: "Cofnij",
        onClick: () => {
          useCharacterStore
            .getState()
            .adjustResources(
              payments.map(({ pool, amount }) => ({ pool, delta: amount })),
            );
          if (action && fight)
            void fight.send({ ...action, undo: true }).then(report);
        },
      },
    });
  };

  return { check, cooldown: side?.cooldown, use };
}
