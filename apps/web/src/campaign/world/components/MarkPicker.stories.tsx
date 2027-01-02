import { Card } from "@/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { EVENT_ICONS, type Mark, WEATHER_ICONS } from "@wrpg/campaign";
import { useState } from "react";
import { MarkPicker } from "./MarkPicker";

const meta = {
  title: "Composites/Campaign/World/MarkPicker",
  component: MarkPicker,
  args: {
    mark: { icon: "ship", color: "teal" },
    icons: EVENT_ICONS,
    onChange: () => {},
  },
  render: function Picker(args) {
    const [mark, setMark] = useState<Mark>(args.mark);
    return (
      <Card padding="md" style={{ width: 380 }}>
        <MarkPicker {...args} mark={mark} onChange={setMark} />
      </Card>
    );
  },
} satisfies Meta<typeof MarkPicker>;
export default meta;

export const Event: StoryObj<typeof meta> = {};
export const Weather: StoryObj<typeof meta> = {
  args: { mark: { icon: "flame", color: "red" }, icons: WEATHER_ICONS },
};
