/**
 * Why: puts the map (MapEngine) on the page with what belongs to React: navigation controls. The
 * picture is for the eye; the search field holds the same places for the keyboard and screen readers.
 * Use in: WikiMapPage. Keep out: what is picked (the page's address) and drawing (MapEngine).
 */
import { IconButton, PlainButton, cx } from "@/ui";
import { Expand, Minus, Plus } from "lucide-react";
import { type Ref, useEffect, useImperativeHandle, useRef } from "react";
import { MapEngine, type MapOverlay } from "./MapEngine";
import s from "./WorldMap.module.css";
import { type Spot } from "./worldMap";

export function WorldMap({
  selected,
  onSelect,
  overlay,
  className,
  ref,
}: {
  /** Opens on it. */
  selected?: Spot;
  onSelect: (spot: Spot | undefined) => void;
  overlay?: MapOverlay;
  className?: string;
  ref?: Ref<Pick<MapEngine, "show">>;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const overviewRef = useRef<HTMLCanvasElement>(null);
  const engine = useRef<MapEngine>(undefined);
  const first = useRef(selected);
  const pick = useRef(onSelect);
  pick.current = onSelect;
  useEffect(() => {
    const canvas = canvasRef.current;
    // No canvas in the tests' browser.
    if (!canvas?.getContext("2d", { alpha: false })) return;
    const map = new MapEngine(canvas, overviewRef.current!);
    engine.current = map;
    map.onPick = (spot) => pick.current(spot);
    if (first.current) map.show(first.current, true);
    return () => map.destroy();
  }, []);
  useEffect(() => engine.current?.setOverlay(overlay), [overlay]);
  useEffect(() => engine.current?.pick(selected), [selected]);
  useImperativeHandle(ref, () => ({
    show: (spot, isJump) => engine.current?.show(spot, isJump),
  }));

  return (
    <section
      className={cx(s.stage, className)}
      aria-label="Mapa. Strzałki przesuwają, plus i minus przybliżają."
      // biome-ignore lint/a11y/noNoninteractiveTabindex: arrows and +/- move the map
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.target !== event.currentTarget) return;
        if (event.ctrlKey || event.metaKey || event.altKey) return;
        if (event.key === "Escape") onSelect(undefined);
        else if (engine.current?.onKey(event.key)) event.preventDefault();
      }}
    >
      <canvas ref={canvasRef} className={s.canvas} />
      <PlainButton
        className={s.overview}
        hidden
        aria-label="Minimapa. Wskaż miejsce, aby tam przejść, lub naciśnij Enter, aby zobaczyć cały świat."
        onClick={(event) => {
          if (!event.detail) return engine.current?.showWhole();
          const box = overviewRef.current!.getBoundingClientRect();
          engine.current?.locate(
            (event.clientX - box.left) / box.width,
            (event.clientY - box.top) / box.height,
          );
        }}
      >
        <canvas ref={overviewRef} width={360} height={240} />
      </PlainButton>
      <div className={s.controls}>
        <IconButton
          tooltip="Przybliż"
          onClick={() => engine.current?.zoomBy(1.8)}
        >
          <Plus size={18} />
        </IconButton>
        <IconButton
          tooltip="Oddal"
          onClick={() => engine.current?.zoomBy(1 / 1.8)}
        >
          <Minus size={18} />
        </IconButton>
        <IconButton
          tooltip="Cały świat"
          onClick={() => engine.current?.showWhole()}
        >
          <Expand size={17} />
        </IconButton>
      </div>
    </section>
  );
}
