import path from "node:path";
import type { StorybookConfig } from "@storybook/react-vite";

const webSrc = path.resolve(import.meta.dirname, "../../web/src");

const config: StorybookConfig = {
  framework: "@storybook/react-vite",
  // Stories live next to the components in apps/web; this package only hosts Storybook itself.
  stories: ["../src/**/*.stories.tsx", "../../web/src/**/*.stories.tsx"],
  viteFinal: async (cfg) => {
    cfg.resolve ??= {};
    cfg.resolve.alias = { ...(cfg.resolve.alias as object), "@": webSrc };
    return cfg;
  },
};

export default config;
