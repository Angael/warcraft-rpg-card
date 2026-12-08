import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { AddHealth, ResourceValue } from "./ResourceValue";

const meta = {
  title: "Composites/Campaign/ResourceValue",
  component: ResourceValue,
  args: {
    resource: "health",
    label: "Zdrowie",
    tone: "danger",
    owner: "Grommash",
    current: 23,
    max: 32,
  },
  decorators: [
    (Story) => (
      <div style={{ width: 120 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ResourceValue>;
export default meta;
type Story = StoryObj<typeof meta>;

export const SeenByPlayer: Story = {};

/** Click it: type 7 and Enter for damage, +5 for healing. */
export const EditedByGm: Story = {
  render: (args) => {
    const [numbers, setNumbers] = useState({
      current: args.current,
      max: args.max,
    });
    return <ResourceValue {...args} {...numbers} onEdit={setNumbers} />;
  },
};

export const ClassResource: Story = {
  ...EditedByGm,
  args: {
    resource: "other",
    label: "Triumf",
    tone: "magic",
    current: 1,
    max: 4,
    fixedMax: true,
  },
};

export const Named: Story = { args: { named: true } };

export const WithoutHealth: Story = {
  render: () => <AddHealth owner="Wartownik" onAdd={() => {}} />,
};
