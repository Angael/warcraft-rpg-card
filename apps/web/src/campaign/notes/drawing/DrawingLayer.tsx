/**
 * Why: the GM's drawing over a picture, as SVG in the picture's own pixels, so it stays sharp and follows the picture
 * through zoom, drag and turns (it is ZoomStage's `overlay`). Read-only for players; with an `editor` it takes the
 * pointer (mouse, pen or finger) and draws lines, arrows, pen strokes and labels, picks and moves shapes, and draws the
 * segment a map's scale is measured on. On a map with a scale every line shows its length and travel time.
 * Use in: the GM's picture (NotePane) and every viewer of a shared picture (HandoutViewer).
 * Keep out: undo and saving (useDrawingEditor) and the buttons (DrawToolbar).
 */
import {
  type DrawTone,
  type NoteMap,
  type Shape,
  mapLengthLabel,
  pixelLength,
} from "@wrpg/campaign";
import { type PointerEvent, useRef, useState } from "react";
import s from "./DrawingLayer.module.css";

export type DrawTool = "select" | "line" | "arrow" | "pen" | "text" | "scale";

export interface DrawingEditor {
  tool: DrawTool;
  tone: DrawTone;
  selectedId: string | null;
  onSelect: (id: string | null) => void;
  /** A finished shape or a moved one: the whole new drawing. */
  onChange: (shapes: Shape[]) => void;
  /** Where a label goes; the toolbar asks for its text. */
  onText: (at: [number, number]) => void;
  /** The scale's reference segment was drawn. */
  onScaleSegment: (points: number[]) => void;
  /** The segment being measured, kept on screen while the length is asked. */
  scaleSegment: number[] | null;
}

/** Screen pixels: strokes and labels keep their size whatever the zoom. */
const STROKE = 3;
const FONT = 15;
const CONTINUE_WITHIN = 14;
const MIN_LENGTH = 4;

export const toneColor = (tone: DrawTone) => `var(--tone-${tone})`;

export const newShapeId = () => Math.random().toString(36).slice(2, 10);

const pairs = (points: readonly number[]) => {
  const list: [number, number][] = [];
  for (let i = 0; i + 1 < points.length; i += 2)
    list.push([points[i] as number, points[i + 1] as number]);
  return list;
};
const pathOf = (points: readonly number[]) =>
  pairs(points)
    .map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`)
    .join("");

function ArrowHead({ points, unit }: { points: number[]; unit: number }) {
  const list = pairs(points);
  const [x, y] = list.at(-1) ?? [0, 0];
  const [px, py] = list.at(-2) ?? [x - 1, y];
  const angle = Math.atan2(y - py, x - px);
  const size = 14 * unit;
  const wing = (turn: number) =>
    `${x - size * Math.cos(angle + turn)} ${y - size * Math.sin(angle + turn)}`;
  return <path d={`M${wing(0.45)}L${x} ${y}L${wing(-0.45)}`} />;
}

function Label({
  x,
  y,
  unit,
  text,
  color,
  anchor = "start",
}: {
  x: number;
  y: number;
  unit: number;
  text: string;
  color: string;
  anchor?: "start" | "middle";
}) {
  return (
    <text
      x={x}
      y={y}
      className={s.label}
      fill={color}
      fontSize={FONT * unit}
      strokeWidth={4 * unit}
      textAnchor={anchor}
      dominantBaseline="middle"
    >
      {text}
    </text>
  );
}

/** Where a line's length goes: beside the middle of its longest segment. */
const lengthSpot = (points: number[], unit: number) => {
  const list = pairs(points);
  let best = 0;
  let spot = { x: 0, y: 0 };
  for (let i = 1; i < list.length; i++) {
    const [ax, ay] = list[i - 1] as [number, number];
    const [bx, by] = list[i] as [number, number];
    const length = Math.hypot(bx - ax, by - ay);
    if (length < best) continue;
    best = length;
    // Off the line on the side that is up on screen when it is not turned.
    const nx = (ay - by) / (length || 1);
    const ny = (bx - ax) / (length || 1);
    const flip = ny > 0 ? -1 : 1;
    spot = {
      x: (ax + bx) / 2 + nx * flip * 16 * unit,
      y: (ay + by) / 2 + ny * flip * 16 * unit,
    };
  }
  return spot;
};

function ShapeView({
  shape,
  unit,
  map,
  isSelected,
}: {
  shape: Shape;
  unit: number;
  map?: NoteMap;
  isSelected?: boolean;
}) {
  const color = toneColor(shape.tone);
  if (shape.kind === "text") {
    const [x = 0, y = 0] = shape.points;
    return (
      <g data-shape-id={shape.id} className={s.shape}>
        {isSelected ? (
          <circle
            cx={x}
            cy={y}
            r={6 * unit}
            className={s.selection}
            strokeWidth={2 * unit}
          />
        ) : null}
        <Label
          x={x}
          y={y}
          unit={unit * 1.15}
          text={shape.text ?? ""}
          color={color}
        />
      </g>
    );
  }
  const d = pathOf(shape.points);
  const length =
    shape.kind === "pen" ? null : mapLengthLabel(map, shape.points);
  const spot = length ? lengthSpot(shape.points, unit) : null;
  return (
    <g data-shape-id={shape.id} className={s.shape}>
      <path d={d} className={s.hit} strokeWidth={18 * unit} />
      {isSelected ? (
        <path d={d} className={s.selection} strokeWidth={(STROKE + 8) * unit} />
      ) : null}
      <g
        className={s.stroke}
        stroke={color}
        strokeWidth={STROKE * unit}
        style={{ "--halo": `${(STROKE + 3) * unit}px` } as never}
      >
        <path d={d} className={s.halo} />
        {shape.kind === "arrow" ? (
          <g className={s.halo}>
            <ArrowHead points={shape.points} unit={unit} />
          </g>
        ) : null}
        <path d={d} />
        {shape.kind === "arrow" ? (
          <ArrowHead points={shape.points} unit={unit} />
        ) : null}
      </g>
      {length && spot ? (
        <Label
          x={spot.x}
          y={spot.y}
          unit={unit * 0.9}
          text={length}
          color="var(--text-on-art)"
          anchor="middle"
        />
      ) : null}
    </g>
  );
}

type Gesture =
  | { kind: "draw"; shape: Shape; extends: boolean }
  | { kind: "scale"; points: number[] }
  | { kind: "move"; id: string; from: [number, number]; by: [number, number] }
  | { kind: "text"; at: [number, number] };

export function DrawingLayer({
  width,
  height,
  scale,
  shapes,
  map,
  editor,
}: {
  width: number;
  height: number;
  /** The picture's zoom: 1 picture pixel is this many screen pixels. */
  scale: number;
  shapes: readonly Shape[];
  map?: NoteMap;
  editor?: DrawingEditor;
}) {
  const unit = 1 / Math.max(scale, 0.01);
  const svgRef = useRef<SVGSVGElement>(null);
  const [gesture, setGesture] = useState<Gesture | null>(null);

  const pointOf = (event: PointerEvent): [number, number] => {
    const svg = svgRef.current;
    const matrix = svg?.getScreenCTM()?.inverse();
    if (!svg || !matrix) return [0, 0];
    const at = new DOMPoint(event.clientX, event.clientY).matrixTransform(
      matrix,
    );
    return [Math.round(at.x * 10) / 10, Math.round(at.y * 10) / 10];
  };

  const onDown = (event: PointerEvent<SVGSVGElement>) => {
    if (!editor || event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    const at = pointOf(event);
    const { tool, tone, selectedId } = editor;
    const target = (event.target as Element)
      .closest("[data-shape-id]")
      ?.getAttribute("data-shape-id");
    if (tool === "select") {
      editor.onSelect(target ?? null);
      setGesture(
        target ? { kind: "move", id: target, from: at, by: [0, 0] } : null,
      );
      return;
    }
    if (tool === "text") {
      setGesture({ kind: "text", at });
      return;
    }
    if (tool === "scale") {
      setGesture({ kind: "scale", points: [...at, ...at] });
      return;
    }
    // Starting where the chosen line ends goes on with it: a route of several legs.
    const chosen = shapes.find(({ id }) => id === selectedId);
    const end = chosen?.points.slice(-2) ?? [];
    if (
      chosen &&
      chosen.kind === tool &&
      tool !== "pen" &&
      Math.hypot((end[0] ?? 0) - at[0], (end[1] ?? 0) - at[1]) <
        CONTINUE_WITHIN * unit
    ) {
      setGesture({
        kind: "draw",
        extends: true,
        shape: { ...chosen, points: [...chosen.points, ...at] },
      });
      return;
    }
    setGesture({
      kind: "draw",
      extends: false,
      shape: { id: newShapeId(), kind: tool, tone, points: [...at, ...at] },
    });
  };

  const onMove = (event: PointerEvent<SVGSVGElement>) => {
    if (!gesture) return;
    const at = pointOf(event);
    if (gesture.kind === "move")
      setGesture({
        ...gesture,
        by: [at[0] - gesture.from[0], at[1] - gesture.from[1]],
      });
    else if (gesture.kind === "scale")
      setGesture({
        kind: "scale",
        points: [...gesture.points.slice(0, 2), ...at],
      });
    else if (gesture.kind === "draw") {
      const { shape } = gesture;
      if (shape.kind === "pen") {
        const last = shape.points.slice(-2);
        if (
          Math.hypot((last[0] ?? 0) - at[0], (last[1] ?? 0) - at[1]) <
          2 * unit
        )
          return;
        setGesture({
          ...gesture,
          shape: { ...shape, points: [...shape.points, ...at] },
        });
      } else
        setGesture({
          ...gesture,
          shape: { ...shape, points: [...shape.points.slice(0, -2), ...at] },
        });
    }
  };

  const onUp = () => {
    if (!gesture || !editor) return;
    setGesture(null);
    if (gesture.kind === "text") editor.onText(gesture.at);
    else if (gesture.kind === "scale") {
      if (pixelLength(gesture.points) >= MIN_LENGTH * unit)
        editor.onScaleSegment(gesture.points);
    } else if (gesture.kind === "move") {
      const [dx, dy] = gesture.by;
      if (!dx && !dy) return;
      editor.onChange(
        shapes.map((shape) =>
          shape.id === gesture.id
            ? {
                ...shape,
                points: shape.points.map(
                  (value, i) =>
                    Math.round((value + (i % 2 ? dy : dx)) * 10) / 10,
                ),
              }
            : shape,
        ),
      );
    } else {
      const { shape } = gesture;
      const last = shape.points.slice(-4);
      if (pixelLength(last) < MIN_LENGTH * unit) return;
      editor.onChange(
        gesture.extends
          ? shapes.map((other) => (other.id === shape.id ? shape : other))
          : [...shapes, shape],
      );
      editor.onSelect(shape.id);
    }
  };

  const shown = shapes.map((shape) => {
    if (gesture?.kind === "move" && gesture.id === shape.id) {
      const [dx, dy] = gesture.by;
      return {
        ...shape,
        points: shape.points.map((value, i) => value + (i % 2 ? dy : dx)),
      };
    }
    if (gesture?.kind === "draw" && gesture.shape.id === shape.id)
      return gesture.shape;
    return shape;
  });
  const drafted =
    gesture?.kind === "draw" && !gesture.extends ? gesture.shape : null;
  const segment =
    gesture?.kind === "scale" ? gesture.points : editor?.scaleSegment;

  return (
    <svg
      ref={svgRef}
      viewBox={`0 0 ${width} ${height}`}
      className={s.layer}
      data-editing={editor ? editor.tool : undefined}
      data-zoom-skip={editor ? "" : undefined}
      role="img"
      aria-label="Rysunek na obrazie"
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={() => setGesture(null)}
    >
      {shown.map((shape) => (
        <ShapeView
          key={shape.id}
          shape={shape}
          unit={unit}
          map={map}
          isSelected={editor?.selectedId === shape.id}
        />
      ))}
      {drafted ? <ShapeView shape={drafted} unit={unit} map={map} /> : null}
      {segment ? (
        <path
          d={pathOf(segment)}
          className={s.scale}
          strokeWidth={STROKE * unit}
          strokeDasharray={`${8 * unit} ${6 * unit}`}
        />
      ) : null}
    </svg>
  );
}
