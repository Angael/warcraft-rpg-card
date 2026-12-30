import type { Meta, StoryObj } from "@storybook/react-vite";
import { HomeFooter } from "./HomeFooter";

const meta = {
  title: "Home/HomeFooter",
  component: HomeFooter,
} satisfies Meta<typeof HomeFooter>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
