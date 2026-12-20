/**
 * Why: the GM's drawing session on one picture: whether drawing is on, which tool and colour, what is picked, undo, and
 * measuring the scale (an arrow first, then its real length). Measuring works on any picture and without drawing turned
 * on. Each change is the whole new drawing, sent as one `draw` NoteEdit (the store joins quick ones like typing).
 * Use in: usePictureEditor. Keep out: rendering (DrawingLayer, DrawBar) and saving (callers).
 */
import {
  type DrawTone,
  MAX_DRAWING_POINTS,
  MAX_SHAPES,
  MAX_SHAPE_POINTS,
  type NoteMap,
  type Shape,
  newMap,
  pixelLength,
  scaleFrom,
} from "@wrpg/campaign";
import { useEffect, useRef, useState } from "react";
import type { DrawTool, DrawingEditor } from "./DrawingLayer";

const MAX_UNDO = 50;

const fits = (shapes: readonly Shape[]) =>
  shapes.length <= MAX_SHAPES &&
  shapes.every(({ points }) => points.length / 2 <= MAX_SHAPE_POINTS) &&
  shapes.reduce((sum, { points }) => sum + points.length / 2, 0) <=
    MAX_DRAWING_POINTS;

const isSame = (a: readonly Shape[], b: readonly Shape[]) =>
  a === b || JSON.stringify(a) === JSON.stringify(b);

type Step = { before: readonly Shape[]; after: readonly Shape[] };

export function useDrawingEditor({
  noteId,
  shapes,
  map,
  onDraw,
  onMap,
}: {
  noteId: string;
  shapes: readonly Shape[];
  map: NoteMap | undefined;
  onDraw: (shapes: Shape[]) => void;
  onMap: (map: NoteMap | null) => void;
}) {
  const [isDrawing, setIsDrawing] = useState(false);
  const [tool, setTool] = useState<Exclude<DrawTool, "scale">>("pen");
  const [tone, setTone] = useState<DrawTone>("danger");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [history, setHistory] = useState<Step[]>([]);
  /** Null = not measuring; an empty arrow = waiting for it. */
  const [measured, setMeasured] = useState<number[] | null>(null);
  const [isFull, setIsFull] = useState(false);
  // Two changes can come before a render (a label left by starting a stroke).
  const latest = useRef(shapes);
  latest.current = shapes;

  // Another picture: a fresh start.
  // biome-ignore lint/correctness/useExhaustiveDependencies: the note is the trigger
  useEffect(() => {
    setIsDrawing(false);
    setSelectedId(null);
    setHistory([]);
    setMeasured(null);
    setIsFull(false);
  }, [noteId]);

  const change = (next: Shape[]) => {
    setIsFull(!fits(next));
    if (!fits(next)) return;
    const before = latest.current;
    latest.current = next;
    setHistory((past) => [
      ...past.slice(-MAX_UNDO + 1),
      { before, after: next },
    ]);
    onDraw(next);
  };
  const put = (shape: Shape) => {
    const now = latest.current;
    change(
      now.some(({ id }) => id === shape.id)
        ? now.map((other) => (other.id === shape.id ? shape : other))
        : [...now, shape],
    );
  };
  const remove = (id: string) =>
    change(latest.current.filter((shape) => shape.id !== id));

  const selected = shapes.find(({ id }) => id === selectedId) ?? null;
  const last = history.at(-1);
  // Drawn on somewhere else meanwhile (full screen, another tab): an undo would take that away.
  const canUndo = Boolean(last && isSame(last.after, shapes));
  const isMeasuring = measured !== null;

  const editor: DrawingEditor = {
    tool: isMeasuring ? "scale" : tool,
    tone,
    selectedId,
    onSelect: setSelectedId,
    onPut: put,
    onRemove: remove,
    onScaleSegment: setMeasured,
    scaleSegment: measured?.length ? measured : null,
  };

  return {
    isDrawing,
    toggle: () => {
      setIsDrawing(!isDrawing || isMeasuring);
      setSelectedId(null);
      setMeasured(null);
    },
    /** Undefined = the pointer moves the picture. */
    editor: isDrawing || isMeasuring ? editor : undefined,
    tool,
    setTool: (next: typeof tool) => {
      setTool(next);
      setMeasured(null);
      if (next !== "select") setSelectedId(null);
    },
    tone,
    /** With the select tool, also recolours what is picked. */
    setTone: (next: DrawTone) => {
      setTone(next);
      if (tool === "select" && selected && selected.tone !== next)
        put({ ...selected, tone: next });
    },
    selected,
    removeSelected: () => {
      if (!selected) return;
      remove(selected.id);
      setSelectedId(null);
    },
    canUndo,
    undo: () => {
      if (!last || !canUndo) return;
      setHistory(history.slice(0, -1));
      setSelectedId(null);
      setIsFull(false);
      latest.current = last.before;
      onDraw([...last.before]);
    },
    isEmpty: !shapes.length,
    clear: () => {
      if (shapes.length) change([]);
      setSelectedId(null);
    },
    isFull,
    isMeasuring,
    /** The measured arrow, once it is drawn. */
    measured: measured?.length ? measured : null,
    measure: () => {
      setSelectedId(null);
      setMeasured([]);
    },
    stopMeasuring: () => setMeasured(null),
    setScale: (length: number, unit: NoteMap["unit"]) => {
      const perPx = measured && scaleFrom(pixelLength(measured), length);
      if (!perPx) return;
      onMap({ ...(map ?? newMap()), perPx, unit });
      setMeasured(null);
      // What is drawn next is most likely a route to measure.
      if (tool === "pen") setTool("arrow");
    },
  };
}

export type DrawingSession = ReturnType<typeof useDrawingEditor>;
