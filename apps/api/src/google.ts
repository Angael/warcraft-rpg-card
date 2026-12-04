/**
 * Why: verify a Google ID token (signature via Google JWKS, issuer, audience = our client id, verified email).
 * Use in: POST /api/auth/google only.
 */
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
