import type { WeatherSpin } from "@wrpg/campaign";
import { expect, it } from "vitest";
import { SPIN_MS, reelOf } from "./weatherReel";

const spin: WeatherSpin = {
  id: "spin-0001",
  kind: "storm",
  shares: { rain: 50, fog: 45, storm: 5 },
  seed: 12345,
};

it("has as many tiles of a weather as its chance and stops on the drawn one", () => {
  for (let seed = 0; seed < 50; seed += 1) {
    const { tiles, at } = reelOf({ ...spin, seed });
    const count = (kind: string) => tiles.filter((of) => of === kind).length;
    expect([count("rain"), count("fog"), count("storm")]).toEqual([18, 16, 2]);
    expect(tiles[at(SPIN_MS)]).toBe("storm");
    // Nowhere on the way is the winner taken back.
    expect(Math.round(at(SPIN_MS * 0.9))).toBe(at(SPIN_MS));
  }
});

it("is the same on every screen", () => {
  expect(reelOf(spin).tiles).toEqual(reelOf({ ...spin }).tiles);
  expect(reelOf(spin).at(3000)).toBe(reelOf(spin).at(3000));
  expect(reelOf({ ...spin, seed: 1 }).tiles).not.toEqual(reelOf(spin).tiles);
});

it("even the rarest weather is on the reel", () => {
  const { tiles } = reelOf({
    ...spin,
    kind: "heat",
    shares: { clear: 99, heat: 1 },
  });
  expect(tiles.filter((of) => of === "heat")).toHaveLength(1);
  expect(tiles).toHaveLength(36);
});
