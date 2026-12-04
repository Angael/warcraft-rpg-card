/**
 * Why: one list of ability rows for the sheet (#35): the stored abilities, each joined with its
 * engine ability (name, mechanics, modifications, legacy mark), plus abilities the handbook grants
 * that the save does not hold yet (shown read-only, index -1).
 * Use in: AbilitiesTable and BattleTab.
 * Keep out: store writes. On an engine-modified ability the card reads the handbook text plus
 * notes, unless the player wrote their own description: that one is shown (flagged as overriding
 * the rule text) next to the engine's mechanics chips and notes, so the two can't silently disagree.
 */
import type { AbilityListItem } from "@/components/abilities/AbilityList";
import { derivedAbilityView } from "@/components/abilities/derivedAbilityView";
import {
  getNonStandardAbilityParts,
  isModifiedOrCustomAbility,
} from "@/domain/abilities/editor";
import type { DerivedAbility } from "@/domain/engine/derive";
import type { V1Derived } from "@/domain/engine/fromV1";
import {
  deriveAbilitySource,
  getAbilityCatalogEntryById,
  resolveAbility,
} from "@/lib/abilityCatalog";
import type { Ability } from "@/types/schemas/abilities";

export const NOT_STORED_INDEX = -1;

export const buildAbilityItems = (
  abilities: readonly Ability[],
  derived: V1Derived,
): AbilityListItem[] => {
  const byV1Id = new Map<string, DerivedAbility>();
  for (const ability of Object.values(derived.abilities)) {
    for (const v1Id of ability.v1Ids) byV1Id.set(v1Id, ability);
  }
  const shown = new Set<DerivedAbility>();

  const stored = abilities.map((stored, index): AbilityListItem => {
    const resolved = resolveAbility(stored);
    const engine = stored.abilityId ? byV1Id.get(stored.abilityId) : undefined;
    if (engine) shown.add(engine);
    const view = engine
      ? derivedAbilityView(engine, derived.modifierLabels)
      : undefined;
    const catalog = getAbilityCatalogEntryById(stored.abilityId);
    const ruleModified = Boolean(view?.modifications.length);
    const playerDescription =
      stored.description !== undefined &&
      stored.description !== catalog?.description;
    const nonStandard = getNonStandardAbilityParts(stored);
    return {
      key: `${stored.abilityId ?? "custom"}-${index}`,
      index,
      ability: {
        ...resolved,
        name: view?.rename ?? resolved.name,
        description:
          ruleModified && catalog && !playerDescription
            ? catalog.description
            : resolved.description,
      },
      ...(ruleModified && playerDescription ? { playerDescription: true } : {}),
      isModifiedOrCustom: !ruleModified && isModifiedOrCustomAbility(stored),
      customTooltipLabel: nonStandard.length
        ? `Zdolność niestandardowa (${nonStandard.join(", ")})`
        : "Zdolność niestandardowa",
      ...(view ? { derived: view } : {}),
    };
  });

  // Granted by the handbook but missing from the save (e.g. a race ability the
  // v1 book lacked): shown read-only until the save stores only choices.
  const missing = Object.values(derived.abilities)
    .filter(
      (ability) =>
        !shown.has(ability) &&
        !ability.legacy &&
        ability.grantedBy.length > 0 &&
        ability.v1Ids.length > 0 &&
        // Path options and talents show in the class tab, not as abilities.
        !ability.handbookId?.startsWith("pathOption:") &&
        !ability.handbookId?.startsWith("talent:"),
    )
    .map((ability): AbilityListItem => {
      const v1Id = ability.v1Ids[0] as string;
      const resolved = resolveAbility({ abilityId: v1Id, bought: false });
      const source = deriveAbilitySource(v1Id);
      return {
        key: `granted-${ability.handbookId ?? v1Id}`,
        index: NOT_STORED_INDEX,
        ability: {
          ...resolved,
          name: ability.name ?? resolved.name,
          puCost: 0,
          source: source.label,
          sourceCategory: source.category,
        },
        derived: derivedAbilityView(ability, derived.modifierLabels),
      };
    });

  return [...stored, ...missing];
};
