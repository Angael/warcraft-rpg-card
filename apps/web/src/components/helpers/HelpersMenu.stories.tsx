import { seedMockCharacter } from "@/storybook/mockCharacter";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { HelpersMenu } from "./HelpersMenu";

const meta = {
  title: "Overlays/HelpersMenu",
  component: HelpersMenu,
  beforeEach: seedMockCharacter,
  decorators: [
    (Story) => (
      <div style={{ display: "flex", justifyContent: "flex-end", padding: 16 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof HelpersMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Top-bar button; click it to open the calculators. */
export const Default: Story = {};
