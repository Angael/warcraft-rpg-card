import { describe, expect, it } from "vitest";
import { ABILITY_SCHOOLS_BY_ID } from "./index";

const isWrappedInQuotes = (value: string): boolean => {
  const trimmed = value.trim();
  return (
    /^„.*”$/u.test(trimmed) ||
    /^".*"$/u.test(trimmed) ||
    /^'.*'$/u.test(trimmed)
  );
};

describe("class abilities integrity", () => {
  it("does not use full-name wrapping quotation marks in ability names", () => {
    const wrappedNames: string[] = [];

    for (const [schoolId, school] of Object.entries(ABILITY_SCHOOLS_BY_ID)) {
      for (const [abilityKey, ability] of Object.entries(school.abilities)) {
        if (!isWrappedInQuotes(ability.name)) continue;
        wrappedNames.push(`${schoolId}.${abilityKey} -> ${ability.name}`);
      }
    }

    expect(
      wrappedNames,
      `Abilities with name wrapped in quotes:\n${wrappedNames.join("\n")}`,
    ).toEqual([]);
  });

  it("uses globally unique ability ids", () => {
    const idOwners = new Map<string, string>();
    const duplicates: string[] = [];

    for (const [schoolId, school] of Object.entries(ABILITY_SCHOOLS_BY_ID)) {
      for (const [abilityKey, ability] of Object.entries(school.abilities)) {
        const owner = `${schoolId}.${abilityKey}`;
        const existingOwner = idOwners.get(ability.id);
        if (existingOwner) {
          duplicates.push(`${ability.id}: ${existingOwner}, ${owner}`);
          continue;
        }
        idOwners.set(ability.id, owner);
      }
    }

    expect(
      duplicates,
      `Duplicate ability ids:\n${duplicates.join("\n")}`,
    ).toEqual([]);
  });

  it("uses ability ids matching school:id_key pattern", () => {
    const mismatches: string[] = [];

    for (const [schoolId, school] of Object.entries(ABILITY_SCHOOLS_BY_ID)) {
      for (const [abilityKey, ability] of Object.entries(school.abilities)) {
        const expected = `school:${schoolId}:${abilityKey}`;
        if (ability.id === expected) continue;
        mismatches.push(
          `${schoolId}.${abilityKey}: id is "${ability.id}" instead of "${expected}"`,
        );
      }
    }

    expect(
      mismatches,
      `Ability id/key mismatches:\n${mismatches.join("\n")}`,
    ).toEqual([]);
  });
});
