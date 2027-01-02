/**
 * Why: run whole-app flows (routes, store, localStorage saves, API calls) in vitest instead of a browser.
 * Use in: `*.flow.test.tsx` files with `// @vitest-environment happy-dom`.
 * Keep out: anything that needs layout, CSS, scrolling or real pointer drags; that stays in `e2e`.
 */
import { cleanup, configure, render } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, expect, vi } from "vitest";

const SAVE_KEY = "wow-rpg-character";

/** Gets the path (`/api/characters/sali`) and the request options. */
type ApiHandler = (path: string, init?: RequestInit) => Response | undefined;

let api: ApiHandler = () => undefined;
let unexpected: unknown[] = [];

/** Answers requests before the signed-out default does. Return undefined to fall through. */
export const mockApi = (handler: ApiHandler) => {
  api = handler;
};

export const seedSave = (save: unknown) =>
  localStorage.setItem(SAVE_KEY, JSON.stringify(save));

export const readSave = () =>
  JSON.parse(localStorage.getItem(SAVE_KEY) ?? "null");

let width = 1400;
/** 1400 is the default; call before `openApp`. */
export const setViewportWidth = (value: number) => {
  width = value;
};

/**
 * Opens the app at `path` like a fresh page load: app modules (stores, session) start over and both
 * localStorage and sessionStorage are kept. Call it again to go to another URL or to reload.
 */
export async function openApp(path: string) {
  cleanup();
  document.body.replaceChildren();
  window.history.replaceState(null, "", path);
  vi.resetModules();
  const { default: App } = await import("@/App");
  render(<App />);
  return userEvent.setup({ delay: null });
}

/**
 * What is under the stub of a test. A delayed save may still go out after its test has ended: with the real `fetch` it
 * would reach for the network, and its error would fail whichever test runs next.
 */
const noNetwork = () => {
  globalThis.fetch = async () => new Response(null, { status: 204 });
};
noNetwork();

beforeEach(() => {
  noNetwork();
  localStorage.clear();
  sessionStorage.clear();
  api = () => undefined;
  unexpected = [];
  width = 1400;
  // First render of a route imports its lazy chunk.
  configure({ asyncUtilTimeout: 8_000 });
  vi.stubGlobal("matchMedia", (query: string) => {
    const min = /min-width:\s*([\d.]+)px/.exec(query);
    const max = /max-width:\s*([\d.]+)px/.exec(query);
    const matches =
      Boolean(min || max) &&
      (!min || width >= Number(min[1])) &&
      (!max || width <= Number(max[1]));
    return Object.assign(new EventTarget(), {
      matches,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
    });
  });
  vi.stubGlobal(
    "fetch",
    async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = new URL(
        input instanceof Request ? input.url : String(input),
        window.location.href,
      );
      const answer = api(url.pathname, init);
      if (answer) return answer;
      if (url.pathname === "/api/auth/me") return Response.json({ user: null });
      return new Response(null, { status: 204 });
    },
  );
  vi.spyOn(console, "log").mockImplementation(() => {});
  vi.spyOn(console, "error").mockImplementation((...args) => {
    unexpected.push(args);
  });
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  expect(unexpected, "console errors").toEqual([]);
});
