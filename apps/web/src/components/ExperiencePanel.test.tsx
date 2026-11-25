/**
 * Why: Guard XP display rounding without losing character or calculation precision.
 * Use in: ExperiencePanel regression tests rendered without browser dependencies.
 */

import { calculateLevelUps } from "@/lib/calculations";
import { createDefaultCharacter } from "@/types/character";
import { MantineProvider } from "@mantine/core";
import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ExperiencePanel } from "./ExperiencePanel";

const state = {
  character: createDefaultCharacter(),
  getCharacteristicTotal: () => 10,
  replaceCharacter: vi.fn(),
};
const progress = vi.fn();

vi.mock("@/store/characterStore", () => ({
  useCharacterStore: (selector: (value: typeof state) => unknown) =>
    selector(state),
}));
vi.mock("@/components/SkillPointsPanel", () => ({
  SkillPointsPanel: () => null,
}));
vi.mock("@mantine/core", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@mantine/core")>()),
  Progress: ({ value }: { value: number }) => {
    progress(value);
    return null;
  },
}));

function renderPanel() {
  return renderToStaticMarkup(
    <MantineProvider>
      <ExperiencePanel />
    </MantineProvider>,
  );
}

describe("current XP display", () => {
  beforeEach(() => {
    state.character = createDefaultCharacter();
    vi.clearAllMocks();
  });

  it.each([
    [0, "0"],
    [42, "42"],
    [42.5, "42.5"],
    [42.12, "42.12"],
    [42.123456789, "42.12"],
    [42.129, "42.13"],
    [42.999, "43"],
    [0.1 + 0.2, "0.3"],
  ])("renders %s as %s without trailing zeroes", (xp, expected) => {
    state.character.experience.currentXP = xp;
    expect(renderPanel()).toContain(`>${expected} / 75 PD<`);
  });

  it("preserves full precision for storage, progress and level-up calculations", () => {
    const xp = 74.999;
    state.character.experience.currentXP = xp;
    const before = JSON.stringify(state.character);

    expect(renderPanel()).toContain(">75 / 75 PD<");
    expect(state.character.experience.currentXP).toBe(xp);
    expect(JSON.stringify(state.character)).toBe(before);
    expect(state.replaceCharacter).not.toHaveBeenCalled();
    expect(progress).toHaveBeenCalledWith((xp / 75) * 100);
    expect(
      calculateLevelUps(1, state.character.experience.currentXP, 0),
    ).toEqual({
      newLevel: 1,
      remainingXP: xp,
    });
    expect(
      calculateLevelUps(1, state.character.experience.currentXP, 0.1),
    ).toEqual({
      newLevel: 2,
      remainingXP: xp + 0.1 - 75,
    });
  });
});
