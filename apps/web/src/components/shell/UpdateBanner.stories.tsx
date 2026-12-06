import type { Meta, StoryObj } from "@storybook/react-vite";
import { UpdateBannerView } from "./UpdateBanner";

const meta = {
  title: "Composites/UpdateBanner",
  component: UpdateBannerView,
  args: { status: "ready", onReload: () => {}, onDismiss: () => {} },
} satisfies Meta<typeof UpdateBannerView>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Ready: Story = {};
export const InWizard: Story = { args: { losesWizard: true } };
export const Saving: Story = { args: { status: "saving" } };
export const SaveFailed: Story = { args: { status: "saveFailed" } };
