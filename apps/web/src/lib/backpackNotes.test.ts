import { describe, expect, it } from "vitest";
import { parseBackpackNotes } from "./backpackNotes";

const values = { INT: 45, STR: 30 };
const pick = (notes: string) =>
  parseBackpackNotes(notes, values).map((t) => ({
    text: notes.slice(t.start, t.end),
    kind: t.kind,
    result: t.kind === "formula" ? t.segment.result : undefined,
  }));

describe("parseBackpackNotes", () => {
  it("finds weights in the forms players write", () => {
    expect(
      pick("Kostur 1j, czapka 0,5 j. i 2 jednostki, 1 J, 1.5j, 2 jabłka").map(
        (t) => t.text,
      ),
    ).toEqual(["1j", "0,5 j", "2 jednostki", "1 J", "1.5j"]);
  });

  it("computes formulas and bare stats, names item bonuses", () => {
    expect(pick("INT/15 h, 6+1/10 INT godzin, STR, czapka +7 INT")).toEqual([
      { text: "INT/15", kind: "formula", result: "3" },
      { text: "6+1/10 INT", kind: "formula", result: "10" },
      { text: "STR", kind: "formula", result: "30" },
      { text: "+7 INT", kind: "bonus", result: undefined },
    ]);
  });

  it("keeps the spacing before an unsigned bonus outside the editable range", () => {
    expect(pick("Pas:  2 STR\n  3 STA").map((t) => t.text)).toEqual([
      "2 STR",
      "3 STA",
    ]);
  });

  it("leaves stats alone without a character, keeps weights", () => {
    expect(parseBackpackNotes("INT/15 0,5 j", null).map((t) => t.kind)).toEqual(
      ["weight"],
    );
  });
});

it("reads relic bonuses and player rolls without counting ranges or an opponent's roll", () => {
  const notes = `+4 do wszystkich statystyk
Obrażenia 1d10+1/10 STR. Zapewnia +10 do szansy na trafienie krytyczne. Dodatkowe 1/10 SPT.
Test na Koncentrację+15, szansa UM-15, test UM-20 (użytkownika) przeciw Koncentracji+20 (worgena).
+5 SPT, +2 INT, 2 SPT
+4 AGY
Efekt: +2 do "Szybkości".
W zasięgu 15 j. mają -10 do wszystkich akcji ofensywnych. W obrębie 30 j. Waga 0,5 j.`;
  const tokens = parseBackpackNotes(notes, {
    STR: 35,
    SPT: 45,
    INT: 21,
    AGY: 22,
    UM: 80,
    skillChances: { Koncentracja: 45 },
  });
  expect(
    tokens.filter((t) => t.kind === "bonus").map((t) => [t.token, t.amount]),
  ).toEqual([
    ["all", 4],
    ["criticalChance", 10],
    ["SPT", 5],
    ["INT", 2],
    ["SPT", 2],
    ["AGY", 4],
    ["speed", 2],
  ]);
  expect(
    tokens
      .filter((t) => t.kind === "formula")
      .map((t) => [notes.slice(t.start, t.end), t.segment.result]),
  ).toEqual([
    ["1d10+1/10 STR", "1d10 + 3"],
    ["1/10 SPT", "4"],
    ["Koncentrację+15", "60"],
    ["UM-15", "65"],
    ["UM-20", "60"],
  ]);
  expect(
    tokens.filter((t) => t.kind === "weight").map((t) => t.weight),
  ).toEqual([0.5]);
});

it("recognizes inflections, triples and explicit targets without granting incidental fractions", () => {
  const text =
    "+2 Szybkość, +1 szybkością, +3 szybkosci, +5 do Mistycyzmu, +0/+0/+1, +0,25 pancerza, +1/10 SPT, +(STR/20) STA, +2 * (INT/10) UM";
  expect(
    parseBackpackNotes(text, values)
      .filter((t) => t.kind === "bonus")
      .map((t) => [t.token, t.amount]),
  ).toEqual([
    ["speed", 2],
    ["speed", 1],
    ["speed", 3],
    ["skill:mistycyzm", 5],
    ["movement", 0],
    ["armor", 0.25],
    ["STA", 1],
    ["UM", 9],
  ]);
});
it("computes explicit arithmetic without activating the referenced stat", () => {
  expect(pick("+ STR/20, (INT + STR) * 2")).toEqual([
    { kind: "formula", text: "+ STR/20", result: "1" },
    { kind: "formula", text: "(INT + STR) * 2", result: "150" },
  ]);
});
