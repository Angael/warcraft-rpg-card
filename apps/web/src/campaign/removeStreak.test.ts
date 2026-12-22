// @vitest-environment happy-dom
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { endRemoveStreak, removeInStreak } from "./removeStreak";

beforeEach(() => vi.useFakeTimers());
afterEach(() => {
  endRemoveStreak();
  vi.advanceTimersByTime(1_000);
  vi.useRealTimers();
});

test("a double click removes one, the next click another", () => {
  vi.advanceTimersByTime(1_000);
  const remove = vi.fn();
  removeInStreak(remove);
  vi.advanceTimersByTime(100);
  removeInStreak(remove);
  expect(remove).toHaveBeenCalledTimes(1);
  vi.advanceTimersByTime(300);
  removeInStreak(remove);
  expect(remove).toHaveBeenCalledTimes(2);
});
