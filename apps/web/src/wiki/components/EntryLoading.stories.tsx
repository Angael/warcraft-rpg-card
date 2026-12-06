import type { Meta, StoryObj } from "@storybook/react-vite";
import { WikiLoading } from "./EntryLoading";

const meta = {
  title: "Composites/Wiki Loading",
  component: WikiLoading,
} satisfies Meta<typeof WikiLoading>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Pending: Story = {};
export const Failed: Story = {
  args: { retry: () => {} },
};
