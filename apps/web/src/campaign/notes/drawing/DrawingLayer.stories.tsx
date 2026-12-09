import type { Meta, StoryObj } from "@storybook/react-vite";
import type { Shape } from "@wrpg/campaign";
import { useState } from "react";
import { MOCK_DRAWING } from "../mockNotes";
import { DrawToolbar, ModeSwitch } from "./DrawToolbar";
import { DrawingLayer } from "./DrawingLayer";
import { MapSettings } from "./MapSettings";
import { useDrawingEditor } from "./useDrawingEditor";

const MAP = { perPx: 0.02, unit: "km", perDay: 30 } as const;

/** The layer over a plain dark frame (pictures need the API); 4000 × 3000 picture pixels shown at 0.2. */
function Demo({ editable }: { editable: boolean }) {
  const [shapes, setShapes] = useState<Shape[]>(MOCK_DRAWING);
  const [map, setMap] = useState<typeof MAP | null>(MAP);
  const session = useDrawingEditor({
    noteId: "map",
    shapes,
    onDraw: setShapes,
  });
  return (
    <div style={{ background: "var(--bg-art)", color: "var(--text-on-art)" }}>
      <div style={{ width: 800, height: 600, maxWidth: "100%" }}>
        <DrawingLayer
          width={4000}
          height={3000}
          scale={0.2}
          shapes={shapes}
          map={map ?? undefined}
          editor={editable ? session.editor : undefined}
        />
      </div>
      {editable ? (
        <>
          {session.mode === "draw" ? (
            <DrawToolbar session={session} isMap={Boolean(map)} />
          ) : null}
          <div style={{ display: "flex", gap: 8, padding: 8 }}>
            <ModeSwitch mode={session.mode} onChange={session.setMode} />
            <MapSettings
              map={map ?? undefined}
              onChange={(next) => setMap(next as typeof MAP | null)}
              onMeasure={() => {
                session.setMode("draw");
                session.setTool("scale");
              }}
            />
          </div>
        </>
      ) : null}
    </div>
  );
}

const meta = {
  title: "Composites/Campaign/DrawingLayer",
  component: Demo,
} satisfies Meta<typeof Demo>;
export default meta;
type Story = StoryObj<typeof meta>;

/** What players see: lengths and travel days on a map with a scale. */
export const ReadOnly: Story = { args: { editable: false } };
/** The GM's tools: Przeglądaj / Rysuj, the toolbar, and the map's settings. */
export const Editing: Story = { args: { editable: true } };
