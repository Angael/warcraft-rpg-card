/**
 * Why: process entrypoint: read env, open the SQLite file and serve the Hono app.
 * Use in: `pnpm --filter @wrpg/api dev|start` and the Docker image.
 */
import { serve } from "@hono/node-server";
import { createApp } from "./app.ts";
import { openDb } from "./db.ts";
import { googleVerifier } from "./google.ts";

const clientId = process.env.GOOGLE_CLIENT_ID;
if (!clientId) throw new Error("GOOGLE_CLIENT_ID is required");
const port = Number(process.env.PORT ?? 8787);

const app = createApp({
  db: openDb(process.env.DATABASE_PATH ?? "./data/wrpg.sqlite"),
  verifyGoogleToken: googleVerifier(clientId),
  secureCookies: process.env.NODE_ENV === "production",
  corsOrigin: process.env.CORS_ORIGIN || undefined,
});

serve({ fetch: app.fetch, port }, () =>
  console.log(`api listening on :${port}`),
);
