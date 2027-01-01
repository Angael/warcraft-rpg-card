import { Card } from "@/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import type { Mark } from "@wrpg/campaign";
import { useState } from "react";
import { MarkPicker } from "./MarkPicker";

const meta = {
  title: "Composites/Campaign/World/MarkPicker",
  component: MarkPicker,
  args: { mark: { icon: "ship", color: "teal" }, onChange: () => {} },
  render: function Picker(args) {
    const [mark, setMark] = useState<Mark>(args.mark);
    return (
      <Card padding="md" style={{ width: 380 }}>
        <MarkPicker mark={mark} onChange={setMark} />
      </Card>
    );
  },
} satisfies Meta<typeof MarkPicker>;
export default meta;

export const Default: StoryObj<typeof meta> = {};
