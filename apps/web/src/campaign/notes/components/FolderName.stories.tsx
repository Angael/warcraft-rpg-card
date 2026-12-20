import type { Meta, StoryObj } from "@storybook/react-vite";
import { FolderName } from "./FolderName";
const meta = {
  title: "Composites/Campaign/FolderName",
  component: FolderName,
  args: { onCreate: () => {}, onCancel: () => {} },
  decorators: [
    (Story) => (
      <div style={{ width: 280 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof FolderName>;
export default meta;
export const InTree: StoryObj<typeof meta> = {};
