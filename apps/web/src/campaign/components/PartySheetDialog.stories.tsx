import { createMockCharacter } from "@/storybook/mockCharacter";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { PartySheetDialog } from "./PartySheetDialog";

const meta = {
  title: "Composites/Campaign/PartySheetDialog",
  component: PartySheetDialog,
  args: { character: createMockCharacter(), onClose: () => {} },
} satisfies Meta<typeof PartySheetDialog>;
export default meta;

export const Sheet: StoryObj<typeof meta> = {};
