/**
 * Why: adding a scale to a picture, in two moves and without leaving it: a line of instruction over the picture while
 * the GM draws an arrow along something of known length, then the distance typed right at the arrow's tip.
 * Use in: over the GM's picture (usePictureEditor). Keep out: the arrow itself (DrawingLayer), the button (ScaleControl).
 */
import { Button, IconButton, Segmented, TextInput, type Zoom } from "@/ui";
import { MAP_UNITS, type NoteMap, pixelLength } from "@wrpg/campaign";
import { MoveUpRight, X } from "lucide-react";
import { useLayoutEffect, useRef, useState } from "react";
import s from "./ScaleGuide.module.css";
import { UNIT_LABELS, readDistance } from "./scale";
import type { DrawingSession } from "./useDrawingEditor";

const EDGE = 8;
const AWAY = 18;

/** Past the arrow's tip, or behind its tail when there is no room, so it never lies on the arrow; whole in the frame. */
const askAt = (
  segment: readonly number[],
  zoom: Zoom,
  size: { width: number; height: number },
) => {
  const { view, picture, quarterTurns, frame } = zoom;
  const onScreen = (x: number, y: number) => {
    const angle = (quarterTurns * Math.PI) / 2;
    const dx = (x - picture.width / 2) * view.scale;
    const dy = (y - picture.height / 2) * view.scale;
    return {
      x: frame.width / 2 + view.x + dx * Math.cos(angle) - dy * Math.sin(angle),
      y:
        frame.height / 2 + view.y + dx * Math.sin(angle) + dy * Math.cos(angle),
    };
  };
  const [ax = 0, ay = 0, bx = 0, by = 0] = segment;
  const from = onScreen(ax, ay);
  const tip = onScreen(bx, by);
  const isUp = tip.y < from.y - 1;
  const above = Math.min(tip.y, from.y) - AWAY - size.height;
  const below = Math.max(tip.y, from.y) + AWAY;
  const fitsAbove = above >= EDGE;
  const fitsBelow = below + size.height <= frame.height - EDGE;
  const isAbove = isUp ? fitsAbove || !fitsBelow : !fitsBelow && fitsAbove;
  const top = isAbove ? above : below;
  const { x } = isAbove === isUp ? tip : from;
  const within = (value: number, most: number) =>
    Math.max(EDGE, Math.min(value, most - EDGE));
  return {
    left: within(x - size.width / 2, frame.width - size.width),
    top: within(top, frame.height - size.height),
  };
};

function Ask({
  segment,
  zoom,
  map,
  onDone,
  onCancel,
}: {
  segment: number[];
  zoom: Zoom;
  map: NoteMap | undefined;
  onDone: DrawingSession["setScale"];
  onCancel: () => void;
}) {
  const ref = useRef<HTMLFormElement>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });
  const [text, setText] = useState(() =>
    map?.perPx
      ? String(
          Number((pixelLength(segment) * map.perPx).toPrecision(3)),
        ).replace(".", ",")
      : "",
  );
  const [unit, setUnit] = useState(map?.unit ?? "km");
  // biome-ignore lint/correctness/useExhaustiveDependencies: a new arrow: ready to type again
  useLayoutEffect(() => {
    const form = ref.current;
    if (!form) return;
    setSize({ width: form.offsetWidth, height: form.offsetHeight });
    const field = form.querySelector("input");
    field?.focus({ preventScroll: true });
    field?.select();
  }, [segment]);
  const distance = readDistance(text);
  return (
    <form
      ref={ref}
      className={s.ask}
      data-zoom-skip=""
      aria-label="Długość strzałki"
      style={askAt(segment, zoom, size)}
      onSubmit={(event) => {
        event.preventDefault();
        if (distance) onDone(distance, unit);
      }}
    >
      <TextInput
        className={s.distance}
        aria-label="Długość w rzeczywistości"
        placeholder="np. 100"
        inputMode="decimal"
        enterKeyHint="done"
        autoComplete="off"
        maxLength={8}
        value={text}
        onChange={(event) => setText(event.currentTarget.value)}
      />
      <Segmented
        size="sm"
        aria-label="Jednostka"
        value={unit}
        onChange={setUnit}
        options={MAP_UNITS.map((value) => ({
          value,
          label: UNIT_LABELS[value],
        }))}
      />
      <Button type="submit" size="compact-md" disabled={!distance}>
        Gotowe
      </Button>
      <IconButton size={32} tooltip="Anuluj" onClick={onCancel}>
        <X size={16} />
      </IconButton>
    </form>
  );
}

export function ScaleGuide({
  session,
  zoom,
  map,
}: {
  session: DrawingSession;
  zoom: Zoom;
  map: NoteMap | undefined;
}) {
  if (!session.isMeasuring) return null;
  if (session.measured)
    return (
      <Ask
        segment={session.measured}
        zoom={zoom}
        map={map}
        onDone={session.setScale}
        onCancel={session.stopMeasuring}
      />
    );
  return (
    <output className={s.guide}>
      <MoveUpRight size={20} aria-hidden />
      <span>
        <strong>Narysuj strzałkę</strong> o znanej długości
      </span>
      <button
        type="button"
        className={s.cancel}
        data-zoom-skip=""
        onClick={session.stopMeasuring}
      >
        Anuluj
      </button>
    </output>
  );
}
