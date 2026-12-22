import type { Meta, StoryObj } from "@storybook/react-vite";
import { Trash2 } from "lucide-react";
import { ConfirmTip, IconButton } from "../index";

const meta = {
  title: "Shared/Overlays/ConfirmTip",
  component: ConfirmTip,
  parameters: { layout: "centered" },
  args: {
    question: "Usunąć?",
    confirm: "Usuń",
    onConfirm: () => {},
    trigger: (
      <IconButton tooltip={null} aria-label="Usuń">
        <Trash2 size={18} />
      </IconButton>
    ),
  },
} satisfies Meta<typeof ConfirmTip>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
/** Answered a moment ago: the button acts at once. */
export const Skipped: Story = { args: { skip: true } };
