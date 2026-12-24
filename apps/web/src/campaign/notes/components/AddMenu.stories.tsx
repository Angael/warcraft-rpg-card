import type { Meta, StoryObj } from "@storybook/react-vite";
import { AddMenu } from "./AddMenu";

const meta = {
  title: "Composites/Campaign/AddMenu",
  component: AddMenu,
  args: {
    onAddNote: () => {},
    onAddFolder: () => {},
    onAddFiles: () => {},
  },
} satisfies Meta<typeof AddMenu>;
export default meta;
type Story = StoryObj<typeof meta>;

export const TopLevel: Story = {};
/** With a folder selected, new things go into it. */
export const IntoFolder: Story = { args: { into: "Port Theramore" } };
