import { ZoomControls, ZoomStage, useZoom } from "@/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import type { CampaignNote, NoteMap } from "@wrpg/campaign";
import { useState } from "react";
import { usePictureEditor } from "./usePictureEditor";

const PICTURE = {
  src: "/wiki/images/classPath/paladyn_rycerz_srebrnej_dloni_06.avif",
  width: 1335,
  height: 707,
};
const NOTE: CampaignNote = {
  id: "map",
  title: "Zakon",
  parentId: null,
  kind: "image",
  text: "",
  sharedAt: null,
  file: { type: "image/avif", size: 1, width: 1335, height: 707 },
  drawing: [
    { id: "marker", kind: "pin", tone: "danger", points: [950, 490] },
    {
      id: "route",
      kind: "arrow",
      tone: "danger",
      points: [200, 560, 520, 380, 1010, 320],
    },
    {
      id: "wreck",
      kind: "text",
      tone: "warning",
      points: [960, 250],
      text: "Wrak",
    },
  ],
};
const MAP: NoteMap = { perPx: 0.1, unit: "km", perDay: 30 };

function Demo({ map, width }: { map?: NoteMap; width?: number }) {
  const [note, setNote] = useState<CampaignNote>({ ...NOTE, map });
  const zoom = useZoom({ pictureKey: PICTURE.src, picture: PICTURE });
  const editor = usePictureEditor({
    note,
    onDraw: (drawing) => setNote((now) => ({ ...now, drawing })),
    onMap: (next) => setNote((now) => ({ ...now, map: next ?? undefined })),
  });
  return (
    <section
      // biome-ignore lint/a11y/noNoninteractiveTabindex: the keys work on the picture, as in NotePane
      tabIndex={0}
      aria-label="Obraz"
      style={{
        display: "grid",
        gridTemplateRows: "minmax(0, 1fr) auto",
        height: 560,
        maxWidth: width,
        background: "var(--bg-art)",
      }}
      onKeyDown={(event) => {
        if (editor.onKey(event.nativeEvent)) event.preventDefault();
      }}
    >
      <ZoomStage
        zoom={zoom}
        src={PICTURE.src}
        alt="Zakon"
        overlay={editor.overlay}
      >
        {editor.guide(zoom)}
      </ZoomStage>
      {editor.bar(zoom, { zoom: <ZoomControls zoom={zoom} /> })}
    </section>
  );
}

const meta = {
  title: "Composites/Campaign/DrawingLayer",
  component: Demo,
} satisfies Meta<typeof Demo>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Any picture: "Rysuj" and "Dodaj skalę". */
export const Picture: Story = {};
/** With a scale: lengths and travel days on lines, the scale bar opens its settings. */
export const WithScale: Story = { args: { map: MAP } };
/** The bar in two rows. */
export const Phone: Story = { args: { map: MAP, width: 376 } };
