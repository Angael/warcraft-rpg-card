import { seedMockCharacter } from "@/storybook/mockCharacter";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { TalentsTable } from "./TalentsTable";

const meta = {
  title: "Composites/TalentsTable",
  component: TalentsTable,
  beforeEach: seedMockCharacter,
} satisfies Meta<typeof TalentsTable>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Warrior: Story = {};
