/**
 * Why: the one place that uses an ability or a basic action: pays the cost from the open character, and in a
 * campaign fight also records the turn time and starts the cooldown (`useAbility`). A toast tells what was paid
 * and lets the player resolve or undo it. Shared combat rules update the sheet effects and pools. Never refuses: `checkUse` only says why it may be a bad moment.
 * Use in: `AbilityUse` (ability cards) and `BasicActions`. Stories and tests set the fight and the resources
 * through `AbilityUseStage` instead of a live campaign.
 * Keep out: the rules (./abilityUse.ts) and the look (./AbilityUseButton.tsx).
 */
import { sendCampaignAction } from "@/campaign/campaignStore";
import { turnStateOf, useOwnCampaign } from "@/campaign/ownCampaign";
import {
  actionFacts,
  combatContext,
  combatPoolField,
  combatValues,
} from "@/domain/combat/combatContext";
import { deriveCharacter } from "@/domain/engine/characterDerived";
import { useCharacterStore } from "@/store/characterStore";
import type { Character } from "@/types/character";
import type { Resources } from "@/types/schemas";
import { showToast } from "@/ui";
import {
  type CampaignAction,
  type Outcome,
  type Participant,
  type PoolDelta,
  leaveEffect,
  setOutcome,
  undoUse,
  useEntry,
} from "@wrpg/campaign";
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

/** The open character's fight, or null when it is in no campaign fight. */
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
  active: boolean;
  leave: () => void;
}

export function useAbilityUse(spec: UseSpec): AbilityUse {
  const stage = useContext(AbilityUseStage);
  const resources = useCharacterStore((state) => state.character.resources);
  const facts = actionFacts(spec);
  const entryId = facts.abilityId;
  const active = useCharacterStore((state) =>
    state.character.battle.active.some((effect) => effect.entryId === entryId),
  );
  const fight = useFightLink();
  const values = stage?.values ?? poolValues(resources);
  const side = sideOf(fight, spec.key);
  const check = checkUse(spec, values, side);

  const context = (character: Character) =>
    combatContext(character, deriveCharacter(character), {
      inFight: Boolean(fight),
    });

  const leave = () => {
    const { character, applyCombatResult } = useCharacterStore.getState();
    if (
      !entryId ||
      !character.battle.active.some((effect) => effect.entryId === entryId)
    )
      return;
    applyCombatResult(
      leaveEffect(character.battle, context(character), entryId),
    );
  };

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
    const { character: paidCharacter, applyCombatResult } =
      useCharacterStore.getState();
    const before = combatValues(character);
    const after = combatValues(paidCharacter);
    const paid: PoolDelta = { values: {}, counters: {} };
    for (const { pool } of payments) {
      const field = combatPoolField(pool);
      const amount = (before[field] ?? 0) - (after[field] ?? 0);
      if (amount > 0) paid.values[field] = amount;
    }
    const id =
      globalThis.crypto?.randomUUID?.() ??
      `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    const result = useEntry(paidCharacter.battle, context(paidCharacter), {
      id,
      key: spec.key,
      entryId,
      facts,
      paid,
    });
    applyCombatResult(result);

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
    const extra = [...now.reasons, ...now.notes, ...result.notes];
    const attackLike =
      facts.kind === "basicAttack" ||
      facts.kind === "basicShot" ||
      facts.types?.some((type) =>
        ["uderzenie", "strzał", "pocisk", "atak"].includes(type),
      );
    const undo = () => {
      const { character, applyCombatResult } = useCharacterStore.getState();
      if (!character.battle.turn.some((record) => record.id === id)) return;
      applyCombatResult(undoUse(character.battle, context(character), id));
      if (action && fight)
        void fight.send({ ...action, undo: true }).then(report);
    };
    const showUse = (outcome?: Outcome, notes: string[] = []) => {
      const resolve = (next: Outcome) => {
        const { character, applyCombatResult } = useCharacterStore.getState();
        if (!character.battle.turn.some((record) => record.id === id)) return;
        const result = setOutcome(character.battle, context(character), id, [
          next,
        ]);
        applyCombatResult(result);
        showUse(next, result.notes);
      };
      const lines = [
        summary,
        ...extra,
        ...(outcome ? [outcome === "hit" ? "Trafienie" : "Nieudane"] : []),
        ...notes,
      ].filter(Boolean);
      showToast({
        id,
        title: `Użyto „${spec.name}”`,
        tone: now.reasons.length ? "warning" : "neutral",
        message: lines.length ? (
          <>
            {lines.map((line, index) => (
              <span key={`${index}:${line}`} style={{ display: "block" }}>
                {line}
              </span>
            ))}
          </>
        ) : undefined,
        actions: [
          { label: "Cofnij", onClick: undo },
          ...(outcome === "fail"
            ? []
            : [{ label: "Nieudane", onClick: () => resolve("fail") }]),
          ...(attackLike && outcome !== "hit"
            ? [{ label: "Trafienie", onClick: () => resolve("hit") }]
            : []),
        ],
      });
    };
    showUse();
  };

  return { check, cooldown: side?.cooldown, use, active, leave };
}
