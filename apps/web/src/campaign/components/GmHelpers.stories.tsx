import type { Meta, StoryObj } from "@storybook/react-vite";
import { GmHelpers } from "./GmHelpers";

const meta = {
  title: "Composites/Campaign/GmHelpers",
  component: GmHelpers,
  args: { campaignId: "mock" },
  decorators: [
    (Story) => (
      <div
        data-surface="night"
        style={{
          display: "grid",
          width: 430,
          height: 340,
          padding: 16,
          background: "var(--bg-board)",
        }}
      >
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof GmHelpers>;
export default meta;

export const Default: StoryObj<typeof meta> = {};
