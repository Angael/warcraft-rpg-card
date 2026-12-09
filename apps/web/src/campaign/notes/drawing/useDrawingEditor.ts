/**
 * Why: the GM's drawing session on one picture: browse or draw, which tool and colour, what is picked, what waits for
 * a typed answer (a label's text, a scale segment's length), and undo. Each change is the whole new drawing, sent as
 * one `draw` NoteEdit (the store joins quick ones like typing).
 * Use in: the GM's picture (NotePane). Keep out: rendering (DrawingLayer, DrawToolbar).
 */
import {
  type DrawTone,
  MAX_DRAWING_POINTS,
  MAX_SHAPES,
  type Shape,
} from "@wrpg/campaign";
import { useEffect, useState } from "react";
import { type DrawTool, type DrawingEditor, newShapeId } from "./DrawingLayer";

const MAX_UNDO = 50;

export type DrawMode = "view" | "draw";

const fits = (shapes: readonly Shape[]) =>
  shapes.length <= MAX_SHAPES &&
  shapes.reduce((sum, { points }) => sum + points.length / 2, 0) <=
    MAX_DRAWING_POINTS;

export function useDrawingEditor({
  noteId,
  shapes,
  onDraw,
}: {
  noteId: string;
  shapes: readonly Shape[];
  onDraw: (shapes: Shape[]) => void;
}) {
  const [mode, setMode] = useState<DrawMode>("view");
  const [tool, setTool] = useState<DrawTool>("arrow");
  const [tone, setTone] = useState<DrawTone>("danger");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [history, setHistory] = useState<Shape[][]>([]);
  const [textAt, setTextAt] = useState<[number, number] | null>(null);
  const [scaleSegment, setScaleSegment] = useState<number[] | null>(null);
  const [isFull, setIsFull] = useState(false);

  // Another picture: a fresh start.
  // biome-ignore lint/correctness/useExhaustiveDependencies: the note is the trigger
  useEffect(() => {
    setMode("view");
    setSelectedId(null);
    setHistory([]);
    setTextAt(null);
    setScaleSegment(null);
  }, [noteId]);

  const change = (next: Shape[]) => {
    if (!fits(next)) {
      setIsFull(true);
      return;
    }
    setIsFull(false);
    setHistory((past) => [...past.slice(-MAX_UNDO + 1), [...shapes]]);
    onDraw(next);
  };
  const selected = shapes.find(({ id }) => id === selectedId) ?? null;

  const editor: DrawingEditor = {
    tool,
    tone,
    selectedId,
    onSelect: setSelectedId,
    onChange: change,
    onText: (at) => {
      setScaleSegment(null);
      setTextAt(at);
    },
    onScaleSegment: (points) => {
      setTextAt(null);
      setScaleSegment(points);
    },
    scaleSegment,
  };

  return {
    mode,
    setMode: (next: DrawMode) => {
      setMode(next);
      if (next === "view") {
        setSelectedId(null);
        setTextAt(null);
        setScaleSegment(null);
      }
    },
    /** Null while browsing. */
    editor: mode === "draw" ? editor : undefined,
    tool,
    setTool: (next: DrawTool) => {
      setTool(next);
      setTextAt(null);
      if (next !== "scale") setScaleSegment(null);
    },
    tone,
    /** With the select tool, also recolours what is picked. */
    setTone: (next: DrawTone) => {
      setTone(next);
      if (tool === "select" && selected && selected.tone !== next)
        change(
          shapes.map((shape) =>
            shape === selected ? { ...shape, tone: next } : shape,
          ),
        );
    },
    selected,
    removeSelected: () => {
      if (!selected) return;
      change(shapes.filter((shape) => shape !== selected));
      setSelectedId(null);
    },
    canUndo: history.length > 0,
    undo: () => {
      const previous = history.at(-1);
      if (!previous) return;
      setHistory(history.slice(0, -1));
      setSelectedId(null);
      onDraw(previous);
    },
    clear: () => {
      if (shapes.length) change([]);
      setSelectedId(null);
    },
    isFull,
    textAt,
    addText: (text: string) => {
      if (textAt && text.trim()) {
        const id = newShapeId();
        change([...shapes, { id, kind: "text", tone, points: textAt, text }]);
        setSelectedId(id);
      }
      setTextAt(null);
    },
    cancelText: () => setTextAt(null),
    scaleSegment,
    doneScale: () => {
      setScaleSegment(null);
      setTool("select");
    },
  };
}

export type DrawingSession = ReturnType<typeof useDrawingEditor>;
