// @vitest-environment happy-dom
import { join } from "node:path";
import { testLegacySaves } from "@/test/legacySaveFlow";

testLegacySaves(
  join(import.meta.dirname, "../character/__fixtures__/v1-saves"),
);
