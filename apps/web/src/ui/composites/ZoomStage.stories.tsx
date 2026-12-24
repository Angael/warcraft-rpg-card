import type { Meta, StoryObj } from "@storybook/react-vite";
import { ZoomControls, ZoomStage } from "./ZoomStage";
import { useZoom } from "./useZoom";

function Demo({
  src,
  width,
  height,
}: { src: string; width: number; height: number }) {
  const zoom = useZoom({ pictureKey: src, picture: { width, height } });
  return (
    <div style={{ background: "var(--bg-art)", borderRadius: "var(--r-card)" }}>
      <div style={{ display: "grid", height: 520 }}>
        <ZoomStage zoom={zoom} src={src} alt="Obraz" />
      </div>
      <ZoomControls zoom={zoom} />
    </div>
  );
}

const meta = {
  title: "Composites/ZoomStage",
  component: Demo,
} satisfies Meta<typeof Demo>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Wheel or pinch zooms to the cursor, drag moves, double click brings it closer and back. */
export const Landscape: Story = {
  args: {
    src: "/wiki/images/classPath/paladyn_rycerz_srebrnej_dloni_06.avif",
    width: 1335,
    height: 707,
  },
};

export const Portrait: Story = {
  args: {
    src: "/wiki/images/classPath/paladyn_rycerz_srebrnej_dloni_05.avif",
    width: 600,
    height: 1153,
  },
};
