import { seedMockCharacter } from "@/storybook/mockCharacter";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { ExperiencePanel } from "./ExperiencePanel";

const meta = {
  title: "Composites/ExperiencePanel",
  component: ExperiencePanel,
  beforeEach: seedMockCharacter,
} satisfies Meta<typeof ExperiencePanel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Level5: Story = {};
