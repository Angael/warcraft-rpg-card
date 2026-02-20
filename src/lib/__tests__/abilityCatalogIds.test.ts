import { ABILITY_SCHOOLS_BY_ID } from "@/data/abilities/classes/schools";
import { ALL_CLASS_TALENT_ABILITIES } from "@/data/abilities/classes/talents";
import { ALL_PATH_ABILITIES } from "@/data/abilities/paths";
import { RACE_ABILITY_BOOK_BY_ID } from "@/data/abilities/races/raceAbilityBook";
import { ABILITY_REGISTRY_BY_ID } from "@/lib/abilityCatalog";
import {
  isAbilitySchoolId,
  isClassId,
  isClassPathId,
  isRaceId,
} from "@/types/enums";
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

  describe("path abilities", () => {
    it("every ID starts with path: prefix", () => {
      const violations: string[] = [];
      for (const collection of ALL_PATH_ABILITIES) {
        for (const ability of Object.values(collection)) {
          if (!ability.id.startsWith("path:")) {
            violations.push(`${ability.id} — missing path: prefix`);
          }
        }
      }
      expect(violations, violations.join("\n")).toEqual([]);
    });

    it("every ID references a valid class ID", () => {
      const violations: string[] = [];
      for (const collection of ALL_PATH_ABILITIES) {
        for (const ability of Object.values(collection)) {
          const parts = ability.id.split(":");
          if (parts.length < 4) {
            violations.push(`${ability.id} — too few segments`);
            continue;
          }
          if (!isClassId(parts[1])) {
            violations.push(
              `${ability.id} — "${parts[1]}" is not a valid ClassId`,
            );
          }
        }
      }
      expect(violations, violations.join("\n")).toEqual([]);
    });

    it("every ID references a valid class path ID", () => {
      const violations: string[] = [];
      for (const collection of ALL_PATH_ABILITIES) {
        for (const ability of Object.values(collection)) {
          const parts = ability.id.split(":");
          if (parts.length < 4) {
            violations.push(`${ability.id} — too few segments`);
            continue;
          }
          const classPathId = `${parts[1]}_${parts[2]}`;
          if (!isClassPathId(classPathId)) {
            violations.push(
              `${ability.id} — "${classPathId}" is not a valid ClassPathId`,
            );
          }
        }
      }
      expect(violations, violations.join("\n")).toEqual([]);
    });

    it("every ID has exactly 4 colon-separated segments", () => {
      const violations: string[] = [];
      for (const collection of ALL_PATH_ABILITIES) {
        for (const ability of Object.values(collection)) {
          const segments = ability.id.split(":");
          if (segments.length !== 4) {
            violations.push(
              `${ability.id} — has ${segments.length} segments, expected 4`,
            );
          }
        }
      }
      expect(violations, violations.join("\n")).toEqual([]);
    });
  });

  describe("class talent abilities", () => {
    it("every ID starts with class:talent: prefix", () => {
      const violations: string[] = [];
      for (const collection of ALL_CLASS_TALENT_ABILITIES) {
        for (const ability of Object.values(collection)) {
          if (!ability.id.startsWith("class:talent:")) {
            violations.push(`${ability.id} — missing class:talent: prefix`);
          }
        }
      }
      expect(violations, violations.join("\n")).toEqual([]);
    });

    it("every ID references a valid class ID", () => {
      const violations: string[] = [];
      for (const collection of ALL_CLASS_TALENT_ABILITIES) {
        for (const ability of Object.values(collection)) {
          const parts = ability.id.split(":");
          if (parts.length < 4) {
            violations.push(`${ability.id} — too few segments`);
            continue;
          }
          if (parts[1] !== "talent") {
            violations.push(`${ability.id} — segment[1] must equal "talent"`);
            continue;
          }
          if (!isClassId(parts[2])) {
            violations.push(
              `${ability.id} — "${parts[2]}" is not a valid ClassId`,
            );
          }
        }
      }
      expect(violations, violations.join("\n")).toEqual([]);
    });

    it("every ID has exactly 4 colon-separated segments", () => {
      const violations: string[] = [];
      for (const collection of ALL_CLASS_TALENT_ABILITIES) {
        for (const ability of Object.values(collection)) {
          const segments = ability.id.split(":");
          if (segments.length !== 4) {
            violations.push(
              `${ability.id} — has ${segments.length} segments, expected 4`,
            );
          }
        }
      }
      expect(violations, violations.join("\n")).toEqual([]);
    });
  });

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
