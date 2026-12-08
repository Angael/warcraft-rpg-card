import type { Meta, StoryObj } from "@storybook/react-vite";
import { SignOutUnsavedDialogView } from "./SignOutUnsavedDialog";

const meta = {
  title: "Overlays/SignOutUnsavedDialog",
  component: SignOutUnsavedDialogView,
  args: {
    opened: true,
    retrying: false,
    onRetry: () => {},
    onStay: () => {},
    onSignOutAnyway: () => {},
  },
} satisfies Meta<typeof SignOutUnsavedDialogView>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Narrow the window below 992px to get the bottom sheet. */
export const SaveFailed: Story = {};
export const Retrying: Story = { args: { retrying: true } };
