import type { ResourceAppearance } from "@/components/shared/resourceVisuals";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { ResourceAppearancePicker } from "./ResourceAppearancePicker";
const meta = {
  title: "App shell/Sidebar/ResourceAppearancePicker",
  component: ResourceAppearancePicker,
  args: { index: 0, value: {}, onChange: () => {} },
} satisfies Meta<typeof ResourceAppearancePicker>;
export default meta;
export const Default: StoryObj<typeof meta> = {
  render: function Picker() {
    const [value, setValue] = useState<ResourceAppearance>({});
    return (
      <ResourceAppearancePicker
        index={0}
        value={value}
        onChange={(change) => setValue({ ...value, ...change })}
      />
    );
  },
};
