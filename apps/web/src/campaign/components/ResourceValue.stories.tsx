import { RESOURCE_VISUALS } from "@/components/shared/resourceVisuals";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { HEALTH } from "../characterResources";
import { ResourceValue } from "./ResourceValue";

const meta = {
  title: "Composites/Campaign/ResourceValue",
  component: ResourceValue,
  args: {
    face: HEALTH,
    owner: "Grommash",
    numbers: { current: 23, max: 32 },
  },
  decorators: [
    (Story) => (
      <div style={{ width: 120, paddingTop: 32 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ResourceValue>;
export default meta;
type Story = StoryObj<typeof meta>;

export const SeenByPlayer: Story = {};

/** Drag it like on the sheet, or click it to type the number. */
export const CharacterEditedByGm: Story = {
  render: (args) => {
    const [numbers, setNumbers] = useState(args.numbers);
    return <ResourceValue {...args} numbers={numbers} onEdit={setNumbers} />;
  },
};

export const CreatureEditedByGm: Story = {
  ...CharacterEditedByGm,
  args: { owner: "Ogr strażnik", editableMax: true },
};

/** One number sets both, clearing both brings this back. */
export const CreatureWithoutHealth: Story = {
  ...CreatureEditedByGm,
  args: { ...CreatureEditedByGm.args, numbers: null },
};

export const BelowZero: Story = {
  ...CharacterEditedByGm,
  args: { numbers: { current: -4, max: 32 } },
};

export const Named: Story = {
  args: {
    named: true,
    face: { ...RESOURCE_VISUALS.other, label: "Triumf" },
    numbers: { current: 1, max: 4 },
  },
};
