import type { Meta, StoryObj } from "@storybook/react-vite";
import { MOCK_NOTES } from "../../notes/mockNotes";
import { MOCK_DATED_NOTES, MOCK_TODAY } from "../mockWorld";
import { FindNoteDialog } from "./FindNoteDialog";

const meta = {
  title: "Composites/Campaign/World/FindNoteDialog",
  component: FindNoteDialog,
  args: {
    day: MOCK_TODAY,
    notes: [...MOCK_NOTES, ...MOCK_DATED_NOTES],
    onPin: () => {},
    onClose: () => {},
  },
} satisfies Meta<typeof FindNoteDialog>;
export default meta;

export const Default: StoryObj<typeof meta> = {};
