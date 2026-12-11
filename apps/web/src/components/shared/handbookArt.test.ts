import { existsSync } from "node:fs";
import path from "node:path";
import { CHARACTER_IDENTITIES, isClassPathId } from "@/types/enums";
import { describe, expect, it } from "vitest";
import { loadContent } from "../../../../../packages/handbook/scripts/load-content.ts";
import {
  CLASS_IDS,
  HERO_ART,
  INGREDIENT_ICONS,
  RACE_ART,
  SECTION_ART,
  classArt,
  classEmblem,
  identityArt,
  pathArt,
} from "./handbookArt";

const publicDir = path.resolve(import.meta.dirname, "../../../public");
const missing = (srcs: string[]) =>
  srcs.filter((src) => !existsSync(path.join(publicDir, src)));

describe("home page art", () => {
  it("points every picture at a file in public/", () => {
    expect(
      missing([
        ...CLASS_IDS.flatMap((id) => [classArt(id), classEmblem(id)]),
        ...Object.keys(CHARACTER_IDENTITIES)
          .filter(isClassPathId)
          .map((id) => pathArt(id) ?? id),
        ...Object.values(RACE_ART).map((r) => r.src),
        ...HERO_ART,
        ...Object.values(SECTION_ART),
        ...INGREDIENT_ICONS,
        ...Object.keys(CHARACTER_IDENTITIES)
          .filter((id) => id.startsWith("origin:"))
          .map((id) => {
            const race = `race:${id.split(":")[1]}`;
            return identityArt(race, id, "class:mag").origin ?? id;
          }),
      ]),
    ).toEqual([]);
  });

  it("links races and classes to existing handbook entries", () => {
    const ids = new Set(loadContent().entries.map((entry) => entry.id));
    const wanted = [
      ...Object.values(RACE_ART).map((r) => r.entryId),
      ...CLASS_IDS,
    ];
    expect(wanted.filter((id) => !ids.has(id))).toEqual([]);
  });
});
