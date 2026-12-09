import type { Meta, StoryObj } from "@storybook/react-vite";
import { MOCK_NOTES } from "../mockNotes";
import { HandoutGallery } from "./HandoutGallery";

const meta = {
  title: "Composites/Campaign/HandoutGallery",
  component: HandoutGallery,
  args: {
    campaignId: "mock",
    notes: MOCK_NOTES,
    label: "Materiały",
    onOpen: () => {},
  },
} satisfies Meta<typeof HandoutGallery>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Player: Story = {};
export const GameMaster: Story = { args: { onShare: () => {} } };
