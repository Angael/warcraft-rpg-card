/**
 * Why: one-off migration of the old cloud export into SQLite, either into a local DB file or into a deployed
 * server through POST /api/admin/import (needs IMPORT_TOKEN set on the server and in this shell).
 * Use:
 *   bun scripts/seed.ts <export-dir>                         # local, DATABASE_PATH or ./data/wrpg.sqlite
 *   IMPORT_TOKEN=... bun scripts/seed.ts <export-dir> https://wrpg.example.com   # remote
 * The export contains emails; it lives outside the repo and must never be committed.
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { openDb } from "../src/db.ts";
import { importLegacyExport } from "../src/legacyImport.ts";

const [dir, remote] = process.argv.slice(2);
if (!dir) {
  console.error("usage: bun scripts/seed.ts <export-dir> [https://server]");
  process.exit(1);
}
const users = JSON.parse(readFileSync(join(dir, "users.json"), "utf8"));
const characters = JSON.parse(
  readFileSync(join(dir, "characters.json"), "utf8"),
);

if (remote) {
  const token = process.env.IMPORT_TOKEN;
  if (!token)
    throw new Error("IMPORT_TOKEN env is required for a remote import");
  const res = await fetch(new URL("/api/admin/import", remote), {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ users, characters }),
  });
  console.log(res.status, await res.text());
} else {
  const db = openDb(process.env.DATABASE_PATH ?? "./data/wrpg.sqlite");
  console.log(importLegacyExport(db, users, characters));
}
