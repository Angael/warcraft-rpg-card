import { describe, expect, it } from "vitest";
import {
  REDACTED,
  scrubErrorInfo,
  scrubErrorText,
  scrubPath,
} from "./analyticsScrub";

describe("error text scrubbing", () => {
  it("cuts quoted runtime values from engine messages", () => {
    expect(
      scrubErrorText(
        "Cannot read properties of undefined (reading 'Kowalski')",
      ),
    ).toBe(`Cannot read properties of undefined (reading ${REDACTED})`);
    expect(
      scrubErrorText(`Unexpected token 'J', "Jan Kowals"... is not valid JSON`),
    ).toBe(`Unexpected token ${REDACTED}, ${REDACTED}... is not valid JSON`);
    expect(scrubErrorText("Nieznana postać „Jan Kowalski”")).toBe(
      `Nieznana postać ${REDACTED}`,
    );
    // Clipped message: the closing quote is gone.
    expect(scrubErrorText(`bad value "Jan Kowa`)).toBe(`bad value ${REDACTED}`);
  });

  it("scrubs the message and the stack, keeping frames", () => {
    const info = scrubErrorInfo({
      type: "TypeError",
      message: "x (reading 'Jan')",
      stack: "TypeError: x (reading 'Jan')\n    at f (https://a.test/i.js:1:2)",
    });
    expect(info).toEqual({
      type: "TypeError",
      message: `x (reading ${REDACTED})`,
      stack: `TypeError: x (reading ${REDACTED})\n    at f (https://a.test/i.js:1:2)`,
    });
  });
});

it("cuts invite codes and campaign ids from paths", () => {
  expect(scrubPath("/join/FEjJXzEb_D5Yczn0")).toBe("/join/:id");
  expect(scrubPath("/campaigns/abc")).toBe("/campaigns/:id");
  expect(scrubPath("/campaigns")).toBe("/campaigns");
  expect(scrubPath("/wiki/wpis/x")).toBe("/wiki/wpis/x");
});
