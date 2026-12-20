import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { LIST_VIEWS, type ListView } from "../lib/listViewPreference";
import { ListViewSwitch } from "./ListViewSwitch";

const meta = {
  title: "Wiki/ListViewSwitch",
  component: ListViewSwitch,
  args: { value: "gallery", views: LIST_VIEWS, onChange: () => {} },
  render: ({ value, views }) => {
    const [view, setView] = useState<ListView>(value);
    return (
      <div style={{ maxWidth: 370 }}>
        <ListViewSwitch value={view} views={views} onChange={setView} />
      </div>
    );
  },
} satisfies Meta<typeof ListViewSwitch>;
export default meta;
type Story = StoryObj<typeof meta>;

export const AllViews: Story = {};

/** Recipes: their small icons would blur on picture cards. */
export const RowsOnly: Story = {
  args: { value: "list", views: ["media", "list"] },
};
