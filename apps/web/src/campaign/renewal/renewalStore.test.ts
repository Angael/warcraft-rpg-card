// @vitest-environment happy-dom
/** When the renewal moment plays and goes: it waits for a hidden page, then for the player, then lingers. */
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { Renewal } from "./renewal";
import { FILL_MS } from "./renewalScene";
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
const pointer = (
  type: string,
  x = 0,
  y = 0,
  target: EventTarget = document.body,
) =>
  target.dispatchEvent(
    Object.assign(new Event(type, { bubbles: true }), {
      clientX: x,
      clientY: y,
    }),
  );
const bar = (pool: string) => {
  const element = document.createElement("div");
  element.dataset.renewalPool = pool;
  document.body.append(element);
  return element;
};

beforeEach(() => {
  document.body.replaceChildren();
  bar("stamina");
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
  it("stays settled without an interaction, then goes ~2 s after one", () => {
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

  it("ends at once on the pool the player points at, but not before its light lands", () => {
    const energy = bar("energy");
    const stamina = document.querySelector("[data-renewal-pool]") as Element;
    announceRenewal(
      {
        changes: [
          { pool: "stamina", from: 2, to: 8, max: 10 },
          { pool: "energy", from: 1, to: 2, max: 10 },
        ],
        reasons: [{ kind: "turn" }],
      },
      { still: false },
    );
    pointer("pointermove", 0, 0);
    pointer("pointermove", 5, 0, energy);
    expect(getRenewal()?.seen).toEqual([]);
    vi.advanceTimersByTime(FILL_MS);
    expect(getRenewal()).toMatchObject({ seen: ["energy"], leaving: false });
    // The other one waits for the player still: they have hardly moved.
    vi.advanceTimersByTime(30_000);
    expect(getRenewal()?.leaving).toBe(false);
    pointer("pointermove", 10, 0, stamina);
    expect(getRenewal()?.leaving).toBe(true);

    // A pool already seen starts anew: its next gain does not add up with the old one.
    clearRenewal();
    announceRenewal(gain(2, 3), { still: true });
    pointer("pointerdown", 0, 0, stamina);
    announceRenewal(gain(3, 4), { still: true });
    expect(getRenewal()?.renewal.changes).toEqual([
      { pool: "stamina", from: 3, to: 4, max: 10 },
    ]);
  });

  it("does not count what happens where the moment cannot be seen", () => {
    announceRenewal(gain(2, 8), { still: true });
    const question = document.createElement("div");
    question.dataset.hidesRenewal = "";
    document.body.append(question);
    pointer("pointerdown", 0, 0, question);
    vi.advanceTimersByTime(30_000);
    expect(getRenewal()?.leaving).toBe(false);

    // Another page, without the bars.
    document.body.replaceChildren();
    pointer("pointerdown");
    vi.advanceTimersByTime(30_000);
    expect(getRenewal()?.leaving).toBe(false);

    bar("stamina");
    pointer("pointerdown");
    vi.advanceTimersByTime(RENEWAL_LINGER_MS + RENEWAL_FADE_MS);
    expect(getRenewal()).toBeNull();
  });
});
