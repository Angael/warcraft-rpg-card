/** Covers the v7 upgrade and recovery of valid battle state from a partially malformed save. */
import { createDefaultCharacter } from "@/types/character";
import { EMPTY_COMBAT } from "@wrpg/campaign";
import { expect, it } from "vitest";
import { parseStoredCharacter, parseStoredCharacterAsync } from "../persist";
import { SAVE_V7_VERSION, SAVE_VERSION, toSave } from "../saveV2";
import { migrateV7ToV8 } from "./v7ToV8";

const { battle: _battle, ...current } = toSave(createDefaultCharacter());
const v7 = { ...current, schemaVersion: SAVE_V7_VERSION };

it("adds an independent empty battle while preserving the original v7 fields", async () => {
  const { save } = migrateV7ToV8(v7);
  expect(save).toEqual({
    ...v7,
    schemaVersion: SAVE_VERSION,
    battle: EMPTY_COMBAT,
  });
  expect(save.battle.active).not.toBe(EMPTY_COMBAT.active);
  expect(v7).not.toHaveProperty("battle");
  expect(migrateV7ToV8(save).save).toBe(save);
  await expect(
    parseStoredCharacterAsync({ character: v7 }),
  ).resolves.toMatchObject({
    battle: EMPTY_COMBAT,
  });
});

it("keeps valid battle fields and discards malformed entries and costs", () => {
  const active = { entryId: "ability:orez:stan_bitewny" };
  const character = parseStoredCharacter({
    ...current,
    battle: {
      active: [null, { entryId: 3 }, { ...active, turnsLeft: "2" }],
      counters: { valid: 2, bad: "3" },
      fired: null,
      turn: [
        null,
        {
          id: "use-1",
          key: "action:atak",
          facts: { kind: "basicAttack", actionId: "action:atak" },
          paid: { values: { energy: 3, stamina: "2", unknown: 6 } },
          outcome: ["hit", "invalid"],
        },
      ],
    },
  });
  expect(character?.battle).toMatchObject({
    active: [active],
    counters: { valid: 2 },
    fired: {},
    turn: [
      {
        id: "use-1",
        paid: { values: { energy: 3 }, counters: {} },
        outcome: ["hit"],
      },
    ],
  });
  expect(character?.battle.active[0]).not.toHaveProperty("turnsLeft");
  expect(character?.battle.turn[0]?.paid.values).toEqual({ energy: 3 });
});
