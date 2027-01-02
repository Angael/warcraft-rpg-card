import type { Meta, StoryObj } from "@storybook/react-vite";
import { MOCK_WORLD } from "../mockWorld";
import { FeatureSwitches } from "./FeatureSwitches";

const meta = {
  title: "Composites/Campaign/World/FeatureSwitches",
  component: FeatureSwitches,
  args: { campaignId: "mock", world: MOCK_WORLD, onChange: () => {} },
} satisfies Meta<typeof FeatureSwitches>;
export default meta;
type Story = StoryObj<typeof meta>;

export const On: Story = {};
export const NewCampaign: Story = { args: { world: undefined } };
