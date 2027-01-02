/**
 * Why: the world map one can pan and zoom (useZoom): regions light up under the pointer with a card saying what they
 * are, a click picks one. Names keep their size on the screen and appear as soon as there is room for them.
 * The picture is for the eye; the list beside it (MapIndex) holds the same things for the keyboard and screen readers.
 * Use in: WikiMapPage, with its `useZoom`.
 * Keep out: what is picked (the page's address) and the data (worldMapData).
 */
import { TooltipBody, TooltipSurface, type Zoom, ZoomControls, cx } from "@/ui";
import { type PointerEvent, useRef, useState } from "react";
import { MapLand } from "./MapLand";
import s from "./WorldMap.module.css";
import { type Spot, getHexMap, getSpot, spotKicker } from "./worldMap";
import { CONTINENTS, MAP_SIZE, PLACES, REGIONS } from "./worldMapData";

/** Zoom (screen pixels per map unit) from which regions speak for their continent. */
const CLOSE = 1;
const MARKER_REACH = { mouse: 12, touch: 22 };
const TAP_TRAVEL = 6;
const CARD = { width: 280, height: 130, gap: 16 };

type Point = { x: number; y: number };

/** The width a name takes on the screen, near enough to tell whether it fits its region. */
const nameWidth = (name: string) => name.length * 7.5;

export function WorldMap({
  zoom,
  selectedId,
  pointedId,
  onSelect,
  className,
}: {
  zoom: Zoom;
  selectedId?: string;
  /** Pointed at somewhere else (the list). */
  pointedId?: string;
  onSelect: (id: string | undefined) => void;
  className?: string;
}) {
  const { view, frame } = zoom;
  const { scale } = view;
  const { shapes, regionAt } = getHexMap();
  const [hover, setHover] = useState<{ id: string; at: Point }>();
  const press = useRef<Point>(undefined);

  const origin = {
    x: frame.width / 2 + view.x - (MAP_SIZE.width / 2) * scale,
    y: frame.height / 2 + view.y - (MAP_SIZE.height / 2) * scale,
  };
  const isPlaceNamed = (kind: string) =>
    scale >= (kind === "capital" ? 0.55 : 1.3);
  const isPlaceShown = (kind: string) => kind === "capital" || scale >= 0.85;

  const pointOf = (event: PointerEvent<HTMLElement>): Point => {
    const box = event.currentTarget.getBoundingClientRect();
    return { x: event.clientX - box.left, y: event.clientY - box.top };
  };
  const spotAt = (at: Point, pointerType: string): string | undefined => {
    const x = (at.x - origin.x) / scale;
    const y = (at.y - origin.y) / scale;
    const reach = MARKER_REACH[pointerType === "touch" ? "touch" : "mouse"];
    let nearest: string | undefined;
    let least = reach / scale;
    for (const place of PLACES) {
      const d = Math.hypot(place.x - x, place.y - y);
      if (d > least || !isPlaceShown(place.kind)) continue;
      least = d;
      nearest = place.id;
    }
    return nearest ?? regionAt({ x, y });
  };

  const lit = [...new Set([selectedId, hover?.id ?? pointedId])].flatMap(
    (id) => getSpot(id) ?? [],
  );
  const isLit = (id: string) => lit.some((spot) => spot.id === id);
  const hovered = getSpot(hover?.id);

  return (
    <div
      ref={zoom.frameRef}
      className={cx(s.stage, className)}
      data-whole={zoom.isWhole || undefined}
      data-pointing={hovered ? "" : undefined}
      onPointerDown={(event) => {
        press.current = event.button === 0 ? pointOf(event) : undefined;
      }}
      onPointerMove={(event) => {
        if (event.pointerType === "touch") return;
        const at = pointOf(event);
        const isOver = !(event.target as Element).closest("button");
        // A pressed button means the map is being dragged.
        const id =
          isOver && !event.buttons ? spotAt(at, event.pointerType) : undefined;
        setHover(id ? { id, at } : undefined);
      }}
      onPointerLeave={() => setHover(undefined)}
      onPointerUp={(event) => {
        const from = press.current;
        press.current = undefined;
        if (!from || (event.target as Element).closest("button")) return;
        const at = pointOf(event);
        if (Math.hypot(at.x - from.x, at.y - from.y) < TAP_TRAVEL)
          onSelect(spotAt(at, event.pointerType));
      }}
      onPointerCancel={() => {
        press.current = undefined;
      }}
    >
      <svg className={s.svg} aria-hidden="true" data-motion={zoom.motion}>
        {zoom.isReady ? (
          <g
            className={s.moving}
            style={{
              transform: `translate(${origin.x}px, ${origin.y}px) scale(${scale})`,
            }}
          >
            <MapLand />
            <Whirl />
            {lit.map((spot) =>
              spot.type === "region" ? (
                <path
                  key={spot.id}
                  className={s.lit}
                  data-selected={spot.id === selectedId || undefined}
                  d={shapes.get(spot.id)?.path}
                />
              ) : null,
            )}
            {REGIONS.map(({ id, name }) => {
              const shape = shapes.get(id);
              if (!shape) return null;
              const { label, box } = shape;
              const room = (box.right - box.left) * scale;
              const isShown = scale >= CLOSE && room >= nameWidth(name);
              // A place in the middle takes the middle: the region's name moves over it.
              const isTaken = PLACES.some(
                (place) =>
                  place.region === id &&
                  Math.abs(place.x - label.x) < 45 &&
                  Math.abs(place.y - label.y) * scale < 34,
              );
              const top = PLACES.filter((place) => place.region === id).reduce(
                (y, place) => Math.min(y, place.y),
                label.y,
              );
              return (
                <Fixed
                  key={id}
                  x={label.x}
                  y={isTaken ? top : label.y}
                  scale={scale}
                >
                  <text
                    className={s.regionName}
                    data-shown={isShown || undefined}
                    y={isTaken ? -18 : 4}
                  >
                    {name}
                  </text>
                </Fixed>
              );
            })}
            {PLACES.map(({ id, name, kind, x, y }) => (
              <Fixed key={id} x={x} y={y} scale={scale}>
                <g
                  className={s.place}
                  data-kind={kind}
                  data-shown={isPlaceShown(kind) || isLit(id) || undefined}
                  data-lit={isLit(id) || undefined}
                >
                  <g transform={scale < 0.45 ? "scale(0.6)" : undefined}>
                    <Marker kind={kind} />
                  </g>
                  <text
                    className={s.placeName}
                    data-shown={isPlaceNamed(kind) || isLit(id) || undefined}
                    y={20}
                  >
                    {name}
                  </text>
                </g>
              </Fixed>
            ))}
            {CONTINENTS.map(({ id, name, x, y }) => (
              <Fixed key={id} x={x} y={y} scale={scale}>
                <text
                  className={s.continentName}
                  data-shown={scale < CLOSE || undefined}
                  data-small={scale < 0.45 || undefined}
                >
                  {name}
                </text>
              </Fixed>
            ))}
          </g>
        ) : null}
      </svg>
      {hovered && hover ? (
        <HoverCard spot={hovered} at={hover.at} frame={frame} />
      ) : null}
      <ZoomControls zoom={zoom} canTurn={false} className={s.controls} />
    </div>
  );
}

/** Stays the same size on the screen, whatever the zoom. */
function Fixed({
  x,
  y,
  scale,
  children,
}: Point & { scale: number; children: React.ReactNode }) {
  return (
    <g
      className={s.moving}
      style={{ transform: `translate(${x}px, ${y}px) scale(${1 / scale})` }}
    >
      {children}
    </g>
  );
}

function Marker({ kind }: { kind: string }) {
  if (kind === "capital")
    return (
      <>
        <circle className={s.marker} r={7.5} />
        <circle className={s.markerCore} r={3} />
      </>
    );
  if (kind === "town") return <circle className={s.marker} r={5} />;
  return (
    <rect
      className={s.marker}
      x={-4}
      y={-4}
      width={8}
      height={8}
      transform="rotate(45)"
    />
  );
}

/** The whirlpool in the middle of the sea. */
function Whirl() {
  const { x, y } = PLACES.find(({ id }) => id === "maelstrom")!;
  return (
    <g className={s.whirl} transform={`translate(${x} ${y})`}>
      {[0, 120, 240].map((turn) => (
        <path
          key={turn}
          transform={`rotate(${turn})`}
          d="M8 0C14 16 -6 28 -22 18C-38 6 -34 -22 -12 -32"
        />
      ))}
    </g>
  );
}

function HoverCard({
  spot,
  at,
  frame,
}: { spot: Spot; at: Point; frame: { width: number; height: number } }) {
  const isLeft = at.x + CARD.gap + CARD.width > frame.width;
  const isAbove = at.y + CARD.gap + CARD.height > frame.height;
  return (
    <TooltipSurface
      className={s.card}
      style={{
        maxWidth: CARD.width,
        left: at.x + (isLeft ? -CARD.gap : CARD.gap),
        top: at.y + (isAbove ? -CARD.gap : CARD.gap),
        transform: `translate(${isLeft ? "-100%" : "0"}, ${isAbove ? "-100%" : "0"})`,
      }}
    >
      <TooltipBody
        kicker={spotKicker(spot)}
        title={spot.name}
        label={spot.text}
      />
    </TooltipSurface>
  );
}
