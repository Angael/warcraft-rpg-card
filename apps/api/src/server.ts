/**
 * Why: process entrypoint: read env, open the SQLite file and serve the Hono app with Bun.
 * Use in: `pnpm dev:api`, and compiled into the single binary of the Docker image.
 */
import { dirname, join } from "node:path";
import { createApp } from "./app.ts";
import { openDb } from "./db.ts";
import { googleVerifier } from "./google.ts";

const clientId = process.env.GOOGLE_CLIENT_ID;
if (!clientId) throw new Error("GOOGLE_CLIENT_ID is required");
const port = Number(process.env.PORT ?? 8787);

const databasePath = process.env.DATABASE_PATH ?? "./data/wrpg.sqlite";

const app = createApp({
  db: openDb(databasePath),
  // Beside the database: one volume to mount and back up.
  filesDir: join(dirname(databasePath), "campaign-files"),
  googleClientId: clientId,
  verifyGoogleToken: googleVerifier(clientId),
  secureCookies: process.env.NODE_ENV === "production",
  publicUrl: process.env.PUBLIC_URL || undefined,
  adminEmails: (process.env.ADMIN_EMAILS ?? "").split(",").filter(Boolean),
  staticDir: process.env.STATIC_DIR || undefined,
});

// Longer than the pings of the campaign event stream (campaignRoutes.ts), which Bun would else cut off.
Bun.serve({ port, fetch: app.fetch, idleTimeout: 60 });
console.log(`listening on :${port}`);
