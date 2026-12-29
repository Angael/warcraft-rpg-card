import { derive } from "@/domain/engine/derive";
import { mapV1Id } from "@/domain/engine/idMap/idMap";
import { legacySaveOf } from "@/domain/save/__fixtures__/legacySave";
import { migratedV1Inputs } from "@/domain/save/migrateV1";
import { migrateV6ToV7 } from "@/domain/save/migrations/v6ToV7";
import { SAVE_V6_VERSION } from "@/domain/save/saveV2";
import { getMinGrantedSkillRank } from "@/domain/save/v1/grantLedgerRanks";
import { parseV1Character } from "@/domain/save/v1/persistence";
/**
 * Safety net for #35 (derive the character at runtime).
 *
 * Loads the three real v1 saves through today's load path (normalise +
 * reconcile + recalculate) and snapshots the whole derived character plus
 * the values the UI computes on top of it (skill ranks/chances, PU pools).
 * Every engine PR on #35 must keep this snapshot unchanged, except for
 * differences listed in INTENDED_DIFFERENCES below.
 */
import { v1SkillKeyFromHandbook } from "@/domain/save/v1/skillKeys";
import type { V1CharacterRecord } from "@/domain/save/v1/types";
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
import { describe, expect, it } from "vitest";
import dalinar from "./__fixtures__/v1-saves/dalinar.json";
import sali from "./__fixtures__/v1-saves/sali.json";
import zhaara from "./__fixtures__/v1-saves/zhaara.json";

/**
 * Intended differences from the snapshot, one entry per change, each with a
 * comment saying why. Paths are dot-separated and removed from the snapshot
 * before comparing. Empty while the old code is the reference.
 */
// Snapshot updated once on purpose: the v1 `hasHelperNote` flag left the
// ability model (a non-empty note is shown; v2 has no flag). Only those lines
// changed; Dalinar's note "5" is still there.
// New field (Zandalari Loa pick); none of these saves has one, so it is {}.
const RACE_CHOICES = "character.raceCreationChoices";
// New v2 save fields (#35 save migrator): explicit modifiers and custom skill
// grants. A v1 record has none; the v1 load path sets them empty and the
// migrator fills them (domain/save/migrateV1.ts).
// `resources.custom` (v10): the player's own resources, always empty in a v1 record.
const V2_FIELDS = [
  "character.modifiers",
  "character.customSkillRanks",
  "character.resources.custom",
];
// In-session v1 ledger bookkeeping only (never saved since v2): the load-time
// reconcile no longer resets a skill's stored rank when it re-applies a path
// pick, so the "rank before this source" it records is the current one.
const PREVIOUS_RANKS =
  "character.grantLedger.skillPreviousRanksBySource.wojownik_wojownik_gladiator_1";
// Snapshot updates (values the old code got wrong; the snapshot was re-recorded):
// - 2026-12-05 `skills["skill:majsterkowanie"].chances`: Majsterkowanie tests AGY only
//   (handbook p.183 "Majsterkowanie [AGY]", wiki skill:majsterkowanie). The old
//   reference listed AGY and INT, so the INT chance (Dalinar 22, Sali 35,
//   Zhaara 44.5) is gone; the AGY chance is unchanged.
// - 2026-12-07 Dalinar's general PU 26 -> 25 (#78): Wojownik's Parada (1) and Gladiator's
//   Parada (2) are different levels, so there is no duplicate to refund.
// Save v3 (abilities by handbook id): the sheet's PU code reads the handbook
// catalog by handbook id, so PU values are computed on the character with its
// ability ids mapped (withHandbookAbilityIds), and the per-ability PU rows
// (`puSpending.details.abilities`: keys, names) are the handbook's now.
// Totals are unchanged.
const HANDBOOK_ABILITY_ROWS = "puSpending.details.abilities";
const INTENDED_DIFFERENCES: Record<string, string[]> = {
  dalinar: [RACE_CHOICES, ...V2_FIELDS, PREVIOUS_RANKS, HANDBOOK_ABILITY_ROWS],
  sali: [RACE_CHOICES, ...V2_FIELDS, HANDBOOK_ABILITY_ROWS],
  zhaara: [RACE_CHOICES, ...V2_FIELDS, HANDBOOK_ABILITY_ROWS],
};

const withHandbookAbilityIds = (
  character: V1CharacterRecord,
): V1CharacterRecord => ({
  ...character,
  abilities: {
    ...character.abilities,
    abilities: character.abilities.abilities.map((ability) =>
      ability.abilityId
        ? {
            ...ability,
            abilityId:
              mapV1Id("abilities", ability.abilityId) ?? ability.abilityId,
          }
        : ability,
    ),
  },
});

const SAVES = { dalinar, sali, zhaara } as const;

const omitPath = (value: unknown, path: string[]): void => {
  const [head, ...rest] = path;
  if (!head || !value || typeof value !== "object") return;
  const record = value as Record<string, unknown>;
  if (rest.length === 0) delete record[head];
  else omitPath(record[head], rest);
};

// Mirrors the skill rank/chance logic in the sheet, battle view and store.
const deriveSkills = (character: V1CharacterRecord) =>
  Object.fromEntries(
    SKILL_REFERENCES.map((reference) => {
      const v1Key = v1SkillKeyFromHandbook(reference.id);
      const rank = Math.max(
        getSkillRankByKey(character.skills, v1Key),
        getMinGrantedSkillRank(character.grantLedger, v1Key),
      );
      const bonus =
        getSkillBonusForRank(reference, rank) +
        (character.skillChanceBonusesByKey[v1Key] ?? 0);
      const chances = reference.characteristics.map((characteristic) =>
        calculateSkillChance(
          getCharacteristicTotal(character.characteristics, characteristic),
          reference.category === "battle",
          bonus,
        ),
      );
      return [v1Key, { rank, bonus, chances }];
    }),
  );

describe("v1 saves golden snapshot (#35)", () => {
  for (const [name, save] of Object.entries(SAVES)) {
    it(`derives ${name} unchanged`, () => {
      const character = parseV1Character(save);
      expect(character).not.toBeNull();
      if (!character) return;

      const { alchemy, equipment } = migrateV6ToV7({
        ...legacySaveOf(character),
        schemaVersion: SAVE_V6_VERSION,
      }).save;
      const sheet = { ...character, alchemy, equipment };
      const priced = { ...withHandbookAbilityIds(sheet), extraPu: [] };
      const engine = derive(migratedV1Inputs(priced).inputs);
      const derived = structuredClone({
        character: sheet,
        skills: deriveSkills(character),
        puPools: calculatePuPools(priced, engine),
        puSpending: calculateComputedPUSpending(priced, engine),
      });
      for (const path of INTENDED_DIFFERENCES[name] ?? []) {
        omitPath(derived, path.split("."));
      }

      expect(derived).toMatchSnapshot();
    });
  }
});
