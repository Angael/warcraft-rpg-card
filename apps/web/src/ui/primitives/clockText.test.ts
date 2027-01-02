import { describe, expect, it } from "vitest";
import { clockOf, maskClock, parseClock } from "./clockText";

/** Types `keys` one by one where the caret is; "<" is Backspace. */
const type = (keys: string, text = "", caret = text.length) => {
  let now = { text, caret };
  for (const key of keys) {
    const deleting = key === "<";
    const head = now.text.slice(0, deleting ? now.caret - 1 : now.caret);
    const start = deleting ? head : head + key;
    now = maskClock(
      { text: start + now.text.slice(now.caret), caret: start.length },
      deleting,
    );
  }
  return now;
};

describe("parseClock", () => {
  it.each([
    ["19:30", "19:30"],
    ["19.30", "19:30"],
    [" 1930 ", "19:30"],
    ["930", "09:30"],
    ["7", "07:00"],
    ["19:", "19:00"],
    ["19:3", "19:30"],
    ["7:30 pm", "19:30"],
    ["7PM", "19:00"],
    ["12 am", "00:00"],
    ["24:00", "00:00"],
  ])("%s is %s", (text, clock) => {
    const minute = parseClock(text);
    expect(minute === null ? null : clockOf(minute)).toBe(clock);
  });
  it.each(["", ":30", "25:00", "19:75", "13 pm", "wieczór"])(
    "%s is no hour",
    (text) => expect(parseClock(text)).toBeNull(),
  );
});

describe("maskClock", () => {
  it.each([
    ["1", "1"],
    ["19", "19:"],
    ["193", "19:3"],
    ["1930", "19:30"],
    ["19:30", "19:30"],
    ["19.30", "19:30"],
    ["7", "07:"],
    ["7:30", "07:30"],
    ["1:30", "01:30"],
    ["730", "07:30"],
    ["25", "02:5"],
    ["197", "19:07"],
    ["19305", "19:5"],
    ["abc", ""],
    ["19<", "19"],
    ["19<<", "1"],
    ["19<3", "19:3"],
    ["1930<<<<<", ""],
  ])("typing %s gives %s", (keys, text) =>
    expect(type(keys)).toEqual({ text, caret: text.length }),
  );

  it("types over the hours, then on into the minutes", () => {
    // The hours were selected, so the first key replaces both.
    const first = maskClock({ text: "2:45", caret: 1 });
    expect(first).toEqual({ text: "2:45", caret: 1 });
    expect(type("1", first.text, first.caret)).toEqual({
      text: "21:45",
      caret: 3,
    });
    expect(type("130", first.text, first.caret)).toEqual({
      text: "21:30",
      caret: 5,
    });
    expect(maskClock({ text: "7:45", caret: 1 })).toEqual({
      text: "07:45",
      caret: 3,
    });
  });

  it("types over the digit after the caret in a full field", () => {
    expect(type("2", "19:45", 0)).toEqual({ text: "20:45", caret: 1 });
    expect(type("21", "19:45", 0).text).toBe("21:45");
    expect(type("7", "19:45", 0)).toEqual({ text: "07:45", caret: 3 });
    expect(type("2", "13:45", 0)).toEqual({ text: "23:45", caret: 1 });
    expect(type("1", "19:45", 3)).toEqual({ text: "19:15", caret: 4 });
  });
});
