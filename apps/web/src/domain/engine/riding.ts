/**
 * What sitting on a mount changes for the rider and the mount (handbook p. 183, 479-480, 497-498).
 * derive() turns the standing penalties into temporary modifiers; the sheet shows the rest from `DerivedRiding`.
 * The numbers stand only in handbook prose, so lib/handbookRules.test.ts checks each sentence.
 * Keep out: effects that depend on a turn's actions (Kłus, Galop, the mount's own attack) and UI.
 */
import type { EngineModifier } from "@/types/modifiers";

export const RIDING_SKILL_ID = "skill:jezdziectwo";
const book = (slug: string) => `ability:ksiega_manewrow_jezdzieckich:${slug}`;
export const EASE_IN_SADDLE_ID = book("swoboda_w_siodle");
export const TRUST_ID = book("zaufanie");
export const LOYALTY_ID = book("wiernosc");
export const DEVOTION_ID = book("pelne_oddanie");
export const COORDINATION_ID = book("jezdziecka_koordynacja");

/** Skill ranks that open something. */
export const RIDING_RANKS = { ride: 1, fight: 2, freeHand: 3, ease: 4, fly: 5 };
export const RIDING_NUMBERS = {
  dodge: -20,
  /** Jeździectwo (2): every action in a fight. */
  unsteady: -15,
  ease: 10,
  trust: 15,
  loyalty: 10,
  devotion: 5,
};

export interface DerivedRiding {
  mounted: boolean;
  rank: number;
  /** Rider's Unik on a mount. */
  dodge: number;
  /** Rider's actions in a mounted fight. */
  actions: number;
  /** Rider's Odwaga. */
  courage: number;
  /** Mount's Odwaga while ridden. */
  mountCourage: number;
  /** Mount's maximum Kondycja while ridden. */
  mountStamina: number;
}

export const NO_RIDING: DerivedRiding = {
  mounted: false,
  rank: 0,
  dodge: 0,
  actions: 0,
  courage: 0,
  mountCourage: 0,
  mountStamina: 0,
};

export const ridingEffects = ({
  mounted,
  rank,
  agility,
  owns,
}: {
  mounted: boolean;
  rank: number;
  agility: number;
  owns: (abilityId: string) => boolean;
}): DerivedRiding => {
  // Jeździectwo (4) gives „Swoboda w siodle” in its rank text.
  const eased = rank >= RIDING_RANKS.ease || owns(EASE_IN_SADDLE_ID);
  // Wierność and Pełne oddanie raise the bonus Zaufanie gives.
  const loyal = owns(TRUST_ID) && owns(LOYALTY_ID);
  const mountCourage =
    (owns(TRUST_ID) ? RIDING_NUMBERS.trust : 0) +
    (loyal ? RIDING_NUMBERS.loyalty : 0) +
    (loyal && owns(DEVOTION_ID) ? RIDING_NUMBERS.devotion : 0);
  return {
    mounted,
    rank,
    dodge: RIDING_NUMBERS.dodge + (eased ? RIDING_NUMBERS.ease : 0),
    actions: rank === RIDING_RANKS.fight ? RIDING_NUMBERS.unsteady : 0,
    courage: loyal ? mountCourage : 0,
    mountCourage,
    mountStamina: owns(COORDINATION_ID) ? Math.floor(agility / 10) : 0,
  };
};

export const RIDING_DODGE_LABEL = "W siodle";
export const RIDING_ACTIONS_LABEL = "Walka w siodle, Jeździectwo (2)";

/** Skill penalties of a mounted character, as temporary chance modifiers. */
export const ridingModifiers = (
  riding: DerivedRiding,
  battleSkillIds: readonly string[],
): EngineModifier[] => {
  if (!riding.mounted) return [];
  const modifier = (
    id: string,
    skillKey: string,
    amount: number,
    label: string,
  ): EngineModifier => ({
    id: `riding:${id}`,
    target: { kind: "skill", skillKey, aspect: "chance" },
    amount,
    source: "riding",
    label,
    temporary: true,
    freeFromGm: false,
  });
  return [
    modifier("dodge", "skill:unik", riding.dodge, RIDING_DODGE_LABEL),
    ...(riding.actions
      ? battleSkillIds.map((skillId) =>
          modifier(
            `actions:${skillId}`,
            skillId,
            riding.actions,
            RIDING_ACTIONS_LABEL,
          ),
        )
      : []),
  ];
};
