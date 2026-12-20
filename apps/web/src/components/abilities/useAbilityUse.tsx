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
import { amountValue } from "@/domain/engine/combat";
import { useCharacterStore } from "@/store/characterStore";
import type { Character } from "@/types/character";
import type { Resources } from "@/types/schemas";
import { showToast } from "@/ui";
import {
  type CampaignAction,
  type CombatState,
  type Outcome,
  type Participant,
  type PoolDelta,
  type RolledGain,
  leaveEffect,
  setOutcome,
  undoUse,
  useEntry,
  usesSoFar,
} from "@wrpg/campaign";
import { type CombatData, HANDBOOK_COMBAT } from "@wrpg/handbook";
import { createContext, useContext } from "react";
import {
  type EffectState,
  type PoolValues,
  type UseCheck,
  type UseLimit,
  type UseSpec,
  type UseWay,
  checkUse,
  effectState,
  singleUseSpec,
  useWays,
  usedSummary,
} from "./abilityUse";
import { RolledLines } from "./manualTriggers";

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

/** Uses so far and the limit of an entry with `combat.uses` (the count may be a formula). */
function useLimit(
  entryId: string | undefined,
  combat: CombatData | undefined,
  battle: CombatState,
): UseLimit | undefined {
  const limit = combat?.uses;
  const character = useCharacterStore.getState().character;
  if (!entryId || !limit) return undefined;
  const max = amountValue(deriveCharacter(character), limit.count);
  if (max === undefined) return undefined;
  return { used: usesSoFar(battle, entryId), max, per: limit.per };
}

/** One way of use (`combat.ways`) with its own check and use. */
export interface WayUse extends UseWay {
  check: UseCheck;
  use: () => void;
}

export interface AbilityUse {
  /** The main use (the first way when there are several). */
  check: UseCheck;
  /** The campaign cooldown running for it, shown on the card. */
  cooldown: { turns: number | null } | undefined;
  use: () => void;
  /** Two or more ways; empty when there is no choice. */
  ways: WayUse[];
  /** The effect using it switches on (a state, a buff), null when none. */
  effect: EffectState | null;
  active: boolean;
  leave: () => void;
}

export function useAbilityUse(baseSpec: UseSpec): AbilityUse {
  const stage = useContext(AbilityUseStage);
  const resources = useCharacterStore((state) => state.character.resources);
  const battle = useCharacterStore((state) => state.character.battle);
  const facts = actionFacts(baseSpec);
  const entryId = facts.abilityId;
  const combat = entryId ? HANDBOOK_COMBAT[entryId] : undefined;
  const wayList = useWays(baseSpec, entryId, combat);
  const spec = wayList[0]?.spec ?? singleUseSpec(baseSpec, entryId, combat);
  const effect = effectState(
    entryId,
    (id) => HANDBOOK_COMBAT[id],
    battle.active,
  );
  const active = Boolean(effect?.active);
  const fight = useFightLink();
  const values = stage?.values ?? poolValues(resources);
  const side = sideOf(fight, spec.key);
  const uses = useLimit(entryId, combat, battle);
  const check = checkUse(spec, values, side, battle.counters, uses);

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

  const useWith = (spec: UseSpec) => {
    const { character, adjustResources } = useCharacterStore.getState();
    const now = checkUse(
      spec,
      stage?.values ?? poolValues(character.resources),
      side,
      character.battle.counters,
      uses,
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
    // The entry's own counters are paid here too: useEntry takes what the caller already deducted.
    const counters = { ...paidCharacter.battle.counters };
    for (const { key, amount } of now.counterPayments) {
      const left = (counters[key] ?? 0) - amount;
      if (left > 0) counters[key] = left;
      else delete counters[key];
      paid.counters[key] = amount;
    }
    const id =
      globalThis.crypto?.randomUUID?.() ??
      `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    const result = useEntry(
      { ...paidCharacter.battle, counters },
      context(paidCharacter),
      {
        id,
        key: spec.key,
        entryId,
        ...(spec.wayId ? { wayId: spec.wayId } : {}),
        facts,
        paid,
      },
    );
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

    const summary = usedSummary(payments, time, now.counterPayments);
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
    const showUse = (
      outcome?: Outcome,
      notes: string[] = [],
      rolls: readonly RolledGain[] = result.rolls,
    ) => {
      const resolve = (next: Outcome) => {
        const { character, applyCombatResult } = useCharacterStore.getState();
        if (!character.battle.turn.some((record) => record.id === id)) return;
        const result = setOutcome(character.battle, context(character), id, [
          next,
        ]);
        applyCombatResult(result);
        showUse(next, result.notes, result.rolls);
      };
      const lines = [
        summary,
        ...extra,
        ...(outcome ? [outcome === "hit" ? "Trafienie" : "Nieudane"] : []),
        ...notes,
      ].filter(Boolean);
      showToast({
        id,
        title: `Użyto „${spec.name}”${wayLabel(spec)}`,
        tone: now.reasons.length ? "warning" : "neutral",
        message:
          lines.length || rolls.length ? (
            <RolledLines lines={lines} rolls={rolls} inFight={Boolean(fight)} />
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

  const wayLabel = (used: UseSpec) => {
    const label = wayList.find((way) => way.id === used.wayId)?.label;
    return label ? ` (${label.toLowerCase()})` : "";
  };
  const ways = wayList.map((way) => ({
    ...way,
    check: checkUse(way.spec, values, side, battle.counters, uses),
    use: () => useWith(way.spec),
  }));

  return {
    check,
    cooldown: side?.cooldown,
    use: () => useWith(spec),
    ways,
    effect,
    active,
    leave,
  };
}
