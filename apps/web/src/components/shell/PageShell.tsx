/**
 * Why: frame for non-sheet pages (hub, wiki, tools, wizard): the shared top bar above the page content.
 * Use in: App routes.
 */
import type { ReactNode } from "react";
import { AppTopBar } from "./AppTopBar";

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <>
      <AppTopBar />
      <main>{children}</main>
    </>
  );
}
