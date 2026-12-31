/**
 * Why: sign-in without Google for running the app with no configuration (a fresh worktree, a cloud agent):
 * a page that signs you in as any name you pick, so one person can play the GM and several players.
 * Use in: app.ts, only when server.ts runs with `--dev` and no GOOGLE_CLIENT_ID. It checks no password.
 */
import type { Context, Hono } from "hono";
import { html } from "hono/html";

export const DEV_LOGIN_PATH = "/api/auth/dev";
/** The account with the admin panel. */
export const DEV_ADMIN = "Admin";
/** Fixed and public: the server listens only on this machine when it is used. */
export const DEV_MCP_KEY = "local-development-mcp-key-not-a-secret";

const QUICK_NAMES = [DEV_ADMIN, "MG", "Gracz 1", "Gracz 2"];

/** The same name always gives the same account. */
export const devEmail = (name: string): string => {
  const slug = name
    .toLowerCase()
    .replaceAll("ł", "l")
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-|-$/g, "");
  return `${slug || "gracz"}@dev.local`;
};

const page = (returnTo: string) => html`<!doctype html>
<html lang="pl">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Logowanie deweloperskie</title>
    <style>
      body { font: 16px/1.5 system-ui, sans-serif; max-width: 22rem; margin: 15vh auto; padding: 0 1rem; }
      h1 { font-size: 1.4rem; margin: 0; }
      form { display: grid; gap: .5rem; margin-top: 1.25rem; }
      button, input { font: inherit; padding: .6rem .8rem; box-sizing: border-box; width: 100%; }
      button { cursor: pointer; }
    </style>
  </head>
  <body>
    <h1>Logowanie deweloperskie</h1>
    <p>API działa bez GOOGLE_CLIENT_ID. Wybierz konto, dane zostają na tym komputerze.</p>
    <form method="post">
      <input type="hidden" name="return" value="${returnTo}" />
      ${QUICK_NAMES.map((name) => html`<button name="name" value="${name}">${name}</button>`)}
    </form>
    <form method="post">
      <input type="hidden" name="return" value="${returnTo}" />
      <label for="name">Inne konto</label>
      <input id="name" name="name" required maxlength="40" autocomplete="off" />
      <button>Zaloguj</button>
    </form>
  </body>
</html>`;

export function addDevLogin(
  // biome-ignore lint/suspicious/noExplicitAny: works with any variables of the host app
  app: Hono<any>,
  safeReturnPath: (value: string | undefined) => string,
  signIn: (c: Context, identity: { email: string; name: string }) => void,
) {
  app.get(DEV_LOGIN_PATH, (c) =>
    c.html(page(safeReturnPath(c.req.query("return")))),
  );
  app.post(DEV_LOGIN_PATH, async (c) => {
    const form = await c.req.parseBody();
    const name = typeof form.name === "string" ? form.name.trim() : "";
    if (!name) return c.redirect("/?login=failed", 303);
    signIn(c, { email: devEmail(name), name });
    return c.redirect(
      safeReturnPath(typeof form.return === "string" ? form.return : undefined),
      303,
    );
  });
}
