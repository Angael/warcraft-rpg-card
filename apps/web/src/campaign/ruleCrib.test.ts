import { expect, test } from "vitest";
import { CRIBS } from "./ruleCrib";

test("every crib has text, without the handbook's link markup", () => {
  expect(new Set(CRIBS.map(({ id }) => id)).size).toBe(CRIBS.length);
  for (const { parts } of CRIBS)
    for (const { lines } of parts) {
      expect(lines.length).toBeGreaterThan(0);
      for (const { text } of lines) {
        expect(text).not.toBe("");
        expect(text).not.toContain("[[");
      }
    }
});
