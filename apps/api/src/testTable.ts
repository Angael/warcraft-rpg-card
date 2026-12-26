/**
 * Why: a campaign with people in it for the API tests: a GM, two players and a stranger, against an in-memory
 * database and a temporary files folder. Use in: the campaign tests.
 */
import { expect } from "bun:test";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join as joinPath } from "node:path";
import type { CampaignAction, CampaignView } from "@wrpg/campaign";
import { createApp } from "./app.ts";
import { openDb } from "./db.ts";

export function make(mcp?: import("./mcp/access").McpConfig) {
  const db = openDb(":memory:");
  const filesDir = mkdtempSync(joinPath(tmpdir(), "wrpg-test-"));
  const app = createApp({
    mcp,
    db,
    filesDir,
    googleClientId: "client",
    verifyGoogleToken: async () => {
      throw new Error("unused");
    },
    secureCookies: false,
    adminEmails: ["admin@x.com"],
  });
  /** A signed-in user with one saved character per slug. */
  const user = async (name: string, ...slugs: string[]) => {
    const { id } = db.upsertUser({ email: `${name}@x.com`, name });
    const headers = { cookie: `wrpg_session=${db.createSession(id)}` };
    const request = (path: string, method = "GET", body?: unknown) =>
      app.request(`/api/${path}`, {
        method,
        headers,
        ...(body === undefined ? {} : { body: JSON.stringify(body) }),
      });
    const save = (slug: string, extra: object = {}, meta: object = {}) =>
      request(`characters/${slug}`, "PUT", {
        character: { name: slug, schemaVersion: 10, ...extra },
        meta: { savedAt: new Date().toISOString(), ...meta },
      });
    for (const slug of slugs) await save(slug);
    const campaign = async (id: string) =>
      (await (await request(`campaigns/${id}`)).json()) as CampaignView;
    const act = (id: string, action: CampaignAction) =>
      request(`campaigns/${id}/actions`, "POST", action);
    return { id, headers, request, save, campaign, act };
  };
  return { app, db, user, filesDir };
}

export async function table() {
  const t = make();
  const gm = await t.user("gm");
  const ala = await t.user("ala", "sali");
  const olek = await t.user("olek", "dalinar");
  const stranger = await t.user("obcy", "x");
  const created = (await (
    await gm.request("campaigns", "POST", { name: " Wyprawa " })
  ).json()) as CampaignView;
  const join = `campaigns/invites/${created.inviteCode}`;
  expect((await ala.request(join, "POST", { slug: "sali" })).status).toBe(200);
  expect((await olek.request(join, "POST", { slug: "dalinar" })).status).toBe(
    200,
  );
  return {
    ...t,
    gm,
    ala,
    olek,
    stranger,
    id: created.id,
    join,
    sali: `character:${ala.id}:sali`,
    dalinar: `character:${olek.id}:dalinar`,
  };
}
