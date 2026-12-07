import type { Meta, StoryObj } from "@storybook/react-vite";
import { ConfirmDialog } from "./ConfirmDialog";

const meta = {
  title: "Composites/Campaign/ConfirmDialog",
  component: ConfirmDialog,
  args: {
    title: "Zakończyć walkę?",
    confirm: "Zakończ walkę",
    onConfirm: () => {},
    onClose: () => {},
    children: "Licznik rund i inicjatywa zostaną wyczyszczone.",
  },
} satisfies Meta<typeof ConfirmDialog>;
export default meta;

export const Confirm: StoryObj<typeof meta> = {};
