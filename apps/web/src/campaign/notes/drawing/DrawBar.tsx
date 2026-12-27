/**
 * Why: the GM's drawing buttons on the dark bar of a picture: one toggle that turns drawing on and off, the tools and
 * colours it brings out beside it, and the scale. The bar keeps its height in every state, so the picture never moves.
 * Use in: under the GM's picture (`children`: its zoom and file buttons) and in the full-screen viewer.
 * Keep out: the drawing itself (DrawingLayer) and its state (useDrawingEditor).
 */
import { Tooltip, ZoomButton, cx } from "@/ui";
import { DRAW_TONES, type DrawTone, type NoteMap } from "@wrpg/campaign";
import {
  BrushCleaning,
  LineSquiggle,
  MapPin,
  MousePointer2,
  MoveUpRight,
  PenLine,
  Slash,
  Trash2,
  Type,
  Undo2,
} from "lucide-react";
import type { ReactNode } from "react";
import s from "./DrawBar.module.css";
import { toneColor } from "./DrawingLayer";
import { ScaleControl } from "./ScaleControl";
import type { DrawingSession } from "./useDrawingEditor";

const TOOLS: {
  tool: DrawingSession["tool"];
  label: string;
  icon: ReactNode;
}[] = [
  { tool: "pen", label: "Pióro", icon: <LineSquiggle size={18} /> },
  { tool: "arrow", label: "Strzałka", icon: <MoveUpRight size={18} /> },
  { tool: "line", label: "Linia", icon: <Slash size={17} /> },
  { tool: "pin", label: "Wskaż miejsce", icon: <MapPin size={17} /> },
  { tool: "text", label: "Napis", icon: <Type size={17} /> },
  {
    tool: "select",
    label: "Zaznacz i przesuń",
    icon: <MousePointer2 size={17} />,
  },
];

const TONE_NAMES: Record<DrawTone, string> = {
  danger: "Czerwony",
  warning: "Żółty",
  success: "Zielony",
  info: "Niebieski",
  magic: "Fioletowy",
  neutral: "Szary",
};

export function DrawBar({
  session,
  map,
  scale,
  onMap,
  zoom,
  actions,
  className,
}: {
  session: DrawingSession;
  map: NoteMap | undefined;
  /** The picture's zoom. */
  scale: number;
  onMap: (map: NoteMap | null) => void;
  /** The picture's own buttons, when they share the bar. On narrow bars drawing takes their place. */
  zoom?: ReactNode;
  actions?: ReactNode;
  className?: string;
}) {
  const { isDrawing } = session;
  return (
    <div className={cx(s.frame, className)} data-surface="night">
      <div
        className={s.bar}
        data-drawing={isDrawing || undefined}
        data-alone={zoom ? undefined : ""}
      >
        {zoom ? <div className={s.zoom}>{zoom}</div> : null}
        {actions ? <div className={s.actions}>{actions}</div> : null}
        <span className={s.break} />
        <button
          type="button"
          className={s.toggle}
          aria-pressed={isDrawing}
          onClick={session.toggle}
        >
          <PenLine size={17} /> Rysuj
        </button>
        {isDrawing ? (
          <>
            <div className={s.tools} role="toolbar" aria-label="Narzędzia">
              {TOOLS.map(({ tool, label, icon }) => (
                <ZoomButton
                  key={tool}
                  label={label}
                  pressed={!session.isMeasuring && session.tool === tool}
                  onClick={() => session.setTool(tool)}
                >
                  {icon}
                </ZoomButton>
              ))}
            </div>
            <div className={s.tones} role="radiogroup" aria-label="Kolor">
              {DRAW_TONES.map((tone) => (
                <Tooltip key={tone} label={TONE_NAMES[tone]}>
                  <button
                    type="button"
                    role="radio"
                    aria-checked={session.tone === tone}
                    aria-label={TONE_NAMES[tone]}
                    className={s.swatch}
                    style={{ "--swatch": toneColor(tone) } as never}
                    onClick={() => session.setTone(tone)}
                  />
                </Tooltip>
              ))}
            </div>
            <div className={s.edits}>
              <ZoomButton
                label="Cofnij"
                onClick={session.undo}
                disabled={!session.canUndo}
              >
                <Undo2 size={17} />
              </ZoomButton>
              <ZoomButton
                label="Usuń zaznaczone"
                onClick={session.removeSelected}
                disabled={!session.selected}
              >
                <Trash2 size={17} />
              </ZoomButton>
              <ZoomButton
                label="Wyczyść rysunek"
                onClick={session.clear}
                disabled={session.isEmpty}
              >
                <BrushCleaning size={17} />
              </ZoomButton>
            </div>
          </>
        ) : null}
        <div className={s.scaleSlot}>
          <ScaleControl
            session={session}
            map={map}
            scale={scale}
            onMap={onMap}
          />
        </div>
      </div>
    </div>
  );
}
