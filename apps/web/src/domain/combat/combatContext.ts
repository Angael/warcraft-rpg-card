/** Adapts the open sheet and its handbook entries to the shared combat transitions. */
import { type UseSpec, poolOf } from "@/components/abilities/abilityUse";
import type { ResourcePool } from "@/domain/character/mutations/resources";
import type { DerivedCharacter } from "@/domain/engine/derive";
import { handbookNameOf } from "@/domain/engine/handbookUnlocks";
import { classResourceAsOther } from "@/domain/save/saveV2";
import type { Character } from "@/types/character";
import type { CombatContext, ResourceValues } from "@wrpg/campaign";
import {
  ABILITY_TEXT_INDEX,
  HANDBOOK_COMBAT,
  stripLinks,
} from "@wrpg/handbook";
import type { ActionFacts } from "@wrpg/handbook/combat";

export const combatPoolField = (pool: ResourcePool) =>
  pool === "preparation" ? "preparationPoints" : pool;

export const combatValues = ({ resources }: Character): ResourceValues => ({
  health: resources.health.current,
  energy: resources.energy.current,
  stamina: resources.stamina.current,
  other: resources.other.current,
  preparationPoints: resources.preparationPoints,
});

export function combatContext(
  character: Character,
  derived: DerivedCharacter,
  {
    inFight,
    names = (id) => derived.abilities[id]?.name ?? handbookNameOf(id) ?? id,
  }: Pick<CombatContext, "inFight" | "names">,
): CombatContext {
  const { resources } = derived;
  const other = classResourceAsOther(
    character.resources.other,
    resources.classResource,
  );
  return {
    defs: (id) => HANDBOOK_COMBAT[id],
    owned: derived.ownedCombatEntryIds,
    values: combatValues(character),
    max: (field) => {
      if (field === "other") return other.max;
      if (field !== "pendingXp") return resources[field].max;
    },
    poolOf: (resource) => {
      const pool = poolOf(resource, other.name);
      return pool === null ? null : combatPoolField(pool);
    },
    inFight,
    names,
  };
}

export function actionFacts({ key }: Pick<UseSpec, "key">): ActionFacts {
  if (key.startsWith("action:")) {
    if (key === "action:atak") return { kind: "basicAttack", actionId: key };
    if (key === "action:strzal") return { kind: "basicShot", actionId: key };
    return { kind: "other", actionId: key };
  }
  const ability = ABILITY_TEXT_INDEX.abilities[key];
  if (!ability) return { kind: "other" };
  const schoolId = ability.parentId?.startsWith("abilitySchool:")
    ? ability.parentId
    : undefined;
  const types = (ability.fields?.Typ ?? "")
    .split(",")
    .map((type) => stripLinks(type).trim().toLowerCase())
    .filter(Boolean);
  return {
    kind: "ability",
    abilityId: key,
    ...(schoolId ? { schoolId } : {}),
    types,
  };
}
