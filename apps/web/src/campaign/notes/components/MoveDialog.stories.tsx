import type { Meta, StoryObj } from "@storybook/react-vite";
import { MOCK_NOTES } from "../mockNotes";
import { MoveDialog } from "./MoveDialog";

const meta = {
  title: "Composites/Campaign/MoveDialog",
  component: MoveDialog,
  args: {
    notes: MOCK_NOTES,
    note: MOCK_NOTES.find(({ id }) => id === "captain") ?? MOCK_NOTES[0],
    onMove: () => {},
    onClose: () => {},
  },
} satisfies Meta<typeof MoveDialog>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Picture: Story = {};
