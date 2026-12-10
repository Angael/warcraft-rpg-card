import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { AbilitiesToolbar } from "./AbilitiesToolbar";

function Demo() {
  const [query, setQuery] = useState("");
  const [grouped, setGrouped] = useState(false);
  return (
    <AbilitiesToolbar
      query={query}
      onQueryChange={setQuery}
      groupByCircle={grouped}
      onGroupByCircleChange={setGrouped}
      onOpenEditor={() => {}}
    />
  );
}

const meta = {
  title: "Sheet/Abilities/AbilitiesToolbar",
  component: Demo,
} satisfies Meta<typeof Demo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Wide: Story = {};

/** Phone width: search on its own line, switch and button on the next. */
export const Narrow: Story = {
  decorators: [
    (Story) => (
      <div style={{ width: 360 }}>
        <Story />
      </div>
    ),
  ],
};
