/**
 * Why: what every story needs (router, app global CSS), so stories can render real app components.
 * Imported by apps/storybook/.storybook/preview.tsx.
 */
import "@/index.css";
import type { ReactNode } from "react";
import { MemoryRouter } from "react-router";

export function StoryProviders({ children }: { children: ReactNode }) {
  return <MemoryRouter>{children}</MemoryRouter>;
}
