/**
 * Why: get a Google ID token without any SDK: OpenID Connect implicit flow (`response_type=id_token`) in a popup, handed back by `public/google-callback.html` over a BroadcastChannel; a blocked popup falls back to a full-page redirect picked up by `takeRedirectedGoogleToken`.
 * Use in: useAuthStore only. The API (`POST /api/auth/google`) verifies the token; nothing here is trusted.
 */
const CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID as string | undefined;
const CHANNEL = "wrpg-google-signin";
const REDIRECT_KEY = "wrpg-google-redirect";

/** Cloud saves exist only when a Google client id is configured. */
export const isCloudConfigured = Boolean(CLIENT_ID);

export interface GoogleToken {
  idToken: string;
  nonce: string;
}

function authUrl(nonce: string): string {
  const params = new URLSearchParams({
    client_id: CLIENT_ID ?? "",
    redirect_uri: `${location.origin}/google-callback.html`,
    response_type: "id_token",
    scope: "openid email profile",
    nonce,
    state: nonce,
    prompt: "select_account",
  });
  return `https://accounts.google.com/o/oauth2/v2/auth?${params}`;
}

/** Resolve with an ID token, or null if the user closed the popup / it failed. */
export function requestGoogleIdToken(): Promise<GoogleToken | null> {
  const nonce = crypto.randomUUID();
  const url = authUrl(nonce);
  const popup = window.open(url, "wrpg-google", "popup,width=480,height=640");
  if (!popup) {
    sessionStorage.setItem(REDIRECT_KEY, nonce);
    location.assign(url);
    return new Promise(() => {});
  }
  return new Promise((resolve) => {
    const channel = new BroadcastChannel(CHANNEL);
    const finish = (value: GoogleToken | null) => {
      clearInterval(closedPoll);
      channel.close();
      resolve(value);
    };
    channel.onmessage = (
      event: MessageEvent<{ idToken?: string; state?: string }>,
    ) => {
      const { idToken, state } = event.data ?? {};
      finish(idToken && state === nonce ? { idToken, nonce } : null);
    };
    // COOP on Google's pages can make `popup.closed` read true early; give the message a grace period.
    let closedTicks = 0;
    const closedPoll = setInterval(() => {
      if (popup.closed && ++closedTicks > 3) finish(null);
    }, 500);
  });
}

/** Token left by the redirect fallback (page reloaded through google-callback.html), consumed once. */
export function takeRedirectedGoogleToken(): GoogleToken | null {
  try {
    const nonce = sessionStorage.getItem(REDIRECT_KEY);
    const raw = sessionStorage.getItem(`${REDIRECT_KEY}-result`);
    sessionStorage.removeItem(REDIRECT_KEY);
    sessionStorage.removeItem(`${REDIRECT_KEY}-result`);
    if (!nonce || !raw) return null;
    const { idToken, state } = JSON.parse(raw) as {
      idToken?: string;
      state?: string;
    };
    return idToken && state === nonce ? { idToken, nonce } : null;
  } catch {
    return null;
  }
}
