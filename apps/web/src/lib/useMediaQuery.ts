/**
 * Why: layout that depends on the viewport; matchMedia is read synchronously, so the first render is already right and nothing flickers.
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
