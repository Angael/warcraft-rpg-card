import type { Meta, StoryObj } from "@storybook/react-vite";
import { landOdds, landOf } from "../weatherOdds";
import { LandPicker } from "./LandPicker";

const meta = {
  title: "Composites/Campaign/World/LandPicker",
  component: LandPicker,
  args: {
    book: {
      land: "duskwood",
      changed: { ashenvale: { ...landOdds(landOf("ashenvale")), clear: 0 } },
    },
    onPick: () => {},
    onResetAll: () => {},
  },
  decorators: [
    (Story) => (
      <div style={{ display: "flex", maxWidth: 480 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof LandPicker>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
