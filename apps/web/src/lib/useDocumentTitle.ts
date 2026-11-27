/**
 * Why: one place for browser tab titles. `undefined` → bare "Warcraft RPG" (index), otherwise
 * "<page> - Warcraft RPG". Use in route-level components (AppFrame for sheet routes, wiki pages).
 */
import { useEffect } from "react";

export const APP_TITLE = "Warcraft RPG";

export function formatDocumentTitle(page?: string | null): string {
  return page ? `${page} - ${APP_TITLE}` : APP_TITLE;
}

export function useDocumentTitle(page?: string | null, enabled = true) {
  useEffect(() => {
    if (enabled) document.title = formatDocumentTitle(page);
  }, [page, enabled]);
}
