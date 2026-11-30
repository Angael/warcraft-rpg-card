import path from "node:path";
import type { StorybookConfig } from "@storybook/react-vite";

const webSrc = path.resolve(import.meta.dirname, "../../web/src");

const config: StorybookConfig = {
  framework: "@storybook/react-vite",
  // Stories live next to the components in apps/web; this package only hosts Storybook itself.
  stories: ["../../web/src/**/*.stories.tsx"],
  // The app's public assets (handbook illustrations, alchemy icons) under the same root-relative URLs.
  staticDirs: ["../../web/public"],
  viteFinal: async (cfg) => {
    cfg.resolve ??= {};
    cfg.resolve.alias = { ...(cfg.resolve.alias as object), "@": webSrc };
    return cfg;
  },
};

export default config;
