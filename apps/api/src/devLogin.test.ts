import { expect, test } from "bun:test";
import { createApp } from "./app.ts";
import { openDb } from "./db.ts";
import { devEmail } from "./devLogin.ts";

const make = (devLogin: boolean) =>
  createApp({
    db: openDb(":memory:"),
    filesDir: "unused",
    googleClientId: "client",
    verifyGoogleToken: () => Promise.reject(new Error("unused")),
    secureCookies: false,
    adminEmails: [devEmail("Admin")],
    devLogin,
  });

const signIn = (app: ReturnType<typeof make>, name: string, back = "/info") =>
  app.request("/api/auth/dev", {
    method: "POST",
    body: new URLSearchParams({ name, return: back }),
  });

test("the sign-in button leads to the development page, which opens a session", async () => {
  const app = make(true);
  const start = await app.request("/api/auth/google/start?return=/info");
  expect(start.headers.get("location")).toBe("/api/auth/dev?return=%2Finfo");
  expect(
    await (await app.request("/api/auth/dev?return=/info")).text(),
  ).toContain('value="/info"');

  const me = async (name: string) => {
    const res = await signIn(app, name);
    expect(res.status).toBe(303);
    expect(res.headers.get("location")).toBe("/info");
    const cookie = (res.headers.get("set-cookie") ?? "").split(";")[0];
    const body = await app.request("/api/auth/me", { headers: { cookie } });
    return ((await body.json()) as { user: Record<string, unknown> }).user;
  };
  expect(await me("Admin")).toMatchObject({ name: "Admin", isAdmin: true });
  const player = await me("Łucja Żak");
  expect(player).toMatchObject({
    email: "lucja-zak@dev.local",
    isAdmin: false,
  });
  expect((await me("Łucja Żak")).id).toBe(player.id);
});

test("it never redirects to another site", async () => {
  const res = await signIn(make(true), "MG", "//evil.example");
  expect(res.headers.get("location")).toBe("/");
});

test("without devLogin the route does not exist", async () => {
  const app = make(false);
  expect((await app.request("/api/auth/dev")).status).toBe(404);
  expect((await signIn(app, "Admin")).status).toBe(404);
});

test("without --dev the server refuses to start with no GOOGLE_CLIENT_ID", async () => {
  const server = Bun.spawn(["bun", `${import.meta.dir}/server.ts`], {
    env: {
      ...process.env,
      GOOGLE_CLIENT_ID: "",
      DATABASE_PATH: ":memory:",
      PORT: "0",
    },
    stderr: "pipe",
  });
  expect(await server.exited).not.toBe(0);
  expect(await new Response(server.stderr).text()).toContain(
    "GOOGLE_CLIENT_ID is required",
  );
});
