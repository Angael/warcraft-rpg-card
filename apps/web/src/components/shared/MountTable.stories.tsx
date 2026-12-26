import { PlainButton } from "@/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { MountTable } from "./MountTable";

const meta = {
  title: "Shared/Domain/MountTable",
  component: MountTable,
  args: {
    renderName: (_mount, content) => <PlainButton>{content}</PlainButton>,
  },
} satisfies Meta<typeof MountTable>;
export default meta;

export const Default: StoryObj<typeof meta> = {};
