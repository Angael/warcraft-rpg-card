/**
 * Why: notice that a newer build of the app was deployed while this tab stayed open.
 * Use in: components/shell/UpdateBanner.
 * Keep out: UI and reloading.
 */
import { useEffect, useState } from "react";

const POLL_MS = 5 * 60_000;
/** Focus and visibility events come in bursts; ask the server at most this often. */
const MIN_GAP_MS = 60_000;

/**
 * A build is identified by the content-hashed files its index.html loads: no version number to bump, and a
 * redeploy of identical code is not an update. The dev server has no such files, so it never reports one.
 */
const assetUrls = (doc: Document): string[] =>
  [...doc.querySelectorAll("script[src], link[href]")]
    .map((el) => el.getAttribute("src") ?? el.getAttribute("href") ?? "")
    .filter((url) => url.startsWith("/assets/"));

/**
 * Id of the build behind `html` when it differs from the one running in `current`, otherwise null.
 * Vite adds links for lazy chunks to the running page, so only files missing from it count.
 */
export const findNewVersion = (
  html: string,
  current: Document,
): string | null => {
  const deployed = assetUrls(
    new DOMParser().parseFromString(html, "text/html"),
  );
  const running = new Set(assetUrls(current));
  return deployed.some((url) => !running.has(url)) ? deployed.join(" ") : null;
};

/** Id of a newer deployed build, or null. Checks every 5 minutes while visible and on return to the tab. */
export function useNewAppVersion(): string | null {
  const [version, setVersion] = useState<string | null>(null);

  useEffect(() => {
    let lastCheck = Date.now(); // the page has just been loaded
    const abort = new AbortController();

    const check = async () => {
      if (document.hidden || Date.now() - lastCheck < MIN_GAP_MS) return;
      lastCheck = Date.now();
      try {
        const res = await fetch("/", {
          cache: "no-store",
          signal: abort.signal,
        });
        if (res.ok) setVersion(findNewVersion(await res.text(), document));
      } catch {
        // Offline or mid-deploy: the next check tries again.
      }
    };

    const timer = setInterval(check, POLL_MS);
    window.addEventListener("focus", check);
    document.addEventListener("visibilitychange", check);
    return () => {
      abort.abort();
      clearInterval(timer);
      window.removeEventListener("focus", check);
      document.removeEventListener("visibilitychange", check);
    };
  }, []);

  return version;
}
