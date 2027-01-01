/**
 * Why: a talent or a path option with something to use ("raz na dzień", its own cost) belongs beside the abilities:
 * its button would otherwise be on the class tab only, away from the fight.
 * Use in: AbilitiesTable and BattleTab, after the rows of buildAbilityItems.
 * Keep out: picks that only change numbers. Those stay on the class tab.
 */
import type { AbilityListItem } from "@/components/abilities/AbilityList";
import {
  NOT_STORED_INDEX,
  derivedViewOf,
} from "@/components/abilities/abilityItems";
import {
  handbookAbility,
  resolveAbility,
} from "@/domain/abilities/handbookAbilities";
import { usesOf } from "@/domain/abilities/use/uses";
import {
  deriveCharacter,
  deriveLasting,
} from "@/domain/engine/characterDerived";
import { grantedPathOptionIds } from "@/domain/engine/progression";
import type { Character } from "@/types/character";

export const pickedItems = (
  character: Character,
  shown: readonly AbilityListItem[],
): AbilityListItem[] => {
  const derived = deriveCharacter(character);
  const lasting = deriveLasting(character);
  const listed = new Set(shown.map(({ ability }) => ability.abilityId));
  const picked = new Set([
    ...grantedPathOptionIds(character),
    ...character.talentIds,
  ]);
  return [...picked].flatMap((abilityId): AbilityListItem[] => {
    const engine = derived.abilities[abilityId];
    if (
      listed.has(abilityId) ||
      engine?.lost?.length ||
      !handbookAbility(abilityId) ||
      !usesOf(character, abilityId).length
    )
      return [];
    const ability = resolveAbility({ abilityId, bought: false });
    return [
      {
        key: abilityId,
        index: NOT_STORED_INDEX,
        isPicked: true,
        ability: {
          ...ability,
          name: engine?.name ?? ability.name,
          isPassive: false,
        },
        ...(engine ? { derived: derivedViewOf(engine, derived, lasting) } : {}),
      },
    ];
  });
};
