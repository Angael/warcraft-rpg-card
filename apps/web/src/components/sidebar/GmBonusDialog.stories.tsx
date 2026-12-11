import { seedMockCharacter } from "@/storybook/mockCharacter";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { GmBonusDialog } from "./GmBonusDialog";

const meta = {
  title: "App shell/Sidebar/GmBonusDialog",
  component: GmBonusDialog,
  beforeEach: seedMockCharacter,
  args: { onClose: () => {} },
} satisfies Meta<typeof GmBonusDialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
