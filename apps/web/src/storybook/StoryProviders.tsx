/**
 * Why: providers every story needs (legacy Mantine theme + styles, router, app global CSS), so stories can
 * render real app components. Imported by apps/storybook/.storybook/preview.tsx.
 * Drop MantineProvider here once no component uses Mantine.
 */
import "@mantine/core/styles.layer.css";
import "@mantine/notifications/styles.layer.css";
import "@/index.css";
import { MantineProvider } from "@mantine/core";
import type { ReactNode } from "react";
import { MemoryRouter } from "react-router";
import { theme } from "../theme/mantineTheme";

export function StoryProviders({ children }: { children: ReactNode }) {
  return (
    <MantineProvider theme={theme}>
      <MemoryRouter>{children}</MemoryRouter>
    </MantineProvider>
  );
}
