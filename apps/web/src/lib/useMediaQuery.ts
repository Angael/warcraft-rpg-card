/**
 * Why: Mantine's useMediaQuery reports `undefined`/false on the first render and only corrects itself in an
 * effect, so layout that depends on it (mobile tab bar, resource strip) flickers off on every remount.
 * This reads matchMedia synchronously via useSyncExternalStore, so the first render is already correct.
 * Use in: any component choosing layout by viewport. Prefer CSS media queries when markup can stay the same.
 */
import { useCallback, useSyncExternalStore } from "react";

export function useMediaQuery(query: string): boolean {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const mql = window.matchMedia(query);
      mql.addEventListener("change", onChange);
      return () => mql.removeEventListener("change", onChange);
    },
    [query],
  );
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  );
}
