import type { Meta, StoryObj } from "@storybook/react-vite";
import { MOCK_NOTES } from "../mockNotes";
import { HandoutViewer } from "./HandoutViewer";

const meta = {
  title: "Composites/Campaign/HandoutViewer",
  component: HandoutViewer,
  args: {
    campaignId: "mock",
    notes: MOCK_NOTES,
    openId: "riddle",
    onOpen: () => {},
  },
} satisfies Meta<typeof HandoutViewer>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Pictures open in the Lightbox (Overlays/Lightbox). */
export const Text: Story = {};
