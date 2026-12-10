import { seedMockCharacter } from "@/storybook/mockCharacter";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { FloatingHelpers } from "./FloatingHelpers";

const meta = {
  title: "App shell/FloatingHelpers",
  component: FloatingHelpers,
  beforeEach: seedMockCharacter,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof FloatingHelpers>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Bottom-right button; hover or click it to open the tools. */
export const Default: Story = {};
