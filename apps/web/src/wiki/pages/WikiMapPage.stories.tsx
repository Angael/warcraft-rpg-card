import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { WorldMap } from "../map/WorldMap";
import { WorldMapTeaser } from "../map/WorldMapTeaser";
import { getSpot } from "../map/worldMap";
import WikiMapPage from "./WikiMapPage";

const meta = {
  title: "Wiki/World map",
  component: WikiMapPage,
  decorators: [
    (Story, { parameters }) => (
      <MemoryRouter initialEntries={[parameters.address ?? "/wiki/mapa"]}>
        <Story />
      </MemoryRouter>
    ),
  ],
} satisfies Meta<typeof WikiMapPage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Whole: Story = {};

/** Opened from a link to a place. */
export const LinkedPlace: Story = {
  parameters: { address: "/wiki/mapa?miejsce=stormwind" },
};

export const Teaser: Story = { render: () => <WorldMapTeaser /> };

export const FrozenNorth: Story = {
  parameters: { address: "/wiki/mapa?miejsce=dalaran" },
};

export const Duskwood: Story = {
  parameters: { address: "/wiki/mapa?miejsce=duskwood" },
};

/** A caller can annotate the atlas without repainting terrain tiles. */
export const RouteOverlay: Story = {
  render: () => (
    <div style={{ position: "fixed", inset: 0, display: "grid" }}>
      <WorldMap
        selected={getSpot("duskwood")}
        onSelect={() => {}}
        overlay={(pen, k) => {
          pen.strokeStyle = getComputedStyle(pen.canvas).getPropertyValue(
            "--tone-danger",
          );
          pen.lineWidth = 3 / k;
          pen.lineJoin = "round";
          pen.setLineDash([8 / k, 4 / k]);
          pen.beginPath();
          pen.moveTo(2499, 1373);
          pen.lineTo(2507, 1373.6);
          pen.lineTo(2525.5, 1378.5);
          pen.lineTo(2526, 1369);
          pen.lineTo(2529.7, 1359);
          pen.stroke();
        }}
      />
    </div>
  ),
};
