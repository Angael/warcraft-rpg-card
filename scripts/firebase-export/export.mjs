/**
 * Why: one-off dump of every character (and its owner) from Firestore,
 * to migrate off Firebase onto an own SQL backend.
 * Use: GOOGLE_APPLICATION_CREDENTIALS=./service-account.json node export.mjs
 * Output: out/characters.json, out/users.json, out/characters/<uid>/<slug>.json
 */
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { applicationDefault, initializeApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { Timestamp, getFirestore } from "firebase-admin/firestore";

const OUT = new URL("./out/", import.meta.url).pathname;

initializeApp({ credential: applicationDefault() });
const db = getFirestore();

/** Firestore Timestamps/refs → plain JSON. */
const plain = (v) => {
  if (v instanceof Timestamp) return v.toDate().toISOString();
  if (Array.isArray(v)) return v.map(plain);
  if (v && typeof v === "object") {
    if (typeof v.path === "string" && typeof v.firestore === "object")
      return v.path;
    return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, plain(x)]));
  }
  return v;
};

// Path: characters/{uid}/chars/{slug}. Parent docs may not exist, so use a
// collection group query instead of listing `characters`.
const snap = await db.collectionGroup("chars").get();
const characters = snap.docs
  .filter((d) => d.ref.parent.parent?.parent.id === "characters")
  .map((d) => ({
    uid: d.ref.parent.parent.id,
    slug: d.id,
    updateTime: d.updateTime.toDate().toISOString(),
    data: plain(d.data()),
  }));

// Owners (for mapping to Google login by email/sub in the new backend).
const users = [];
let pageToken;
do {
  const page = await getAuth().listUsers(1000, pageToken);
  for (const u of page.users) {
    users.push({
      uid: u.uid,
      email: u.email ?? null,
      displayName: u.displayName ?? null,
      photoURL: u.photoURL ?? null,
      googleSub:
        u.providerData.find((p) => p.providerId === "google.com")?.uid ?? null,
      createdAt: u.metadata.creationTime,
      lastSignInAt: u.metadata.lastSignInTime,
    });
  }
  pageToken = page.pageToken;
} while (pageToken);

await mkdir(OUT, { recursive: true });
await writeFile(
  join(OUT, "characters.json"),
  JSON.stringify(characters, null, 2),
);
await writeFile(join(OUT, "users.json"), JSON.stringify(users, null, 2));
for (const c of characters) {
  const dir = join(OUT, "characters", c.uid);
  await mkdir(dir, { recursive: true });
  await writeFile(join(dir, `${c.slug}.json`), JSON.stringify(c.data, null, 2));
}

const owners = new Set(characters.map((c) => c.uid));
console.log(
  `Exported ${characters.length} characters from ${owners.size} users ` +
    `(${users.length} auth users total) → ${OUT}`,
);
