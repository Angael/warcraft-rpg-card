import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { WorldMapTeaser } from "../map/WorldMapTeaser";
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
