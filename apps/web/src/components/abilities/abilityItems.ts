/**
 * Why: one list of ability rows for the sheet (#35): the stored abilities, each joined with its
 * engine ability (name, mechanics, modifications, legacy mark), plus abilities the handbook grants
 * that the save does not hold yet (shown read-only, index -1). Text comes from the handbook index
 * (domain/abilities/handbookAbilities.ts) by handbook id.
 * Use in: AbilitiesTable, BattleTab and AbilityEditorModal.
 * Keep out: store writes. A catalog ability always shows the rule text (the card applies the
 * engine's changes: a transformation's text, changed stats); the player's own changes are the
 * ability's note, never a replaced text.
 */
import type { AbilityListItem } from "@/components/abilities/AbilityList";
import {
  type DerivedAbilityView,
  derivedAbilityView,
  situationalStats,
} from "@/components/abilities/derivedAbilityView";
import { circleLabel, isCircleClosed } from "@/domain/abilities/abilityBook";
import { abilityMentions } from "@/domain/abilities/abilityMentions";
import { changedSummons, changedWords } from "@/domain/abilities/changedText";
import {
  type HandbookAbility,
  handbookAbility,
  resolveAbility,
} from "@/domain/abilities/handbookAbilities";
import type { CharacterDerived } from "@/domain/engine/characterDerived";
import type { DerivedAbility } from "@/domain/engine/derive";
import type { Ability } from "@/types/schemas/abilities";

export const NOT_STORED_INDEX = -1;

/**
 * A free ability of a book the character has open needs no purchase, so a save that lists it
 * without one is in order: it is not marked as kept from an old save.
 */
const isFreeFromOpenBook = (
  catalog: HandbookAbility | undefined,
  derived: CharacterDerived,
) =>
  Boolean(
    catalog?.schoolId &&
      catalog.puCost === 0 &&
      derived.unlockedSchools[catalog.schoolId],
  );

/** The engine's view of one ability for its card. */
export const derivedViewOf = (
  ability: DerivedAbility,
  derived: CharacterDerived,
  lasting: CharacterDerived,
): DerivedAbilityView => ({
  ...derivedAbilityView(
    ability,
    derived.modifierLabels,
    abilityMentions(derived, ability.handbookId),
  ),
  words: changedWords(derived, ability.handbookId),
  summons: changedSummons(ability),
  otherwise: situationalStats(derived, ability.handbookId),
  missingGear: derived.missingGear[ability.handbookId],
  chanceChanged:
    ability.chanceBonus.total !==
    lasting.abilities[ability.handbookId]?.chanceBonus.total,
});

export const buildAbilityItems = (
  abilities: readonly Ability[],
  derived: CharacterDerived,
  /** The sheet without temporary bonuses (deriveLasting), to mark the chances they change. */
  lasting: CharacterDerived = derived,
): AbilityListItem[] => {
  const shown = new Set<DerivedAbility>();
  const usedKeys = new Set<string>();
  // The handbook id, so a row keeps its key (and the note being typed in it) when the first
  // letter of a note adds a granted ability to the save; a duplicate falls back to its index.
  const rowKey = (abilityId: string | undefined, index: number) => {
    const key =
      abilityId && !usedKeys.has(abilityId)
        ? abilityId
        : `${abilityId ?? "custom"}-${index}`;
    usedKeys.add(key);
    return key;
  };

  const viewOf = (ability: DerivedAbility) =>
    derivedViewOf(ability, derived, lasting);

  const questOf = (id: string | undefined) => {
    const quest = id ? derived.quests[id] : undefined;
    return quest ? { quest } : {};
  };

  const stored = abilities.map((stored, index): AbilityListItem => {
    const resolved = resolveAbility(stored, derived);
    const engine = stored.abilityId
      ? derived.abilities[stored.abilityId]
      : undefined;
    if (engine) shown.add(engine);
    const catalog = handbookAbility(stored.abilityId);
    const engineView = engine ? viewOf(engine) : undefined;
    const closed =
      engine?.bought &&
      !engine.lost?.length &&
      !engine.grantedBy.length &&
      catalog &&
      isCircleClosed(catalog, derived.classId, derived);
    const view = engineView && {
      ...engineView,
      ...(closed ? { closedCircle: circleLabel(catalog.circle ?? 0) } : {}),
      legacy: engineView.legacy && !isFreeFromOpenBook(catalog, derived),
    };
    // Granted and not bought: the engine brings it back, so it can't be removed.
    // A legacy ability (kept from a v1 save) counts as the player's own.
    const grantedOnly = Boolean(
      engine && !engine.bought && !engine.legacy && engine.grantedBy.length,
    );
    return {
      key: rowKey(stored.abilityId, index),
      index,
      ability: {
        ...resolved,
        // Catalog abilities: the rule text, renamed by the engine (path changes).
        name: view?.rename ?? resolved.name,
        ...(grantedOnly ? { puCost: 0 } : {}),
      },
      ...(catalog ? {} : { isCustom: true }),
      ...(grantedOnly ? { grantedOnly: true } : {}),
      ...(view ? { derived: view } : {}),
      ...questOf(stored.abilityId),
    };
  });

  // Granted by the handbook but missing from the save: shown read-only.
  const missing = Object.values(derived.abilities)
    .filter(
      (ability) =>
        !shown.has(ability) &&
        !ability.legacy &&
        ability.grantedBy.length > 0 &&
        handbookAbility(ability.handbookId) !== undefined &&
        // Path options and talents show in the class tab; those with something to use: ./pickedItems.ts.
        !ability.handbookId.startsWith("pathOption:") &&
        !ability.handbookId.startsWith("talent:"),
    )
    .map((ability): AbilityListItem => {
      const resolved = resolveAbility({
        abilityId: ability.handbookId,
        bought: false,
        grantedBySourceIds: ability.grantedBy,
      });
      return {
        key: rowKey(ability.handbookId, NOT_STORED_INDEX),
        index: NOT_STORED_INDEX,
        ability: { ...resolved, name: ability.name ?? resolved.name },
        derived: viewOf(ability),
        ...questOf(ability.handbookId),
      };
    });

  // Granted rows last, in the engine's order, whether or not the save holds them: adding one to
  // the save must not move it.
  const engineOrder = new Map(
    Object.keys(derived.abilities).map((id, order) => [id, order]),
  );
  const isGranted = (item: AbilityListItem) =>
    item.grantedOnly || item.index === NOT_STORED_INDEX;
  const order = (item: AbilityListItem) =>
    engineOrder.get(item.ability.abilityId ?? "") ?? 0;
  const all = [...stored, ...missing];
  return [
    ...all.filter((item) => !isGranted(item)),
    ...all.filter(isGranted).sort((a, b) => order(a) - order(b)),
  ];
};
