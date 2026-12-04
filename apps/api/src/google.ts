/**
 * Why: server-side Google sign-in (OpenID Connect implicit flow with `response_mode=form_post`): build the
 * Google URL with a signed state (nonce + return path), then verify the ID token Google posts back
 * (JWKS signature, issuer, audience = our client id, verified email, nonce = state).
 * Use in: /api/auth/google/start and /api/auth/google/callback only. No client secret is needed.
 */
import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { createRemoteJWKSet, jwtVerify } from "jose";

export interface GoogleIdentity {
  sub: string;
  email: string;
  name: string | null;
  picture: string | null;
  nonce: string | null;
}

export type VerifyGoogleToken = (idToken: string) => Promise<GoogleIdentity>;

const JWKS = createRemoteJWKSet(
  new URL("https://www.googleapis.com/oauth2/v3/certs"),
);

export function googleVerifier(clientId: string): VerifyGoogleToken {
  return async (idToken) => {
    const { payload } = await jwtVerify(idToken, JWKS, {
      issuer: ["https://accounts.google.com", "accounts.google.com"],
      audience: clientId,
    });
    if (typeof payload.email !== "string" || payload.email_verified !== true) {
      throw new Error("Google account has no verified email");
    }
    return {
      sub: String(payload.sub),
      email: payload.email,
      name: typeof payload.name === "string" ? payload.name : null,
      picture: typeof payload.picture === "string" ? payload.picture : null,
      nonce: typeof payload.nonce === "string" ? payload.nonce : null,
    };
  };
}

// In-memory key: a restart only invalidates sign-ins that are mid-flight (10 min window).
const STATE_KEY = randomBytes(32);
const STATE_TTL_MS = 10 * 60 * 1000;

const sign = (body: string) =>
  createHmac("sha256", STATE_KEY).update(body).digest("base64url");

/** Signed, expiring state carrying the return path; its full value doubles as the OIDC nonce. */
export function createState(returnTo: string): string {
  const body = Buffer.from(
    JSON.stringify({
      r: returnTo,
      e: Date.now() + STATE_TTL_MS,
      n: randomBytes(12).toString("base64url"),
    }),
  ).toString("base64url");
  return `${body}.${sign(body)}`;
}

/** Return path from a valid state, or null when forged/expired. */
export function readState(state: string): string | null {
  const [body, sig] = state.split(".");
  if (!body || !sig) return null;
  const expected = Buffer.from(sign(body));
  const given = Buffer.from(sig);
  if (expected.length !== given.length || !timingSafeEqual(expected, given))
    return null;
  const { r, e } = JSON.parse(Buffer.from(body, "base64url").toString()) as {
    r: string;
    e: number;
  };
  return e > Date.now() ? r : null;
}

export function googleAuthUrl(
  clientId: string,
  redirectUri: string,
  state: string,
): string {
  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: redirectUri,
    response_type: "id_token",
    response_mode: "form_post",
    scope: "openid email profile",
    nonce: state,
    state,
    prompt: "select_account",
  });
  return `https://accounts.google.com/o/oauth2/v2/auth?${params}`;
}
