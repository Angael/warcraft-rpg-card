/**
 * Why: everything the GM needs to draw on one picture and set its scale, ready to lay into a frame: the overlay (in the
 * picture), the guide (over the frame), the bar and the keys. The page and the full-screen viewer get the same tools.
 * Use in: NotePane (the picture in place) and HandoutViewer (full screen). Keep out: saving (callers pass the edits).
 */
import type { Zoom } from "@/ui";
import type { CampaignNote, NoteMap, Shape } from "@wrpg/campaign";
import type { ReactNode } from "react";
import { DrawBar } from "./DrawBar";
import { DrawingLayer } from "./DrawingLayer";
import s from "./DrawingNotice.module.css";
import { ScaleGuide } from "./ScaleGuide";
import { useDrawingEditor } from "./useDrawingEditor";

const NO_SHAPES: Shape[] = [];

type Key = Pick<
  KeyboardEvent,
  "key" | "ctrlKey" | "metaKey" | "altKey" | "target"
>;

const isField = (target: EventTarget | null) =>
  target instanceof Element &&
  target.matches("input:not([type=radio]), textarea, select");

export function usePictureEditor({
  note,
  onDraw,
  onMap,
}: {
  note: CampaignNote;
  onDraw: (drawing: Shape[]) => void;
  onMap: (map: NoteMap | null) => void;
}) {
  const shapes = note.drawing ?? NO_SHAPES;
  const { map } = note;
  const session = useDrawingEditor({
    noteId: note.id,
    shapes,
    map,
    onDraw,
    onMap,
  });
  return {
    /** The pointer draws; the frame must not page or close. */
    isActive: session.editor !== undefined,
    overlay: (scale: number, quarterTurns: number) => (
      <DrawingLayer
        width={note.file?.width ?? 1}
        height={note.file?.height ?? 1}
        scale={scale}
        quarterTurns={quarterTurns}
        shapes={shapes}
        map={map}
        editor={session.editor}
      />
    ),
    guide: (zoom: Zoom) => (
      <>
        <ScaleGuide session={session} zoom={zoom} map={map} />
        {session.isFull ? (
          <p className={s.notice} role="alert">
            Rysunek jest pełny. Usuń coś, żeby rysować dalej.
          </p>
        ) : null}
      </>
    ),
    bar: (
      zoom: Zoom,
      parts: { zoom?: ReactNode; actions?: ReactNode } = {},
    ) => (
      <DrawBar
        session={session}
        map={map}
        scale={zoom.view.scale}
        onMap={onMap}
        {...parts}
      />
    ),
    /** Handles a key and says so. */
    onKey: (event: Key): boolean => {
      const { key } = event;
      if (key === "Escape") {
        if (session.isMeasuring) session.stopMeasuring();
        else if (session.isDrawing) session.toggle();
        else return false;
        return true;
      }
      if (!session.isDrawing || isField(event.target) || event.altKey)
        return false;
      if ((event.ctrlKey || event.metaKey) && key.toLowerCase() === "z")
        session.undo();
      else if (key === "Delete" || key === "Backspace")
        session.removeSelected();
      else return false;
      return true;
    },
  };
}
