import { describe, expect, it } from "vitest";
import {
  closeUpScale,
  fitScale,
  keepInFrame,
  maxScale,
  turned,
  zoomAt,
} from "./zoomMath";

const frame = { width: 1000, height: 500 };
const map = { width: 4000, height: 4000 };

describe("zoomMath", () => {
  it("fits the whole picture and does not blow up a small one", () => {
    expect(fitScale(frame, map, 2)).toBe(0.125);
    expect(fitScale(frame, { width: 100, height: 100 }, 2)).toBe(2);
  });

  it("fits a turned picture by its new sides", () => {
    const wide = { width: 1000, height: 250 };
    expect(fitScale(frame, turned(wide, 1), 2)).toBe(0.5);
    expect(turned(wide, 2)).toEqual(wide);
  });

  it("keeps the point under the cursor in place", () => {
    const at = { x: 200, y: -100 };
    const before = { scale: 0.5, x: 30, y: 40 };
    const after = zoomAt(before, 2, at);
    const pictureX = (view: typeof before) => (at.x - view.x) / view.scale;
    const pictureY = (view: typeof before) => (at.y - view.y) / view.scale;
    expect(pictureX(after)).toBeCloseTo(pictureX(before));
    expect(pictureY(after)).toBeCloseTo(pictureY(before));
  });

  it("does not let the picture leave the place it took when whole", () => {
    const wide = { width: 2000, height: 400 };
    const fit = fitScale(frame, wide, 2);
    expect(keepInFrame({ scale: 1, x: 9000, y: -9000 }, fit, wide)).toEqual({
      scale: 1,
      x: 500,
      y: -100,
    });
    expect(keepInFrame({ scale: fit, x: 50, y: 50 }, fit, wide)).toEqual({
      scale: fit,
      x: 0,
      y: 0,
    });
    // Zooming to the picture's very corner is the furthest it goes.
    const corner = { x: 500, y: 100 };
    const close = zoomAt({ scale: fit, x: 0, y: 0 }, 3, corner);
    expect(keepInFrame(close, fit, wide)).toEqual(close);
  });

  it("brings a big map to real size and a small picture closer", () => {
    expect(closeUpScale(0.125)).toBe(1);
    expect(closeUpScale(0.9)).toBe(1.8);
    expect(closeUpScale(2)).toBeLessThanOrEqual(maxScale(2));
  });
});
