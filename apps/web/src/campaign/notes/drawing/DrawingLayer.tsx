/**
 * Why: the GM's drawing over a picture, as SVG in the picture's own pixels: strokes and lettering are sized by the
 * picture (ink.ts), so the drawing lies on it the same at every zoom, on every screen and before and after saving.
 * Read-only for players; with an `editor` it takes the pointer (mouse, pen or one finger; two fingers zoom) and draws
 * lines, arrows, pen strokes and labels, picks and moves shapes, and draws the arrow a map's scale is measured with. A
 * stroke may start just beside the picture and run off it: it keeps to the edge. Labels are typed in place, in the
 * lettering they will have. On a map with a scale every line shows its length and travel time.
 * Use in: the GM's picture, every viewer and preview of a shared picture (any size: it fills the box it is laid over).
 * Keep out: undo and saving (useDrawingEditor), buttons (DrawBar), pure geometry (ink.ts).
 */
import {
  type DrawTone,
  MAX_LABEL,
  type NoteMap,
  type Shape,
  mapLengthLabel,
  pixelLength,
} from "@wrpg/campaign";
import {
  type KeyboardEvent,
  type PointerEvent,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import s from "./DrawingLayer.module.css";
import {
  INK,
  type Spot,
  inkUnit,
  keepOnPicture,
  lengthSpot,
  movePoints,
  pairsOf,
  smoothPath,
  straightPath,
  thinStroke,
  toPicture,
} from "./ink";

export type DrawTool = "select" | Shape["kind"] | "scale";

export interface DrawingEditor {
  tool: DrawTool;
  tone: DrawTone;
  selectedId: string | null;
  onSelect: (id: string | null) => void;
  /** A finished, moved or rewritten shape. */
  onPut: (shape: Shape) => void;
  onRemove: (id: string) => void;
  /** The scale's arrow was drawn. */
  onScaleSegment: (points: number[]) => void;
  /** The measured arrow, kept on screen while its length is asked. */
  scaleSegment: number[] | null;
}

/** On screen: what a hand needs does not depend on the picture. */
const HIT = 22;
const CONTINUE_WITHIN = 16;
const MIN_LENGTH = 5;
/** How far beside the picture a stroke may start. */
const BESIDE = 56;

export const toneColor = (tone: DrawTone) => `var(--tone-${tone})`;

export const newShapeId = () => Math.random().toString(36).slice(2, 10);

const ENDLESS = { x: -1e6, y: -1e6, width: 2e6, height: 2e6 };

function Arrow({ points, unit }: { points: readonly number[]; unit: number }) {
  const list = pairsOf(points);
  const [x, y] = list.at(-1) ?? [0, 0];
  // The last leg may have no length yet.
  const [px, py] = list.filter(([ax, ay]) => ax !== x || ay !== y).at(-1) ?? [
    x - 1,
    y,
  ];
  const angle = Math.atan2(y - py, x - px);
  const size = INK.head * unit;
  const wing = (turn: number) =>
    `${x - size * Math.cos(angle + turn)} ${y - size * Math.sin(angle + turn)}`;
  return <path d={`M${wing(0.5)}L${x} ${y}L${wing(-0.5)}`} />;
}

/** The line with a dark edge, so it reads on any picture. */
function Stroke({
  d,
  points,
  isArrow,
  unit,
}: { d: string; points: readonly number[]; isArrow: boolean; unit: number }) {
  const parts = (
    <>
      <path d={d} />
      {isArrow ? <Arrow points={points} unit={unit} /> : null}
    </>
  );
  return (
    <>
      <g className={s.halo} strokeWidth={INK.halo * unit}>
        {parts}
      </g>
      <g strokeWidth={INK.stroke * unit}>{parts}</g>
    </>
  );
}

function ShapeView({
  shape,
  size,
  px,
  map,
  isSelected,
}: {
  shape: Shape;
  size: { width: number; height: number };
  /** One screen pixel, in picture pixels. */
  px: number;
  map?: NoteMap;
  isSelected?: boolean;
}) {
  const unit = inkUnit(size);
  const { kind, points } = shape;
  if (kind === "pin") {
    const [x = 0, y = 0] = points;
    return (
      <g
        className={s.shape}
        data-shape-id={shape.id}
        transform={`translate(${x} ${y}) scale(${Math.max(px, unit)})`}
      >
        <circle r={18} className={s.hit} strokeWidth={12} />
        <circle
          r={11}
          fill={toneColor(shape.tone)}
          stroke="var(--text-on-art)"
          strokeWidth={isSelected ? 4 : 2}
        />
        <circle r={4} fill="var(--text-on-art)" />
      </g>
    );
  }
  if (kind === "text") {
    const [x = 0, y = 0] = points;
    return (
      <g data-shape-id={shape.id} className={s.shape}>
        <text
          x={x}
          y={y}
          className={s.letters}
          data-picked={isSelected || undefined}
          fill={toneColor(shape.tone)}
          fontSize={INK.letters * unit}
          strokeWidth={INK.halo * 0.75 * unit}
          dominantBaseline="central"
        >
          {shape.text}
        </text>
      </g>
    );
  }
  const d = kind === "pen" ? smoothPath(points) : straightPath(points);
  const length = kind === "pen" ? null : mapLengthLabel(map, points);
  // Keep the distance legible at fit-to-screen zoom and leave room for the enlarged caption.
  const labelUnit = Math.max(unit, (14 * px) / INK.length);
  const spot = length ? lengthSpot(points, length, size, labelUnit) : null;
  return (
    <g data-shape-id={shape.id} className={s.shape}>
      <path
        d={d}
        className={s.hit}
        strokeWidth={Math.max(HIT * px, INK.halo * unit)}
      />
      {isSelected ? (
        <path
          d={d}
          className={s.selection}
          strokeWidth={INK.halo * unit + 8 * px}
        />
      ) : null}
      <g className={s.stroke} stroke={toneColor(shape.tone)}>
        <Stroke d={d} points={points} isArrow={kind === "arrow"} unit={unit} />
      </g>
      {length && spot ? (
        <text
          x={spot.x}
          y={spot.y}
          className={s.length}
          fontSize={INK.length * labelUnit}
          strokeWidth={INK.halo * 0.75 * labelUnit}
          textAnchor="middle"
          dominantBaseline="central"
        >
          {length}
        </text>
      ) : null}
    </g>
  );
}

/** A label being typed where it will stand, looking as it will look. */
interface Lettering {
  /** The label it changes, or a new one. */
  id: string;
  isNew: boolean;
  at: Spot;
  text: string;
  tone: DrawTone;
}

function LabelField({
  lettering,
  size,
  onChange,
  onDone,
}: {
  lettering: Lettering;
  size: { width: number; height: number };
  onChange: (change: Partial<Lettering>) => void;
  onDone: (keep: boolean) => void;
}) {
  const unit = inkUnit(size);
  const ref = useRef<HTMLInputElement>(null);
  const { at, text, tone } = lettering;
  useLayoutEffect(() => {
    ref.current?.focus({ preventScroll: true });
  }, []);
  // A label near the right edge moves left as it grows, so it is never cut off.
  // biome-ignore lint/correctness/useExhaustiveDependencies: measured again for every text
  useLayoutEffect(() => {
    const width = ref.current?.offsetWidth ?? 0;
    const rim = INK.halo * unit;
    const x = Math.max(rim, Math.min(at[0], size.width - width - rim));
    const half = (INK.letters * unit) / 2 + rim;
    const y = Math.max(half, Math.min(at[1], size.height - half));
    if (Math.abs(x - at[0]) > 1 || Math.abs(y - at[1]) > 1)
      onChange({ at: [Math.round(x), Math.round(y)] });
  }, [text, at, size.width, size.height, unit]);
  return (
    <span
      className={s.field}
      data-zoom-skip=""
      data-surface="night"
      style={{
        left: at[0],
        top: at[1],
        fontSize: INK.letters * unit,
        color: toneColor(tone),
      }}
    >
      {/* Gives the field the width of its text. */}
      <span className={s.sizer} aria-hidden>
        {text || "Napis"}
      </span>
      <input
        ref={ref}
        aria-label="Napis"
        placeholder="Napis"
        enterKeyHint="done"
        autoComplete="off"
        maxLength={MAX_LABEL}
        value={text}
        style={{ WebkitTextStrokeWidth: INK.halo * 0.75 * unit }}
        onChange={(event) => onChange({ text: event.currentTarget.value })}
        onBlur={() => onDone(true)}
        onKeyDown={(event: KeyboardEvent) => {
          event.stopPropagation();
          if (event.key === "Enter") onDone(true);
          else if (event.key === "Escape") onDone(false);
        }}
      />
    </span>
  );
}

type Gesture = { pointerId: number } & (
  | { kind: "draw"; shape: Shape }
  | { kind: "scale"; points: number[] }
  | { kind: "move"; shape: Shape; from: Spot; by: Spot; wasSelected: boolean }
  | { kind: "text"; at: Spot }
);

export function DrawingLayer({
  width,
  height,
  scale = 1,
  quarterTurns = 0,
  shapes,
  map,
  editor,
}: {
  width: number;
  height: number;
  /** The picture's zoom and turn; the zoom also sizes the player's measurements. */
  scale?: number;
  quarterTurns?: number;
  shapes: readonly Shape[];
  map?: NoteMap;
  editor?: DrawingEditor;
}) {
  const size = { width, height };
  const unit = inkUnit(size);
  const px = 1 / Math.max(scale, 0.001);
  const svgRef = useRef<SVGSVGElement>(null);
  // Several moves come between two renders: the stroke grows here, the state only shows it.
  const live = useRef<Gesture | null>(null);
  const [gesture, showGesture] = useState<Gesture | null>(null);
  const setGesture = (next: Gesture | null) => {
    live.current = next;
    showGesture(next);
  };
  const letteringNow = useRef<Lettering | null>(null);
  const [lettering, showLettering] = useState<Lettering | null>(null);
  const setLettering = (next: Lettering | null) => {
    letteringNow.current = next;
    showLettering(next);
  };

  const pointOf = (event: { clientX: number; clientY: number }): Spot => {
    const box = svgRef.current?.getBoundingClientRect();
    return box ? toPicture(event, box, size, quarterTurns) : [0, 0];
  };

  const finishLettering = (keep: boolean) => {
    const done = letteringNow.current;
    if (!done || !editor) return;
    setLettering(null);
    if (!keep) return;
    const text = done.text.trim();
    if (text)
      editor.onPut({
        id: done.id,
        kind: "text",
        tone: done.tone,
        points: [...done.at],
        text,
      });
    else if (!done.isNew) editor.onRemove(done.id);
  };

  const rewrite = (shape: Shape) =>
    setLettering({
      id: shape.id,
      isNew: false,
      at: [shape.points[0] ?? 0, shape.points[1] ?? 0],
      text: shape.text ?? "",
      tone: shape.tone,
    });

  const onDown = (event: PointerEvent<SVGSVGElement>) => {
    if (!editor || event.button !== 0) return;
    const running = live.current;
    if (running) {
      // Two fingers move the picture; a palm beside a pen does not count.
      if (event.pointerType === "touch") setGesture(null);
      return;
    }
    const raw = pointOf(event);
    const at = keepOnPicture(raw, size);
    if (Math.hypot(raw[0] - at[0], raw[1] - at[1]) > BESIDE * px) return;
    // No mouse events after a touch: they would take the focus from a label's field.
    event.preventDefault();
    event.currentTarget
      .closest<HTMLElement>("[tabindex]")
      ?.focus({ preventScroll: true });
    finishLettering(true);
    event.currentTarget.setPointerCapture(event.pointerId);

    const { pointerId } = event;
    const { tool, tone, selectedId } = editor;
    const target = (event.target as Element)
      .closest("[data-shape-id]")
      ?.getAttribute("data-shape-id");
    const shape = shapes.find(({ id }) => id === target);
    if (tool === "select") {
      editor.onSelect(shape?.id ?? null);
      if (shape)
        setGesture({
          pointerId,
          kind: "move",
          shape,
          from: raw,
          by: [0, 0],
          wasSelected: shape.id === selectedId,
        });
      return;
    }
    if (tool === "pin") {
      const id = shapes.find((s) => s.kind === "pin")?.id ?? newShapeId();
      setGesture({
        pointerId,
        kind: "draw",
        shape: { id, kind: tool, tone, points: [...at] },
      });
      return;
    }
    if (tool === "text") {
      if (shape?.kind === "text")
        setGesture({
          pointerId,
          kind: "move",
          shape,
          from: raw,
          by: [0, 0],
          wasSelected: true,
        });
      else setGesture({ pointerId, kind: "text", at });
      return;
    }
    if (tool === "scale") {
      setGesture({ pointerId, kind: "scale", points: [...at, ...at] });
      return;
    }
    // Starting where the chosen line ends goes on with it: a route of several legs.
    const chosen = shapes.find(({ id }) => id === selectedId);
    const end = chosen?.points.slice(-2) ?? [];
    const goesOn =
      chosen &&
      chosen.kind === tool &&
      tool !== "pen" &&
      Math.hypot((end[0] ?? 0) - at[0], (end[1] ?? 0) - at[1]) <
        CONTINUE_WITHIN * px;
    setGesture({
      pointerId,
      kind: "draw",
      shape: goesOn
        ? { ...chosen, points: [...chosen.points, ...at] }
        : { id: newShapeId(), kind: tool, tone, points: [...at, ...at] },
    });
  };

  /** The running gesture with the pointer at `event` added to it. */
  const follow = (
    running: Gesture,
    event: { clientX: number; clientY: number },
  ): Gesture => {
    const raw = pointOf(event);
    const at = keepOnPicture(raw, size);
    if (running.kind === "move")
      return {
        ...running,
        by: [raw[0] - running.from[0], raw[1] - running.from[1]],
      };
    if (running.kind === "scale")
      return { ...running, points: [...running.points.slice(0, 2), ...at] };
    if (running.kind === "text") return running;
    const { shape } = running;
    if (shape.kind !== "pen")
      return {
        ...running,
        shape: { ...shape, points: [...shape.points.slice(0, -2), ...at] },
      };
    const [x = 0, y = 0] = shape.points.slice(-2);
    return Math.hypot(x - at[0], y - at[1]) < px
      ? running
      : { ...running, shape: { ...shape, points: [...shape.points, ...at] } };
  };

  const onMove = (event: PointerEvent<SVGSVGElement>) => {
    let running = live.current;
    if (!running || running.pointerId !== event.pointerId) return;
    // The button went up where nobody told us (another window).
    if (event.buttons === 0) {
      finish();
      return;
    }
    // The browser joins quick moves into one event; a fast curve needs all of them.
    const moves = event.nativeEvent.getCoalescedEvents?.() ?? [];
    for (const move of moves.length ? moves : [event])
      running = follow(running, move);
    if (running !== live.current) setGesture(running);
  };

  const finish = () => {
    const done = live.current;
    if (!done || !editor) return;
    setGesture(null);
    if (done.kind === "text")
      setLettering({
        id: newShapeId(),
        isNew: true,
        at: done.at,
        text: "",
        tone: editor.tone,
      });
    else if (done.kind === "scale") {
      if (pixelLength(done.points) >= MIN_LENGTH * px)
        editor.onScaleSegment(done.points);
    } else if (done.kind === "move") {
      const { shape, by, wasSelected } = done;
      if (Math.hypot(...by) >= 3 * px)
        editor.onPut({ ...shape, points: movePoints(shape.points, by, size) });
      else if (shape.kind === "text" && wasSelected) rewrite(shape);
    } else {
      const { shape } = done;
      if (shape.kind === "pen") {
        // A tap leaves a dot.
        editor.onPut({
          ...shape,
          points: thinStroke(shape.points, Math.max(0.6 * px, 0.4 * unit)),
        });
        return;
      }
      if (
        shape.kind !== "pin" &&
        pixelLength(shape.points.slice(-4)) < MIN_LENGTH * px
      )
        return;
      editor.onPut(shape);
      editor.onSelect(shape.id);
    }
  };

  const onUp = (event: PointerEvent<SVGSVGElement>) => {
    const running = live.current;
    if (!running || running.pointerId !== event.pointerId) return;
    // A cancelled pointer has no place of its own; what was drawn so far stays.
    if (event.type === "pointerup") live.current = follow(running, event);
    finish();
  };

  const moved =
    gesture?.kind === "move" && Math.hypot(...gesture.by) >= 3 * px
      ? {
          ...gesture.shape,
          points: movePoints(gesture.shape.points, gesture.by, size),
        }
      : null;
  const drawn = gesture?.kind === "draw" ? gesture.shape : moved;
  const shown = shapes
    .filter(({ id }) => id !== lettering?.id)
    .map((shape) => (shape.id === drawn?.id ? drawn : shape));
  const drafted =
    drawn && !shapes.some(({ id }) => id === drawn.id) ? drawn : null;
  const segment =
    gesture?.kind === "scale" ? gesture.points : editor?.scaleSegment;
  const tool = editor?.tool;
  const selected = shapes.find(({ id }) => id === editor?.selectedId);
  const [endX, endY] = selected?.points.slice(-2) ?? [];
  const canGoOn = !gesture && selected && selected.kind === tool;

  return (
    <>
      <svg
        ref={svgRef}
        viewBox={`0 0 ${width} ${height}`}
        className={s.layer}
        data-surface="night"
        data-editing={tool}
        data-zoom-skip={editor ? "" : undefined}
        role="img"
        aria-label="Rysunek na obrazie"
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onLostPointerCapture={onUp}
      >
        {editor ? <rect {...ENDLESS} className={s.paper} /> : null}
        {shown.map((shape) => (
          <ShapeView
            key={shape.id}
            shape={shape}
            size={size}
            px={px}
            map={map}
            isSelected={tool === "select" && selected?.id === shape.id}
          />
        ))}
        {drafted ? (
          <ShapeView shape={drafted} size={size} px={px} map={map} />
        ) : null}
        {canGoOn && tool !== "text" && tool !== "pin" ? (
          <circle
            cx={endX}
            cy={endY}
            r={12 * px}
            className={s.end}
            strokeWidth={1.5 * px}
          />
        ) : null}
        {segment ? (
          <g className={s.stroke} data-measure="">
            <Stroke
              d={straightPath(segment)}
              points={segment}
              isArrow
              unit={Math.min(unit, 1.2 * px)}
            />
          </g>
        ) : null}
      </svg>
      {lettering && editor ? (
        <LabelField
          key={lettering.id}
          lettering={lettering}
          size={size}
          onChange={(change) => {
            const current = letteringNow.current;
            if (current) setLettering({ ...current, ...change });
          }}
          onDone={finishLettering}
        />
      ) : null}
    </>
  );
}
