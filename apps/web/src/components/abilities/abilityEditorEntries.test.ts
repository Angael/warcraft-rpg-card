/** The ability editor's list: books joined with what the character owns, and its filters. */
import { buildAbilityItems } from "@/components/abilities/abilityItems";
import {
  abilityBookInputOf,
  buildAbilityBook,
} from "@/domain/abilities/abilityBook";
import { deriveCharacter } from "@/domain/engine/characterDerived";
import { createMockCharacter } from "@/storybook/mockCharacter";
import type { Ability } from "@/types/schemas/abilities";
import { describe, expect, it } from "vitest";
import {
  buildEditorGroups,
  countEntries,
  filterEditorGroups,
} from "./abilityEditorEntries";

const groupsFor = (extra: Ability[] = []) => {
  const character = createMockCharacter();
  character.abilities.abilities.push(...extra);
  const derived = deriveCharacter(character);
  const items = buildAbilityItems(character.abilities.abilities, derived);
  const sections = buildAbilityBook(abilityBookInputOf(character, derived, 5));
  return { groups: buildEditorGroups(sections, items, derived), items };
};
const entriesOf = (groups: ReturnType<typeof groupsFor>["groups"]) =>
  groups.flatMap((group) => group.entries);

describe("ability editor entries", () => {
  it("lists every owned ability once, with unique keys", () => {
    const duplicate = {
      abilityId: "ability:orez:heroiczny_cios",
      bought: true,
    };
    const { groups, items } = groupsFor([duplicate, { name: "Moja" }]);
    const entries = entriesOf(groups);
    expect(entries.filter((e) => e.item)).toHaveLength(items.length);
    expect(new Set(entries.map((e) => e.key)).size).toBe(entries.length);
  });

  it("tells bought, granted and custom abilities apart", () => {
    const entries = entriesOf(groupsFor([{ name: "Moja", puCost: 1 }]).groups);
    const bought = entries.find((e) => e.ownership === "bought");
    expect(bought).toMatchObject({ removable: true, grantedBy: [] });
    const granted = entries.find((e) => e.ownership === "granted");
    expect(granted?.removable).toBe(false);
    expect(granted?.grantedBy.length).toBeGreaterThan(0);
    expect(entries.find((e) => e.ability.name === "Moja")).toMatchObject({
      ownership: "custom",
      removable: true,
      place: "Własne",
    });
  });

  it("shows an offered ability's chance with the bonuses it will have once bought", () => {
    const character = createMockCharacter();
    character.experience.level = 10;
    const derived = deriveCharacter({
      ...character,
      talentIds: ["talent:wojownik:10:specjalizacja_orez"],
    });
    const sections = buildAbilityBook(
      abilityBookInputOf(character, derived, 5),
    );
    const entries = buildEditorGroups(sections, [], derived).flatMap(
      (group) => group.entries,
    );
    const bonusesOf = (key: string) =>
      entries.find((entry) => entry.key === key)?.chanceBonuses;
    expect(bonusesOf("ability:orez:egzekucja")).toMatchObject([{ amount: 5 }]);
    expect(bonusesOf("ability:furia:kulturystyka")).toEqual([]);
  });

  it("says what took an ability away, owned or not", () => {
    const character = createMockCharacter();
    const derived = deriveCharacter(character);
    const boughtId = "ability:orez:heroiczny_cios";
    const offerId = "ability:furia:kulturystyka";
    const lost = ["class:wojownik"];
    const withLosses = {
      ...derived,
      abilities: {
        ...derived.abilities,
        [boughtId]: { ...derived.abilities[boughtId], bought: true, lost },
      },
      lostAbilities: { [boughtId]: lost, [offerId]: lost },
    };
    const entries = buildEditorGroups(
      buildAbilityBook(abilityBookInputOf(character, withLosses, 5)),
      buildAbilityItems(character.abilities.abilities, withLosses),
      withLosses,
    ).flatMap((group) => group.entries);
    for (const id of [boughtId, offerId])
      expect(entries.find((e) => e.key === id)?.lostBy).toEqual([
        "Klasa: Wojownik",
      ]);
  });

  it("filters by ownership and by what can be bought now", () => {
    const { groups, items } = groupsFor();
    expect(countEntries(groups, "owned")).toBe(items.length);
    const available = entriesOf(filterEditorGroups(groups, "available", ""));
    expect(available.length).toBe(countEntries(groups, "available"));
    expect(
      available.every((e) => !e.ownership && e.offer?.state.kind === "open"),
    ).toBe(true);
  });

  it("searches by name", () => {
    const { groups } = groupsFor();
    const named = entriesOf(filterEditorGroups(groups, "all", "heroiczny"));
    expect(named.map((e) => e.key)).toContain("ability:orez:heroiczny_cios");
  });
});
