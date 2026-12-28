import assert from "node:assert/strict";
import { test } from "node:test";
import {
  MAX_SHAPES,
  formatDays,
  mapLengthLabel,
  parseDrawing,
  parseMap,
  pixelLength,
  scaleFrom,
} from "./drawing.ts";

const arrow = {
  id: "a1",
  kind: "arrow",
  tone: "danger",
  points: [0, 0, 30, 40],
};
const label = { id: "t", kind: "text", tone: "info", points: [5, 5] };

test("a drawing passes only when every shape is whole and within bounds", () => {
  const pin = { ...label, kind: "pin" };
  assert.deepEqual(parseDrawing([pin]), [pin]);
  assert.equal(parseDrawing([{ ...pin, points: arrow.points }]), null);
  assert.deepEqual(parseDrawing([arrow]), [arrow]);
  assert.deepEqual(parseDrawing([{ ...label, text: "Tu" }]), [
    { ...label, text: "Tu" },
  ]);
  assert.equal(parseDrawing([{ ...arrow, points: [0, 0] }]), null);
  assert.equal(parseDrawing([{ ...arrow, tone: "#f00" }]), null);
  assert.equal(
    parseDrawing([{ ...arrow, points: [0, 0, Number.NaN, 1] }]),
    null,
  );
  assert.equal(parseDrawing([{ ...label, text: " " }]), null);
  assert.equal(parseDrawing([arrow, arrow]), null, "ids repeat");
  assert.equal(
    parseDrawing(
      Array.from({ length: MAX_SHAPES + 1 }, (_, i) => ({
        ...arrow,
        id: `s${i}`,
      })),
    ),
    null,
  );
  assert.deepEqual(
    parseDrawing([{ ...arrow, points: [0.123, 0, 1, 1] }])?.[0]?.points,
    [0.1, 0, 1, 1],
  );
});

test("a map's scale turns a polyline into a distance and travel days", () => {
  assert.equal(pixelLength([0, 0, 30, 40, 30, 0]), 90);
  const perPx = scaleFrom(100, 10);
  assert.equal(perPx, 0.1);
  const map = { perPx, unit: "km" as const, perDay: 30 };
  assert.equal(mapLengthLabel(map, [0, 0, 300, 400]), "50 km · ~1,5 dnia");
  assert.equal(mapLengthLabel({ ...map, perPx: null }, [0, 0, 1, 1]), null);
  assert.equal(formatDays(0.1), "<½ dnia");
  assert.equal(formatDays(1), "~1 dzień");
  assert.equal(formatDays(4.1), "~4 dni");
  assert.equal(parseMap({ perPx: -1, unit: "km", perDay: 30 }), null);
  assert.equal(parseMap({ perPx: null, unit: "ly", perDay: 30 }), null);
  assert.deepEqual(parseMap(map), map);
});
