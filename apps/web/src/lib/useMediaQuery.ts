/**
 * Why: Mantine's useMediaQuery is wrong on first render, so viewport-driven layout flickers; this reads matchMedia synchronously via useSyncExternalStore.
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
