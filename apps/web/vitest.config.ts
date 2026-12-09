/**
 * Why: three projects, because importing the handbook and the engine costs more than most tests.
 * - `unit`: plain tests. Files in one worker share loaded modules (`isolate: false`), so the handbook is
 *   evaluated once per worker and not once per file.
 * - `isolated`: files that mock modules or globals, or need a DOM. They would leak into other files.
 * - `flow`: whole-app tests. They share a worker's React and other packages; `openApp` (src/test/renderApp.tsx) starts
 *   the app's own modules over on every call, so no app state is shared.
 * A file is sorted by its name and text, so a new test needs no setup.
 */
import { globSync, readFileSync } from "node:fs";
import { configDefaults, defineConfig, mergeConfig } from "vitest/config";
import viteConfig from "./vite.config.ts";

const NEEDS_ISOLATION =
  /@vitest-environment|\bvi\s*\.\s*(?:mock|doMock|stubGlobal|stubEnv|spyOn|resetModules|useFakeTimers)\b/;

const FLOWS = "src/**/*.flow.test.tsx";

const isolated = globSync("src/**/*.test.{ts,tsx}", {
  cwd: import.meta.dirname,
}).filter((file) =>
  NEEDS_ISOLATION.test(readFileSync(new URL(file, import.meta.url), "utf8")),
);

export default mergeConfig(
  viteConfig,
  defineConfig({
    test: {
      pool: "threads",
      // Some tests render the whole app or every ability; 5s is too tight when all cores are busy.
      testTimeout: 20_000,
      projects: [
        {
          extends: true,
          test: {
            name: "unit",
            include: ["src/**/*.test.{ts,tsx}"],
            exclude: [...configDefaults.exclude, ...isolated],
            isolate: false,
          },
        },
        {
          extends: true,
          test: {
            name: "isolated",
            include: isolated,
            exclude: [...configDefaults.exclude, FLOWS],
          },
        },
        {
          extends: true,
          test: {
            name: "flow",
            include: [FLOWS],
            environment: "happy-dom",
            isolate: false,
          },
        },
      ],
    },
  }),
);
