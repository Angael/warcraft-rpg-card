/**
 * Why: process entrypoint: read env, open the SQLite file and serve the Hono app with Bun.
 * Use in: `pnpm dev:api`, and compiled into the single binary of the Docker image.
 */
import { dirname, join } from "node:path";
import { MAX_VIDEO_BYTES } from "@wrpg/campaign";
import { createApp } from "./app.ts";
import { openDb } from "./db.ts";
import { googleVerifier } from "./google.ts";
import { scheduleUnusedFiles } from "./unusedFiles.ts";

const clientId = process.env.GOOGLE_CLIENT_ID;
if (!clientId) throw new Error("GOOGLE_CLIENT_ID is required");
const port = Number(process.env.PORT ?? 8787);

const databasePath = process.env.DATABASE_PATH ?? "./data/wrpg.sqlite";

const db = openDb(databasePath);
// Beside the database: one volume to mount and back up.
const filesDir = join(dirname(databasePath), "campaign-files");

const app = createApp({
  mcp:
    process.env.MCP_API_KEY &&
    process.env.MCP_API_KEY.length >= 32 &&
    process.env.MCP_USER_ID
      ? {
          user: Number(process.env.MCP_USER_ID),
          key: process.env.MCP_API_KEY,
          texts: process.env.MCP_PRIVATE_TEXTS === "true",
        }
      : undefined,
  db,
  filesDir,
  googleClientId: clientId,
  verifyGoogleToken: googleVerifier(clientId),
  secureCookies: process.env.NODE_ENV === "production",
  publicUrl: process.env.PUBLIC_URL || undefined,
  adminEmails: (process.env.ADMIN_EMAILS ?? "").split(",").filter(Boolean),
  staticDir: process.env.STATIC_DIR || undefined,
});

// Longer than the pings of the campaign event stream (campaignRoutes.ts), which Bun would else cut off.
// Bodies up to the largest video of the notes (campaignNotesRoutes.ts), which Bun would else cut at 128 MB.
Bun.serve({
  port,
  fetch: app.fetch,
  idleTimeout: 60,
  maxRequestBodySize: MAX_VIDEO_BYTES + 1024 * 1024,
});
scheduleUnusedFiles(db, filesDir);
console.log(`listening on :${port}`);
