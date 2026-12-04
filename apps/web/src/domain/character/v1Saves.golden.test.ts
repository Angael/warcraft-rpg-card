/**
 * Safety net for #35 (derive the character at runtime).
 *
 * Loads the three real v1 saves through today's load path (normalise +
 * reconcile + recalculate) and snapshots the whole derived character plus
 * the values the UI computes on top of it (skill ranks/chances, PU pools).
 * Every engine PR on #35 must keep this snapshot unchanged, except for
 * differences listed in INTENDED_DIFFERENCES below.
 */
import {
  calculateSkillChance,
  getCharacteristicTotal,
} from "@/lib/calculations";
import {
  calculateComputedPUSpending,
  calculatePuPools,
} from "@/lib/puSpending";
import {
  SKILL_REFERENCES,
  getSkillBonusForRank,
  getSkillRankByKey,
} from "@/lib/skillReferenceData";
import type { Character } from "@/types/character";
import { describe, expect, it } from "vitest";
import dalinar from "./__fixtures__/v1-saves/dalinar.json";
import sali from "./__fixtures__/v1-saves/sali.json";
import zhaara from "./__fixtures__/v1-saves/zhaara.json";
import { getMinGrantedSkillRank, parseStoredCharacter } from "./persistence";

/**
 * Intended differences from the snapshot, one entry per change, each with a
 * comment saying why. Paths are dot-separated and removed from the snapshot
 * before comparing. Empty while the old code is the reference.
 */
// New field (Zandalari Loa pick); none of these saves has one, so it is {}.
const RACE_CHOICES = "character.raceCreationChoices";
const INTENDED_DIFFERENCES: Record<string, string[]> = {
  dalinar: [RACE_CHOICES],
  sali: [RACE_CHOICES],
  zhaara: [RACE_CHOICES],
};

const SAVES = { dalinar, sali, zhaara } as const;

const omitPath = (value: unknown, path: string[]): void => {
  const [head, ...rest] = path;
  if (!head || !value || typeof value !== "object") return;
  const record = value as Record<string, unknown>;
  if (rest.length === 0) delete record[head];
  else omitPath(record[head], rest);
};

// Mirrors the skill rank/chance logic in the sheet, battle view and store.
const deriveSkills = (character: Character) =>
  Object.fromEntries(
    SKILL_REFERENCES.map((reference) => {
      const rank = Math.max(
        getSkillRankByKey(character.skills, reference.key),
        getMinGrantedSkillRank(character.grantLedger, reference.key),
      );
      const bonus =
        getSkillBonusForRank(reference, rank) +
        (character.skillChanceBonusesByKey[reference.key] ?? 0);
      const chances = reference.characteristics.map((characteristic) =>
        calculateSkillChance(
          getCharacteristicTotal(character.characteristics, characteristic),
          reference.category === "battle",
          bonus,
        ),
      );
      return [reference.key, { rank, bonus, chances }];
    }),
  );

describe("v1 saves golden snapshot (#35)", () => {
  for (const [name, save] of Object.entries(SAVES)) {
    it(`derives ${name} unchanged`, () => {
      const character = parseStoredCharacter(save);
      expect(character).not.toBeNull();
      if (!character) return;

      const derived = structuredClone({
        character,
        skills: deriveSkills(character),
        puPools: calculatePuPools(character),
        puSpending: calculateComputedPUSpending(character),
      });
      for (const path of INTENDED_DIFFERENCES[name] ?? []) {
        omitPath(derived, path.split("."));
      }

      expect(derived).toMatchSnapshot();
    });
  }
});
