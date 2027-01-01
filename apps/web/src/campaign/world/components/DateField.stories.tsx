import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { MOCK_TODAY } from "../mockWorld";
import { DateField } from "./DateField";

const meta = {
  title: "Composites/Campaign/World/DateField",
  component: DateField,
  args: { label: "Data", day: MOCK_TODAY, onChange: () => {} },
  render: (args) => {
    const [day, setDay] = useState(args.day);
    return <DateField {...args} day={day} onChange={setDay} />;
  },
} satisfies Meta<typeof DateField>;
export default meta;

export const Default: StoryObj<typeof meta> = {};
