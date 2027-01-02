// Run separately on a 60 Hz or faster display with GPU acceleration and a production build.
// Shared CI workers and software rendering have unrelated scheduling stalls.
import { expect, test } from "./fixtures";

test.skip(
  !process.env.MAP_PERF,
  "Set MAP_PERF=1 for the dedicated map benchmark",
);
test.use({ viewport: { width: 3200, height: 1440 } });

for (const early of [true, false]) {
  test(`cold Darkshire flight at 60 fps (${early ? "during first paint" : "from the whole map"})`, async ({
    page,
  }) => {
    await page.goto("/wiki/mapa");
    const search = page.getByRole("combobox", { name: "Szukaj na mapie" });
    await search.fill("Darkshire");
    const canvas = page
      .getByRole("region", { name: /^Mapa\./ })
      .locator(":scope > canvas");
    if (!early) await expect(canvas).toHaveAttribute("data-view", /.+/);
    // Sample in the page, so Playwright's own polling and IPC are outside the timed section.
    const recording = await canvas.evaluateHandle((canvas) => ({
      done: new Promise<{ frames: number[]; first: number }>((resolve) => {
        const frames: number[] = [];
        document.addEventListener(
          "keydown",
          () => {
            const start = performance.now();
            let first = 0;
            function frame(t: number) {
              if (!frames.length) first = performance.now() - start;
              frames.push(t);
              if (
                frames.length > 1 &&
                canvas.hasAttribute("data-view") &&
                t - start > 100
              ) {
                resolve({ frames, first });
                return;
              }
              requestAnimationFrame(frame);
            }
            requestAnimationFrame(frame);
          },
          { once: true, capture: true },
        );
      }),
    }));
    await search.press("Enter");
    const { frames, first } = await recording.evaluate(({ done }) => done);
    await expect(page).toHaveURL(/miejsce=darkshire$/);
    const intervals = frames
      .slice(1)
      .map((t, i) => t - frames[i]!)
      .sort((a, b) => a - b);
    const duration = frames.at(-1)! - frames[0]!;
    const fps = (1000 * intervals.length) / duration;
    const result = {
      duration,
      fps,
      first,
      p95: intervals[Math.floor(intervals.length * 0.95)],
      max: intervals.at(-1),
    };
    console.log(result);
    expect(duration).toBeGreaterThan(1000);
    expect(fps).toBeGreaterThanOrEqual(59);
    expect(result.first).toBeLessThan(25);
    expect(result.max).toBeLessThan(25);
  });
}
