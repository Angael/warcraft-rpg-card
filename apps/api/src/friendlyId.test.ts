import { Database } from "bun:sqlite";
import { expect, test } from "bun:test";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { openDb } from "./db.ts";
import {
  FRIENDLY_ALPHABET,
  friendlyId,
  uniqueFriendlyId,
} from "./friendlyId.ts";
import { table } from "./testTable.ts";

test("friendly ids have the asked length and only unambiguous characters", () => {
  expect(FRIENDLY_ALPHABET).not.toMatch(/[01ilo]/);
  for (let i = 0; i < 200; i++)
    expect(friendlyId(10)).toMatch(/^[23456789abcdefghjkmnpqrstuvwxyz]{10}$/);
  const seen = new Set(
    Array.from({ length: 300 }, () => friendlyId(12)).join(""),
  );
  expect(seen.size).toBe(FRIENDLY_ALPHABET.length);
});

test("a taken id is drawn again", () => {
  let calls = 0;
  expect(uniqueFriendlyId(10, () => ++calls < 3)).toHaveLength(10);
  expect(calls).toBe(3);
  expect(() => uniqueFriendlyId(10, () => true)).toThrow();
});

test("new campaigns get friendly ids and invite codes", async () => {
  const { gm, id, join: joinPath } = await table();
  expect(id).toMatch(/^[23456789a-z]{10}$/);
  expect(joinPath).toMatch(/^campaigns\/invites\/[23456789a-z]{12}$/);
  expect((await gm.request(`campaigns/${id}/invite`, "POST")).status).toBe(200);
  expect((await gm.campaign(id)).inviteCode).toMatch(/^[23456789a-z]{12}$/);
});

test("campaigns with old base64url ids and invite codes are still found", () => {
  const file = join(mkdtempSync(join(tmpdir(), "wrpg-ids-")), "db.sqlite");
  const db = openDb(file);
  const { id: gmId } = db.upsertUser({ email: "gm@x.com", name: "gm" });
  const raw = new Database(file);
  raw.run(
    "INSERT INTO campaigns (id, name, gm_user_id, invite_code, state) VALUES (?, ?, ?, ?, ?)",
    ["Ab-_cd12EF34gh56", "Stara", gmId, "Xy-_old_code1", "{}"],
  );
  raw.close();
  expect(db.campaign("Ab-_cd12EF34gh56")?.name).toBe("Stara");
  expect(db.campaignByInvite("Xy-_old_code1")?.id).toBe("Ab-_cd12EF34gh56");
});
