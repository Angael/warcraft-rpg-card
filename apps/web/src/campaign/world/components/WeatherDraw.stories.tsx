import type { Meta, StoryObj } from "@storybook/react-vite";
import { WeatherDraw } from "./WeatherDraw";

const meta = {
  title: "Composites/Campaign/World/WeatherDraw",
  component: WeatherDraw,
  args: { campaignId: "story", onSend: () => {}, onClose: () => {} },
} satisfies Meta<typeof WeatherDraw>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Pull the bars, then "Losuj". */
export const Day: Story = {};
export const Night: Story = { args: { isNight: true } };
