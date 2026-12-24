/**
 * Why: short ids people can read aloud and type into a URL (campaign ids, invite codes): lowercase letters and
 * digits without look-alikes (0/o, 1/l/i), crypto random, no modulo bias (rejection sampling).
 * Use in: campaignDb.ts for new campaign ids and invite codes. Old ids (base64url) stay valid everywhere.
 * Keep out: ids that only code sees (sessions, NPCs), which can stay base64url.
 */
import { randomBytes } from "node:crypto";

export const FRIENDLY_ALPHABET = "23456789abcdefghjkmnpqrstuvwxyz";

/** `length` characters from FRIENDLY_ALPHABET, each uniform: bytes at or over the last full multiple are dropped. */
export const friendlyId = (length: number): string => {
  const size = FRIENDLY_ALPHABET.length;
  const limit = 256 - (256 % size);
  let id = "";
  while (id.length < length) {
    for (const byte of randomBytes(length * 2)) {
      if (byte >= limit) continue;
      id += FRIENDLY_ALPHABET[byte % size];
      if (id.length === length) break;
    }
  }
  return id;
};

/** A friendlyId that `taken` says is free; retries on the (very rare) collision. */
export const uniqueFriendlyId = (
  length: number,
  taken: (id: string) => boolean,
): string => {
  for (let attempt = 0; attempt < 20; attempt++) {
    const id = friendlyId(length);
    if (!taken(id)) return id;
  }
  throw new Error("no free id");
};
