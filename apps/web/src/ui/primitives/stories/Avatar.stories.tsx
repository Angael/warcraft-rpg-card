import type { Meta, StoryObj } from "@storybook/react-vite";
import { Avatar, Group } from "../index";

const meta = {
  title: "Shared/Primitives/Avatar",
  component: Avatar,
  args: { name: "Zhaara" },
} satisfies Meta<typeof Avatar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

/** No picture and a picture that fails to load both show the initial. */
export const Sizes: Story = {
  render: () => (
    <Group gap="sm">
      <Avatar name="Zhaara" size={22} />
      <Avatar name="Dalinar" size={32} src="data:image/png;base64,broken" />
      <Avatar name="" size={48} />
    </Group>
  ),
};
