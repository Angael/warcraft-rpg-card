import { describe, expect, it } from "vitest";
import { plural } from "./plural";

describe("plural", () => {
  it.each([
    [0, "tur"],
    [1, "tura"],
    [2, "tury"],
    [4, "tury"],
    [5, "tur"],
    [12, "tur"],
    [14, "tur"],
    [21, "tur"],
    [22, "tury"],
    [112, "tur"],
    [1.5, "tury"],
  ])("%d → %s", (n, form) => {
    expect(plural(n, "tura", "tury", "tur")).toBe(form);
  });
});
