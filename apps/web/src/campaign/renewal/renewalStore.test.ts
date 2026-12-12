// @vitest-environment happy-dom
/** When the renewal moment plays and goes: it waits for a hidden page, then for the player, then lingers. */
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { Renewal } from "./renewal";
import {
  RENEWAL_FADE_MS,
  RENEWAL_LINGER_MS,
  announceRenewal,
  clearRenewal,
  getRenewal,
} from "./renewalStore";

const gain = (from: number, to: number): Renewal => ({
  changes: [{ pool: "stamina", from, to, max: 10 }],
  reasons: [{ kind: "turn" }],
});

let visibility: DocumentVisibilityState = "visible";
const setVisibility = (next: DocumentVisibilityState) => {
  visibility = next;
  document.dispatchEvent(new Event("visibilitychange"));
};
const pointer = (type: string, x = 0, y = 0) =>
  window.dispatchEvent(
    Object.assign(new Event(type), { clientX: x, clientY: y }),
  );

beforeEach(() => {
  vi.useFakeTimers();
  visibility = "visible";
  vi.spyOn(document, "visibilityState", "get").mockImplementation(
    () => visibility,
  );
});
afterEach(() => {
  clearRenewal();
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe("the renewal moment", () => {
  it("stays settled without an interaction, then goes ~8 s after one", () => {
    announceRenewal(gain(2, 8), { still: false });
    vi.advanceTimersByTime(30_000);
    expect(getRenewal()?.leaving).toBe(false);

    pointer("pointerdown");
    vi.advanceTimersByTime(RENEWAL_LINGER_MS - 100);
    expect(getRenewal()?.leaving).toBe(false);
    vi.advanceTimersByTime(200);
    expect(getRenewal()?.leaving).toBe(true);
    vi.advanceTimersByTime(RENEWAL_FADE_MS);
    expect(getRenewal()).toBeNull();
  });

  it("counts a pointer moved far enough, not a nudge", () => {
    announceRenewal(gain(2, 8), { still: true });
    pointer("pointermove", 0, 0);
    pointer("pointermove", 10, 10);
    vi.advanceTimersByTime(RENEWAL_LINGER_MS + RENEWAL_FADE_MS + 100);
    expect(getRenewal()).not.toBeNull();

    pointer("pointermove", 40, 40);
    vi.advanceTimersByTime(RENEWAL_LINGER_MS + RENEWAL_FADE_MS + 100);
    expect(getRenewal()).toBeNull();
  });

  it("waits for a hidden page, and ignores what happens while it is hidden", () => {
    setVisibility("hidden");
    announceRenewal(gain(2, 5), { still: false });
    announceRenewal(gain(5, 8), { still: false });
    expect(getRenewal()).toBeNull();

    setVisibility("visible");
    expect(getRenewal()?.renewal.changes).toEqual([
      { pool: "stamina", from: 2, to: 8, max: 10 },
    ]);

    setVisibility("hidden");
    pointer("keydown");
    vi.advanceTimersByTime(60_000);
    expect(getRenewal()?.leaving).toBe(false);
  });

  it("starts the wait again when another part merges in", () => {
    announceRenewal(gain(2, 5), { still: false });
    const { id } = getRenewal() ?? { id: 0 };
    pointer("pointerdown");
    vi.advanceTimersByTime(RENEWAL_LINGER_MS + 100);
    expect(getRenewal()?.leaving).toBe(true);

    announceRenewal(gain(5, 8), { still: false });
    expect(getRenewal()).toMatchObject({ id, version: 2, leaving: false });
    vi.advanceTimersByTime(30_000);
    expect(getRenewal()?.leaving).toBe(false);
    pointer("wheel");
    vi.advanceTimersByTime(RENEWAL_LINGER_MS + RENEWAL_FADE_MS);
    expect(getRenewal()).toBeNull();
  });
});
