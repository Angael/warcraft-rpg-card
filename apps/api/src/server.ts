/**
 * Why: process entrypoint: read env, open the SQLite file and serve the Hono app with Bun.
 * With `--dev` (`pnpm dev`) every variable is optional: without GOOGLE_CLIENT_ID you sign in by picking a name
 * (devLogin.ts), MCP gets a fixed key, and the server listens only on this machine.
 * Use in: `pnpm dev:api`, and compiled into the single binary of the Docker image.
 */
import { dirname, join } from "node:path";
import { MAX_VIDEO_BYTES } from "@wrpg/campaign";
import { createApp } from "./app.ts";
import { openDb } from "./db.ts";
import { DEV_ADMIN, DEV_MCP_KEY, devEmail } from "./devLogin.ts";
import { googleVerifier } from "./google.ts";
import { mcpConfig } from "./mcp/access";
import { scheduleUnusedFiles } from "./unusedFiles.ts";

const clientId = process.env.GOOGLE_CLIENT_ID;
// A flag of the dev script, never NODE_ENV: `bun build --compile` bakes that in as "development", also in the image.
// A server set up wrong must stop, not let everyone in.
const dev = process.argv.includes("--dev");
const devLogin = !clientId && dev;
if (!clientId && !devLogin) throw new Error("GOOGLE_CLIENT_ID is required");
const port = Number(process.env.PORT ?? 8787);

const databasePath = process.env.DATABASE_PATH ?? "./data/wrpg.sqlite";

const db = openDb(databasePath);
// Beside the database: one volume to mount and back up.
const filesDir = join(dirname(databasePath), "campaign-files");

const app = createApp({
  mcp: mcpConfig(
    devLogin
      ? { ...process.env, MCP_API_KEY: process.env.MCP_API_KEY || DEV_MCP_KEY }
      : process.env,
  ),
  db,
  filesDir,
  googleClientId: clientId ?? "",
  verifyGoogleToken: clientId
    ? googleVerifier(clientId)
    : () => Promise.reject(new Error("Google sign-in is not configured")),
  devLogin,
  secureCookies: !dev,
  publicUrl: process.env.PUBLIC_URL || undefined,
  adminEmails: [
    ...(process.env.ADMIN_EMAILS ?? "").split(",").filter(Boolean),
    ...(devLogin ? [devEmail(DEV_ADMIN)] : []),
  ],
  staticDir: process.env.STATIC_DIR || undefined,
});

// Longer than the pings of the campaign event stream (campaignRoutes.ts), which Bun would else cut off.
// Bodies up to the largest video of the notes (campaignNotesRoutes.ts), which Bun would else cut at 128 MB.
Bun.serve({
  port,
  // The development sign-in asks for no password, so nobody else on the network may reach it.
  hostname: devLogin ? "127.0.0.1" : undefined,
  fetch: app.fetch,
  idleTimeout: 60,
  maxRequestBodySize: MAX_VIDEO_BYTES + 1024 * 1024,
});
scheduleUnusedFiles(db, filesDir);
console.log(
  `listening on :${port}${devLogin ? " (no GOOGLE_CLIENT_ID: development sign-in)" : ""}`,
);
