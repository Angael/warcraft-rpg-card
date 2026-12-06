import { ABILITY_SCHOOLS_BY_ID } from "@/data/abilities/classes/schools";
import { isRaceId } from "@/domain/character/v1IdentityIds";
import { ABILITY_REGISTRY_BY_ID } from "@/lib/abilityCatalog";
import { RACE_ABILITY_BOOK_BY_ID } from "@/lib/raceAbilityBook";
import { isAbilitySchoolId } from "@/types/enums";
import { describe, expect, it } from "vitest";

describe("ability ID format by category", () => {
  describe("school abilities", () => {
    it("every ID starts with school: prefix", () => {
      const violations: string[] = [];
      for (const school of Object.values(ABILITY_SCHOOLS_BY_ID)) {
        for (const ability of Object.values(school.abilities)) {
          if (!ability.id.startsWith("school:")) {
            violations.push(`${ability.id} — missing school: prefix`);
          }
        }
      }
      expect(violations, violations.join("\n")).toEqual([]);
    });

    it("every ID references a valid school ID", () => {
      const violations: string[] = [];
      for (const school of Object.values(ABILITY_SCHOOLS_BY_ID)) {
        for (const ability of Object.values(school.abilities)) {
          const parts = ability.id.split(":");
          if (parts.length < 3) {
            violations.push(`${ability.id} — too few segments`);
            continue;
          }
          if (!isAbilitySchoolId(parts[1])) {
            violations.push(
              `${ability.id} — "${parts[1]}" is not a valid AbilitySchoolId`,
            );
          }
        }
      }
      expect(violations, violations.join("\n")).toEqual([]);
    });

    it("every ID has exactly 3 colon-separated segments", () => {
      const violations: string[] = [];
      for (const school of Object.values(ABILITY_SCHOOLS_BY_ID)) {
        for (const ability of Object.values(school.abilities)) {
          const segments = ability.id.split(":");
          if (segments.length !== 3) {
            violations.push(
              `${ability.id} — has ${segments.length} segments, expected 3`,
            );
          }
        }
      }
      expect(violations, violations.join("\n")).toEqual([]);
    });
  });

  describe("race abilities", () => {
    it("every ID starts with race: prefix", () => {
      const violations: string[] = [];
      for (const [raceId, book] of Object.entries(RACE_ABILITY_BOOK_BY_ID)) {
        for (const ability of book.baseAbilities) {
          if (!ability.id) continue;
          if (!ability.id.startsWith("race:")) {
            violations.push(`${raceId}: ${ability.id} — missing race: prefix`);
          }
        }
      }
      expect(violations, violations.join("\n")).toEqual([]);
    });

    it("every ID references a valid race ID", () => {
      const violations: string[] = [];
      for (const book of Object.values(RACE_ABILITY_BOOK_BY_ID)) {
        for (const ability of book.baseAbilities) {
          if (!ability.id) continue;
          const parts = ability.id.split(":");
          if (parts.length < 3) {
            violations.push(`${ability.id} — too few segments`);
            continue;
          }
          if (!isRaceId(parts[1])) {
            violations.push(
              `${ability.id} — "${parts[1]}" is not a valid RaceId`,
            );
          }
        }
      }
      expect(violations, violations.join("\n")).toEqual([]);
    });

    it("every ID has exactly 3 colon-separated segments", () => {
      const violations: string[] = [];
      for (const book of Object.values(RACE_ABILITY_BOOK_BY_ID)) {
        for (const ability of book.baseAbilities) {
          if (!ability.id) continue;
          const segments = ability.id.split(":");
          if (segments.length !== 3) {
            violations.push(
              `${ability.id} — has ${segments.length} segments, expected 3`,
            );
          }
        }
      }
      expect(violations, violations.join("\n")).toEqual([]);
    });
  });

  describe("origin abilities", () => {
    it("every ID starts with origin: prefix", () => {
      const violations: string[] = [];
      for (const [raceId, book] of Object.entries(RACE_ABILITY_BOOK_BY_ID)) {
        for (const origin of book.origins) {
          for (const ability of origin.abilities) {
            if (!ability.id) continue;
            if (!ability.id.startsWith("origin:")) {
              violations.push(
                `${raceId}/${origin.originName}: ${ability.id} — missing origin: prefix`,
              );
            }
          }
        }
      }
      expect(violations, violations.join("\n")).toEqual([]);
    });

    it("every ID references a valid race ID", () => {
      const violations: string[] = [];
      for (const book of Object.values(RACE_ABILITY_BOOK_BY_ID)) {
        for (const origin of book.origins) {
          for (const ability of origin.abilities) {
            if (!ability.id) continue;
            const parts = ability.id.split(":");
            if (parts.length < 4) {
              violations.push(`${ability.id} — too few segments`);
              continue;
            }
            if (!isRaceId(parts[1])) {
              violations.push(
                `${ability.id} — "${parts[1]}" is not a valid RaceId`,
              );
            }
          }
        }
      }
      expect(violations, violations.join("\n")).toEqual([]);
    });

    it("every ID has exactly 4 colon-separated segments", () => {
      const violations: string[] = [];
      for (const book of Object.values(RACE_ABILITY_BOOK_BY_ID)) {
        for (const origin of book.origins) {
          for (const ability of origin.abilities) {
            if (!ability.id) continue;
            const segments = ability.id.split(":");
            if (segments.length !== 4) {
              violations.push(
                `${ability.id} — has ${segments.length} segments, expected 4`,
              );
            }
          }
        }
      }
      expect(violations, violations.join("\n")).toEqual([]);
    });
  });

  // Path and talent ids are handbook ids (`pathOption:…`, `talent:…`) since #35 PR B; the v1
  // `path:…`/`class:talent:…` ids live only in the frozen id map.
  describe("full registry", () => {
    it("every registered ability has a recognized category prefix", () => {
      const validPrefixes = [
        "school:",
        "race:",
        "origin:",
        "path:",
        "class:talent:",
      ];
      const violations: string[] = [];
      for (const id of Object.keys(ABILITY_REGISTRY_BY_ID)) {
        if (!validPrefixes.some((prefix) => id.startsWith(prefix))) {
          violations.push(`${id} — unrecognized category prefix`);
        }
      }
      expect(violations, violations.join("\n")).toEqual([]);
    });

    it("no ability ID contains empty segments", () => {
      const violations: string[] = [];
      for (const id of Object.keys(ABILITY_REGISTRY_BY_ID)) {
        const segments = id.split(":");
        for (let i = 0; i < segments.length; i++) {
          if (segments[i] === "") {
            violations.push(`${id} — empty segment at position ${i}`);
          }
        }
      }
      expect(violations, violations.join("\n")).toEqual([]);
    });
  });
});
