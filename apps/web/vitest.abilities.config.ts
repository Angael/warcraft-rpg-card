/**
 * Why: the tests of every ability in the handbook (about ten thousand checks), kept out of `pnpm test` and of CI
 * because they take about a minute. Run `pnpm test:abilities` after a change to grants, uses, charges or the engine.
 */
import { defineConfig, mergeConfig } from "vitest/config";
import viteConfig from "./vite.config.ts";

export default mergeConfig(
  viteConfig,
  defineConfig({
    test: {
      include: ["src/test/abilities/*.every.ts"],
      pool: "threads",
      // The grants are taken out of the handbook one by one, so files must not share it.
      isolate: true,
      testTimeout: 20_000,
    },
  }),
);
