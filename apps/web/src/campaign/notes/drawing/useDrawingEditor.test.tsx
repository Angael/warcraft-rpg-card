// @vitest-environment happy-dom
import type { NoteMap, Shape } from "@wrpg/campaign";
import { act, useState } from "react";
import { createRoot } from "react-dom/client";
import { expect, it } from "vitest";
import { type DrawingSession, useDrawingEditor } from "./useDrawingEditor";

(
  globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
).IS_REACT_ACT_ENVIRONMENT = true;

const line = (id: string): Shape => ({
  id,
  kind: "line",
  tone: "info",
  points: [0, 0, 30, 40],
});

function start() {
  const now = {} as {
    session: DrawingSession;
    shapes: Shape[];
    map?: NoteMap;
    drawElsewhere: (shapes: Shape[]) => void;
  };
  function Probe() {
    const [shapes, setShapes] = useState<Shape[]>([]);
    const [map, setMap] = useState<NoteMap>();
    now.shapes = shapes;
    now.map = map;
    now.drawElsewhere = setShapes;
    now.session = useDrawingEditor({
      noteId: "map",
      shapes,
      map,
      onDraw: setShapes,
      onMap: (next) => setMap(next ?? undefined),
    });
    return null;
  }
  act(() => createRoot(document.createElement("div")).render(<Probe />));
  return now;
}

it("keeps both of two changes made before a render", () => {
  const now = start();
  act(() => now.session.toggle());
  act(() => {
    now.session.editor?.onPut(line("a"));
    now.session.editor?.onPut(line("b"));
  });
  expect(now.shapes.map(({ id }) => id)).toEqual(["a", "b"]);
  act(() => now.session.undo());
  expect(now.shapes.map(({ id }) => id)).toEqual(["a"]);
});

it("does not undo over what was drawn somewhere else", () => {
  const now = start();
  act(() => now.session.toggle());
  act(() => now.session.editor?.onPut(line("a")));
  act(() => now.drawElsewhere([line("a"), line("b")]));
  expect(now.session.canUndo).toBe(false);
  act(() => now.session.undo());
  expect(now.shapes).toHaveLength(2);
});

it("sets a scale on any picture without turning drawing on", () => {
  const now = start();
  act(() => now.session.measure());
  expect(now.session.isDrawing).toBe(false);
  expect(now.session.editor?.tool).toBe("scale");
  act(() => now.session.editor?.onScaleSegment([0, 0, 30, 40]));
  act(() => now.session.setScale(100, "mi"));
  expect(now.map).toMatchObject({ perPx: 2, unit: "mi", perDay: 30 });
  expect(now.session.editor).toBeUndefined();
  expect(now.shapes).toEqual([]);
});
