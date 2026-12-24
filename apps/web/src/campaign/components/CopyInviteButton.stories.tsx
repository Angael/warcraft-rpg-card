import type { Meta, StoryObj } from "@storybook/react-vite";
import { CopyInviteButton } from "./CopyInviteButton";

const meta = {
  title: "Composites/Campaign/CopyInviteButton",
  component: CopyInviteButton,
  args: { code: "abc123" },
} satisfies Meta<typeof CopyInviteButton>;
export default meta;

export const Default: StoryObj<typeof meta> = {};
